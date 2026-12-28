//! The commands over HTTP (design 089 E2): `POST /api/<command>` with the arguments as a JSON
//! object – the names and arguments of the desktop app's Tauri commands, so the frontend calls
//! both alike. Only what stands in [`run`] exists; everything else is 404: no shell, no terminal,
//! no programs, no server connections, nothing of the window.
//!
//! Every path comes in through [`Call::path`] (locked names) and is then checked where it really
//! leads: `access::check` for what is looked at, the checks inside `fileops` and the job manager
//! for what is changed. All of it runs on blocking threads.

use crate::clients::{Client, valid_id};
use crate::server::{MAX_BODY, NAME, Server, VERSION};
use axum::Json;
use axum::body::Bytes;
use axum::extract::{Path as UrlPath, Request, State};
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use fnf_lib::access::{self, Follow};
use fnf_lib::error::{FsError, FsErrorCode};
use fnf_lib::jobs::rename::{self, RenameItem};
use fnf_lib::paths::{DangerCheck, expand_tilde, validate_input_path};
use fnf_lib::{app, archive, fileops, palette, rename_presets, session, settings, themes};
use fnf_lib::{buttons, editor_file, filetypes, keymap};
use serde::Serialize;
use serde::de::DeserializeOwned;
use serde_json::Value;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::Duration;

/// File of the rule sets of the duplicate search.
const RULES_FILE: &str = "duplicate-rules.json";
/// How the page's fake channels look in the arguments.
const CHANNEL: &str = "__CHANNEL__:";

/// hyper's own timer only covers the request head: without this, a client that announces a body
/// and never sends it would keep its connection for ever.
const BODY_TIMEOUT: Duration = if cfg!(test) {
    Duration::from_millis(300)
} else {
    Duration::from_secs(120)
};

#[derive(Debug)]
pub enum Failure {
    /// The command failed.
    Fs(FsError),
    /// The request is wrong in itself.
    Request(StatusCode, &'static str, String),
}

impl From<FsError> for Failure {
    fn from(e: FsError) -> Self {
        Failure::Fs(e)
    }
}

/// The body of a failed command is its `FsError` – the frontend goes by the `code`, the status
/// is for people with a network tab.
fn status_of(code: FsErrorCode) -> StatusCode {
    use FsErrorCode as C;
    match code {
        C::NotFound => StatusCode::NOT_FOUND,
        C::PermissionDenied | C::PathExcluded => StatusCode::FORBIDDEN,
        C::Io => StatusCode::INTERNAL_SERVER_ERROR,
        _ => StatusCode::UNPROCESSABLE_ENTITY,
    }
}

pub fn refused(status: StatusCode, code: &str, message: &str) -> Response {
    let body = serde_json::json!({ "code": code, "message": message, "path": null });
    (status, Json(body)).into_response()
}

impl IntoResponse for Failure {
    fn into_response(self) -> Response {
        match self {
            Failure::Fs(e) => (status_of(e.code), Json(e)).into_response(),
            Failure::Request(status, code, message) => refused(status, code, &message),
        }
    }
}

type Answer = Result<Value, Failure>;

fn json<T: Serialize>(value: T) -> Answer {
    serde_json::to_value(value)
        .map_err(|e| FsError::new(FsErrorCode::Io, e.to_string(), None).into())
}

/// One call: the arguments and who sent them.
struct Call<'a> {
    server: &'a Server,
    client: &'a Arc<Client>,
    args: serde_json::Map<String, Value>,
}

impl Call<'_> {
    /// An argument; a missing one is `null`, which only an `Option` accepts.
    fn arg<T: DeserializeOwned>(&mut self, name: &str) -> Result<T, Failure> {
        let value = self.args.remove(name).unwrap_or(Value::Null);
        serde_json::from_value(value).map_err(|_| {
            // without serde's text: it may quote a path or a password
            Failure::Request(
                StatusCode::BAD_REQUEST,
                "invalid_request",
                format!("the argument {name:?} does not fit"),
            )
        })
    }

    /// A path as the user may type it (`~` = the shares); not locked by its name.
    fn input(&self, raw: &str) -> Result<PathBuf, Failure> {
        if raw.trim_start().starts_with('~') {
            let expanded = expand_tilde(raw, &self.server.home)?;
            return Ok(validate_input_path(&expanded.to_string_lossy())?);
        }
        Ok(validate_input_path(raw)?)
    }

    fn path(&mut self, name: &str) -> Result<PathBuf, Failure> {
        let raw: String = self.arg(name)?;
        self.input(&raw)
    }

    /// A path to look at: checked where it really leads.
    fn readable(&mut self, name: &str) -> Result<PathBuf, Failure> {
        let path = self.path(name)?;
        access::check(&path, Follow::Yes)?;
        Ok(path)
    }

    fn all(&mut self, name: &str, max: usize) -> Result<Vec<PathBuf>, Failure> {
        let raw: Vec<String> = self.arg(name)?;
        if raw.len() > max {
            return Err(too_many(max));
        }
        raw.iter().map(|p| self.input(p)).collect()
    }

    fn channel(&mut self, name: &str) -> Result<u32, Failure> {
        let text: String = self.arg(name)?;
        text.strip_prefix(CHANNEL)
            .and_then(|n| n.parse().ok())
            .ok_or_else(|| {
                Failure::Request(
                    StatusCode::BAD_REQUEST,
                    "invalid_request",
                    format!("{name:?} is not a channel"),
                )
            })
    }
}

fn too_many(max: usize) -> Failure {
    FsError::new(
        FsErrorCode::TooMany,
        format!("Too many entries (max. {max})"),
        None,
    )
    .into()
}

fn set<T>(slot: &Mutex<T>, value: T) {
    *slot.lock().unwrap_or_else(|e| e.into_inner()) = value;
}

fn text(path: &Path) -> String {
    path.to_string_lossy().into_owned()
}

fn palette_hub() -> Result<&'static palette::Hub, FsError> {
    palette::hub().ok_or_else(|| FsError::new(FsErrorCode::Io, "The palette is not ready", None))
}

/// The settings of the palette in `settings.json`.
const PALETTE: &str = "palette.";

/// The palette as it is set up in `settings.json`. Off when that cannot be read: an index
/// nobody asked for wakes every disk.
fn palette_config(s: &Server, client: &Client) -> palette::PaletteConfig {
    let (stored, read) = s.store.load(&client.files, settings::FILE_NAME, |f| {
        let l = settings::load(f);
        ((l.settings, l.persist), l.persist)
    });
    let own = stored
        .into_iter()
        .filter_map(|(key, value)| Some((key.strip_prefix(PALETTE)?.to_owned(), value)))
        .collect();
    let config: palette::PaletteConfig =
        serde_json::from_value(Value::Object(own)).unwrap_or_default();
    palette::PaletteConfig {
        index: read && config.index,
        // a program of the desktop (Spotlight, plocate) – and it knows nothing of locks
        system_search: false,
        ..config
    }
}

/// The commands. Blocking; a new one belongs here and into `COMMANDS` of the tests.
fn run(command: &str, mut c: Call) -> Answer {
    let s = c.server;
    let client = c.client;
    match command {
        // ---- folders and files ----
        "resolve_location" => json(app::location_of(&c.readable("input")?)?),
        "diagnose_missing_path" => {
            let path = c.path("path")?;
            access::check(&path, Follow::No)?;
            json(fnf_lib::missing::diagnose(&path))
        }
        "describe_paths" => {
            let paths = c.all("paths", 10_000)?;
            for p in &paths {
                access::check(p, Follow::No)?;
            }
            json(fnf_lib::listing::describe_paths(&paths))
        }
        "list_volumes" => json(fnf_lib::platform::volumes::list_volumes(
            fnf_lib::platform::volumes::DEFAULT_TIMEOUT,
        )),
        "make_dir" => {
            let (parent, name): (_, String) = (c.path("parent")?, c.arg("name")?);
            json(text(&fileops::make_dir(&parent, &name)?))
        }
        "create_file" => {
            let (parent, name): (_, String) = (c.path("parent")?, c.arg("name")?);
            json(text(&fileops::create_file(&parent, &name)?))
        }
        "create_folders" => {
            let (parent, names): (_, Vec<String>) = (c.path("parent")?, c.arg("names")?);
            json(fileops::create_folders(&parent, &names)?)
        }
        "rename_entry" => {
            let (path, name): (_, String) = (c.path("path")?, c.arg("newName")?);
            let allow: bool = c.arg("allowDangerous")?;
            json(text(&fileops::rename_entry(
                &path,
                &name,
                Some(&s.home),
                allow,
            )?))
        }
        "check_paths" => {
            let raw: Vec<String> = c.arg("paths")?;
            let mut check = DangerCheck::new(Some(&s.home));
            let mut out = Vec::with_capacity(raw.len());
            for path in raw {
                let danger = check.of(&c.input(&path)?);
                out.push(app::PathCheck { path, danger });
            }
            json(out)
        }
        "find_empty_dirs" => {
            let (id, roots): (String, _) = (c.arg("scanId")?, c.all("roots", 1000)?);
            let options = c.arg("options")?;
            for r in &roots {
                access::check(r, Follow::Yes)?;
            }
            let token = client.scans.begin(&id);
            let scan = fnf_lib::clean::scan(&roots, &options, Some(&s.home), &token);
            client.scans.end(&id);
            json(scan?)
        }
        "collect_files" => {
            let (id, root): (String, _) = (c.arg("scanId")?, c.readable("root")?);
            let options = c.arg("options")?;
            let token = client.scans.begin(&id);
            let files = fnf_lib::collect::collect_files_cancellable(&root, &options, &token);
            client.scans.end(&id);
            json(files?)
        }
        "cancel_clean_scan" => {
            client.scans.cancel(&c.arg::<String>("scanId")?);
            Ok(Value::Null)
        }
        "get_properties" => {
            let path = c.path("path")?;
            // a link to nowhere still has properties, one into a locked folder has none
            if let Err(e) = access::check(&path, Follow::Yes)
                && e.code == FsErrorCode::PathExcluded
            {
                return Err(e.into());
            }
            json(fnf_lib::properties::properties(&path)?)
        }
        "read_preview" => {
            let path = c.readable("path")?;
            let options: Option<fnf_lib::preview::PreviewOptions> = c.arg("options")?;
            let options = options.unwrap_or_default();
            let file =
                if std::fs::symlink_metadata(&path).is_err() && archive::resolve(&path).is_some() {
                    // a newer preview of the same page takes the place of this one
                    let slot = options
                        .image_slot
                        .as_deref()
                        .map(|slot| format!("{}/{slot}", client.id));
                    archive::view::for_preview(&path, slot.as_deref())?
                } else {
                    path
                };
            json(fnf_lib::preview::read_preview(
                &file,
                &options,
                |p, slot| client.tokens.issue_in(p, slot),
            )?)
        }
        "diff_files" => {
            let (left, right) = (c.readable("left")?, c.readable("right")?);
            let options: Option<fnf_lib::diff::DiffOptions> = c.arg("options")?;
            json(fnf_lib::diff::diff_files(
                &left,
                &right,
                &options.unwrap_or_default(),
            )?)
        }
        // ---- the built-in editor (design 090) ----
        "editor_load" => {
            let (path, encoding): (_, Option<String>) = (c.readable("path")?, c.arg("encoding")?);
            json(editor_file::load(&path, encoding.as_deref())?)
        }
        "editor_save" => {
            // whether something may be put there, `save` asks right before it does
            let (path, req) = (c.readable("path")?, c.arg("req")?);
            json(editor_file::save(&path, &req)?)
        }
        "editor_check" => json(editor_file::check(&c.readable("path")?)?),
        "set_archive_password" => {
            let (file, password) = (c.readable("archive")?, c.arg("password")?);
            archive::set_password(&file, password)?;
            Ok(Value::Null)
        }
        "issue_download" => {
            let path = c.path("path")?;
            json(
                s.downloads
                    .issue(&path, &format!("{}/download", client.id))?,
            )
        }

        // ---- jobs ----
        "subscribe_jobs" => {
            set(&client.jobs, Some(c.channel("onEvent")?));
            json(s.jobs.list())
        }
        "start_job" => json(s.jobs.start(c.arg("spec")?)?),
        "start_job_now" => {
            let (id, force): (String, _) = (c.arg("id")?, c.arg("force")?);
            json(s.jobs.start_now(&id, force))
        }
        "cancel_job" => {
            s.jobs.cancel(&c.arg::<String>("id")?);
            Ok(Value::Null)
        }
        "pause_job" => {
            s.jobs.pause(&c.arg::<String>("id")?);
            Ok(Value::Null)
        }
        "resume_job" => {
            s.jobs.resume(&c.arg::<String>("id")?);
            Ok(Value::Null)
        }
        "resolve_conflict" => {
            s.jobs.resolve_conflict(
                &c.arg::<String>("id")?,
                c.arg("conflictId")?,
                c.arg("decision")?,
                c.arg("applyToAll")?,
            );
            Ok(Value::Null)
        }
        "list_jobs" => json(s.jobs.list()),
        "clear_finished_jobs" => {
            s.jobs.clear_finished();
            Ok(Value::Null)
        }
        "retry_job" => json(s.jobs.retry_job(&c.arg::<String>("jobId")?)?),
        "plan_rename" => {
            let items: Vec<RenameItem> = c.arg("items")?;
            if items.len() > rename::MAX_ITEMS {
                return Err(too_many(rename::MAX_ITEMS));
            }
            for item in &items {
                access::check(&c.input(&item.path)?, Follow::No)?;
            }
            json(rename::plan(&items, Some(&s.home)))
        }
        "undo_rename" => {
            let id: Option<String> = c.arg("jobId")?;
            json(s.jobs.undo_rename(id.as_deref())?)
        }

        // ---- disk usage ----
        "disk_usage_view" => {
            let scan = s.jobs.disk_usage().get(&c.arg::<String>("scanId")?)?;
            let min: f64 = c.arg("minFraction")?;
            let limit: u32 = c.arg("limit")?;
            json(scan.view(c.arg("nodeId")?, c.arg("depth")?, min, limit as usize)?)
        }
        "disk_usage_largest" => {
            let scan = s.jobs.disk_usage().get(&c.arg::<String>("scanId")?)?;
            let limit: u32 = c.arg("limit")?;
            let limit = (limit as usize).min(fnf_lib::disk_usage::MAX_LARGEST);
            json(scan.read().largest(c.arg("nodeId")?, limit))
        }
        "disk_usage_locate" => {
            let scan = s.jobs.disk_usage().get(&c.arg::<String>("scanId")?)?;
            let path = c.path("path")?;
            json(scan.read().locate(&path))
        }
        "disk_usage_prune" => {
            let scan = s.jobs.disk_usage().get(&c.arg::<String>("scanId")?)?;
            let paths = c.all("paths", 100_000)?;
            json(
                scan.prune(&paths)
                    .iter()
                    .map(|p| text(p))
                    .collect::<Vec<_>>(),
            )
        }
        "disk_usage_release" => {
            let id: String = c.arg("scanId")?;
            s.jobs.cancel(&id);
            s.jobs.disk_usage().release(&id);
            Ok(Value::Null)
        }

        // ---- duplicates and images ----
        "classify_paths" => {
            let (paths, folders): (Vec<_>, Vec<_>) = (c.arg("paths")?, c.arg("folders")?);
            json(app::classify_paths(&paths, &folders)?)
        }
        "duplicate_thumbnails" => {
            let paths = c.all("paths", fnf_lib::duplicates::thumbs::MAX_PATHS)?;
            let max_px: u32 = c.arg("maxPx")?;
            let thumb = |p: &PathBuf| {
                access::check(p, Follow::Yes).ok()?;
                fnf_lib::duplicates::thumbs::thumbnail(p, max_px).ok()
            };
            json(paths.iter().map(thumb).collect::<Vec<_>>())
        }
        "image_overview_open" => {
            let root = c.readable("root")?;
            let recursive: bool = c.arg("recursive")?;
            let channel = c.channel("onEvent")?;
            json(open_overview(client, root, recursive, channel))
        }
        "image_overview_close" => {
            let id: String = c.arg("id")?;
            let mut own = client.overviews.lock().unwrap_or_else(|e| e.into_inner());
            own.retain(|o| *o != id);
            fnf_lib::image_overview::close(&id);
            Ok(Value::Null)
        }

        // ---- palette ----
        "palette_configure" => {
            // what is stored counts: a page that is just loading still sends the defaults
            let _: palette::PaletteConfig = c.arg("config")?;
            json(palette_hub()?.configure(palette_config(s, client))?)
        }
        "palette_status" => json(palette_hub()?.status()),
        "palette_query" => {
            let request: palette::PaletteRequest = c.arg("request")?;
            if request.text.len() > 4 * palette::query::MAX_QUERY_LEN {
                return Err(too_many(palette::query::MAX_QUERY_LEN));
            }
            let (page, channel) = (client.clone(), c.channel("onEvent")?);
            let emit = Arc::new(move |e| page.send(channel, &e));
            json(palette_hub()?.query_of(&client.id, request, emit))
        }
        "palette_cancel" => {
            palette_hub()?.cancel_of(&client.id, c.arg("id")?);
            Ok(Value::Null)
        }
        "palette_rebuild" => {
            palette_hub()?.rebuild();
            json(palette_hub()?.status())
        }
        "palette_clear" => {
            palette_hub()?.clear();
            json(palette_hub()?.status())
        }

        // ---- watching ----
        "subscribe_watch" => {
            set(&client.watch, Some(c.channel("onEvent")?));
            Ok(Value::Null)
        }
        "watch_dirs" => {
            let dirs = c.all("dirs", fnf_lib::watch::MAX_WATCHED)?;
            json(s.watch(client, dirs, c.arg("pollNetwork")?)?)
        }

        // ---- settings ----
        "get_app_info" => json(fnf_lib::about::app_info(NAME, VERSION)),
        "resolve_session" => {
            // tabs are kept by the browser; the paths in them are looked at here
            let saved = c.args.remove("session").unwrap_or(Value::Null);
            let mut session: session::Session = serde_json::from_value(saved).unwrap_or_default();
            session::sanitize(&mut session);
            let adjusted = session::resolve_missing_paths(&mut session);
            session.window = None;
            session.studio_window = None;
            json(session::LoadedSession {
                session,
                warning: None,
                adjusted,
            })
        }
        "load_settings" => json(s.store.load(&client.files, settings::FILE_NAME, |f| {
            let l = settings::load(f);
            let persist = l.persist;
            (l, persist)
        })),
        "change_settings" => {
            if s.store.is_blocked(settings::FILE_NAME) {
                return json([settings::SettingsWarning {
                    code: "not_saved".into(),
                    key: None,
                    path: Some(settings::FILE_NAME.into()),
                }]);
            }
            let set: serde_json::Map<String, Value> = c.arg("set")?;
            let remove: Vec<String> = c.arg("remove")?;
            let index = |key: &String| key.starts_with(PALETTE);
            let palette = set.keys().any(index) || remove.iter().any(index);
            let warnings = s.store.change(settings::FILE_NAME, |f| {
                let mut all = settings::load(f).settings;
                remove.iter().for_each(|key| drop(all.remove(key)));
                all.extend(set);
                settings::save(f, all)
            })?;
            if palette {
                palette_hub()?.configure(palette_config(s, client))?;
            }
            json(warnings)
        }
        "load_keymap_override" => json(s.store.load(&client.files, keymap::FILE_NAME, |f| {
            let l = keymap::load(f);
            let persist = l.persist;
            (l, persist)
        })),
        "save_keymap_override" => {
            let bindings = c.arg("bindings")?;
            json(s.store.save(&client.files, keymap::FILE_NAME, |f| {
                keymap::save(f, bindings)
            })?)
        }
        "load_themes" => json(s.store.load(&client.files, themes::FILE_NAME, |f| {
            let l = themes::load(f);
            let persist = l.persist;
            (l, persist)
        })),
        "save_themes" => {
            let file = c.arg("file")?;
            json(
                s.store
                    .save(&client.files, themes::FILE_NAME, |f| themes::save(f, file))?,
            )
        }
        "load_buttons" => json(s.store.load(&client.files, buttons::FILE_NAME, |f| {
            let l = buttons::load(f);
            let persist = l.persist;
            (l, persist)
        })),
        "save_buttons" => {
            let sets: buttons::Sets = c.arg("sets")?;
            if sets.len() > buttons::SETS.len() {
                return Err(too_many(buttons::SETS.len()));
            }
            json(s.store.save(&client.files, buttons::FILE_NAME, |f| {
                buttons::save(f, sets)
            })?)
        }
        "load_file_types" => json(s.store.load(&client.files, filetypes::FILE_NAME, |f| {
            let l = filetypes::load(f);
            let persist = l.persist;
            (l, persist)
        })),
        "save_file_types" => {
            let types: Option<Vec<filetypes::FileType>> = c.arg("categories")?;
            if types
                .as_ref()
                .is_some_and(|t| t.len() > filetypes::MAX_CATEGORIES)
            {
                return Err(too_many(filetypes::MAX_CATEGORIES));
            }
            json(s.store.save(&client.files, filetypes::FILE_NAME, |f| {
                filetypes::save(f, types)
            })?)
        }
        "load_rename_presets" => {
            json(s.store.load(&client.files, rename_presets::FILE_NAME, |f| {
                let l = rename_presets::load(f);
                let persist = l.persist;
                (l, persist)
            }))
        }
        "save_rename_presets" => {
            let presets = c.arg("presets")?;
            json(
                s.store
                    .save(&client.files, rename_presets::FILE_NAME, |f| {
                        rename_presets::save(f, presets)
                    })?,
            )
        }
        "load_duplicate_rules" => json(s.store.load(&client.files, RULES_FILE, |f| {
            let l = rename_presets::load_named(f, "duplicate rules");
            let persist = l.persist;
            (l, persist)
        })),
        "save_duplicate_rules" => {
            let rules = c.arg("rules")?;
            json(s.store.save(&client.files, RULES_FILE, |f| {
                rename_presets::save(f, rules)
            })?)
        }

        _ => Err(Failure::Request(
            StatusCode::NOT_FOUND,
            "unknown_command",
            "This command does not exist on the server".into(),
        )),
    }
}

fn open_overview(client: &Arc<Client>, root: PathBuf, recursive: bool, channel: u32) -> String {
    use fnf_lib::image_overview::{self, OverviewEvent};
    let id = image_overview::register();
    client
        .overviews
        .lock()
        .unwrap_or_else(|e| e.into_inner())
        .push(id.clone());
    let (page, fill) = (client.clone(), id.clone());
    std::thread::spawn(move || {
        let emit = |e: OverviewEvent| page.send(channel, &e);
        if let Err(err) = image_overview::fill(&fill, &root, recursive, &emit) {
            // the folder itself could not be read: the end carries the error
            emit(OverviewEvent::Done {
                truncated: false,
                unreadable: vec![err],
                unreadable_more: 0,
            });
            image_overview::close(&fill);
        }
    });
    id
}

/// `None` = the shares. One listing per hanging folder (design 029 E6).
async fn list_directory(mut call: Call<'_>) -> Answer {
    let dir = match call.arg::<Option<String>>("path")? {
        Some(raw) => call.input(&raw)?,
        None => call.server.home.clone(),
    };
    let listing = fnf_lib::listing_gate::global()
        .list(dir, |d| {
            // an archive is opened as a file: `access::read_dir` never sees it
            access::check(d, Follow::Yes)?;
            app::list_dir(d)
        })
        .await?;
    json(listing)
}

async fn read_body(request: Request) -> Result<Bytes, Failure> {
    let bad = |status, code, why: &str| Err(Failure::Request(status, code, why.into()));
    let body = axum::body::to_bytes(request.into_body(), MAX_BODY);
    match tokio::time::timeout(BODY_TIMEOUT, body).await {
        Ok(Ok(bytes)) => Ok(bytes),
        Ok(Err(_)) => bad(
            StatusCode::PAYLOAD_TOO_LARGE,
            "invalid_request",
            "the request is too large",
        ),
        Err(_) => bad(
            StatusCode::REQUEST_TIMEOUT,
            "timed_out",
            "the request did not arrive in time",
        ),
    }
}

pub async fn command(
    State(server): State<Arc<Server>>,
    UrlPath(command): UrlPath<String>,
    request: Request,
) -> Response {
    let id = request
        .headers()
        .get("x-fnf-client")
        .and_then(|v| v.to_str().ok())
        .filter(|id| valid_id(id))
        .map(str::to_owned);
    let Some(id) = id else {
        return refused(StatusCode::BAD_REQUEST, "invalid_request", "no page id");
    };
    let bytes = match read_body(request).await {
        Ok(b) => b,
        Err(f) => return f.into_response(),
    };
    let args = match serde_json::from_slice(&bytes) {
        Ok(Value::Object(args)) => args,
        _ => {
            return refused(
                StatusCode::BAD_REQUEST,
                "invalid_request",
                "the arguments are no JSON object",
            );
        }
    };
    let client = server.enter(&id);
    let answer = if command == "list_directory" {
        list_directory(Call {
            server: &server,
            client: &client,
            args,
        })
        .await
    } else {
        let work = move || {
            let call = Call {
                server: &server,
                client: &client,
                args,
            };
            run(&command, call)
        };
        // a panic in the work: its text (paths, internals) is not for the page
        tokio::task::spawn_blocking(work).await.unwrap_or_else(|_| {
            Err(FsError::new(FsErrorCode::Io, "The command failed", None).into())
        })
    };
    match answer {
        Ok(value) => Json(value).into_response(),
        Err(f) => f.into_response(),
    }
}

pub async fn health() -> Response {
    Json(serde_json::json!({ "status": "ok" })).into_response()
}

#[cfg(all(test, unix))]
mod tests;
