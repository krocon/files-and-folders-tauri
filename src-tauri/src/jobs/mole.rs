//! Jobs `molePreview`, `moleClean`, `moleInstall` (design 082): `mo clean --dry-run`,
//! `mo clean` and `brew install mole` (through [`brew`]). The specs carry nothing –
//! program, arguments and environment are resolved here, from the [`MoleHub`].
//!
//! - No shell, own process group, standard input closed: Mole then runs in its
//!   non-interactive mode – it asks nothing and reads no key (design 082 E4).
//! - Mole tries `sudo -n` itself. The cleanup therefore starts only after a preview that
//!   reported the system caches as skipped, and ends at once when Mole reports a sudo
//!   session after all (design 082 E11). Nothing here ever starts `sudo`.
//! - Output is foreign text: cleaned, bounded, sent to the dialog as plain lines, never
//!   logged. The list file is read only when this run wrote it.

use super::brew::{self, BrewLock, Formula};
use super::watched::{self, Batch, Watched};
use super::{Control, JobEvent, JobState, Progress, Summary};
use crate::error::{FsError, FsErrorCode};
use crate::mole::locate::{MIN_VERSION, version_of};
use crate::mole::preview::{self, MAX_RAW_LINES, MAX_SOURCE_BYTES};
use crate::mole::{MoleEnv, MoleHub, MoleOp};
use crate::platform::process::spawn_group;
use crate::tools::spawn_error;
use std::collections::VecDeque;
use std::path::PathBuf;
use std::process::Command;
use std::sync::Arc;
use std::time::SystemTime;

/// The line Mole prints before it deletes anything when it has administrator access.
const SUDO_LINE: &str = "sudo session active";
/// … and the one it prints when it leaves the system caches alone.
const SKIPPED_LINE: &str = "System-level cleanup skipped";
const SECTION_CHARS: usize = 80;
/// Areas reported to the dialog (Mole has about fifteen).
const MAX_SECTIONS: usize = 100;

/// The arguments of `mo` (preview, cleanup) and of `brew` (installation): fixed.
pub fn args(op: MoleOp) -> &'static [&'static str] {
    match op {
        MoleOp::Preview => &["clean", "--dry-run"],
        MoleOp::Clean => &["clean"],
        MoleOp::Install => brew::args(Formula::Mole),
    }
}

fn failed(e: FsError) -> (JobState, Summary) {
    (
        JobState::Failed,
        Summary {
            error: Some(e),
            ..Summary::default()
        },
    )
}

fn error(code: FsErrorCode, message: &str) -> FsError {
    FsError::new(code, message, None)
}

/// The program of `op`, checked: `brew` from its known place, `mo` in a version the app
/// was checked against.
fn program_for(op: MoleOp, env: &MoleEnv) -> Result<PathBuf, FsError> {
    if op == MoleOp::Install {
        return env
            .brew
            .clone()
            .ok_or_else(|| error(FsErrorCode::BrewMissing, "Homebrew was not found"));
    }
    let mole = env
        .mole
        .clone()
        .ok_or_else(|| error(FsErrorCode::MoleMissing, "Mole was not found"))?;
    match version_of(&mole, &child_env(env)) {
        Some(v) if v >= MIN_VERSION => Ok(mole),
        _ => Err(error(
            FsErrorCode::MoleTooOld,
            "This version of Mole is older than the one the app was checked against",
        )),
    }
}

/// The environment of `mo` and of the installation: see [`watched::child_env`].
pub fn child_env(env: &MoleEnv) -> Vec<(String, String)> {
    watched::child_env(&env.env)
}

/// What the lines of a run are collected into, and what is sent on while it runs.
struct Live<'a> {
    id: &'a str,
    op: MoleOp,
    emit: &'a (dyn Fn(JobEvent) + Send + Sync),
    /// The last [`MAX_RAW_LINES`] lines.
    lines: VecDeque<String>,
    pending: Batch,
    /// Every area so far, in order (the last one is where Mole is).
    sections: Vec<String>,
    /// Mole said that it skips the system caches (a cleanup must hear it before its first area).
    system_skipped: bool,
    /// A cleanup that has, or might have, administrator access: it is ended.
    admin: bool,
}

impl Watched for Live<'_> {
    fn line(&mut self, line: String) {
        let text = line.trim();
        if self.op == MoleOp::Clean {
            self.system_skipped |= text.contains(SKIPPED_LINE);
            // fail-closed (review 082 #3): Mole says before its first area whether the
            // system is skipped – a cleanup that did not say so does not go on, however a
            // later version words the other case
            let first_area = self.sections.is_empty() && text.starts_with('➤');
            if text.contains(SUDO_LINE) || (first_area && !self.system_skipped) {
                self.admin = true;
            }
        }
        let heading = text
            .strip_prefix('➤')
            .or_else(|| text.strip_prefix("==>"))
            .map(|h| h.trim().chars().take(SECTION_CHARS).collect::<String>());
        if let Some(section) = heading.filter(|h| !h.is_empty())
            && self.sections.last() != Some(&section)
            && self.sections.len() < MAX_SECTIONS
        {
            self.sections.push(section.clone());
            (self.emit)(JobEvent::Progress {
                id: self.id.to_string(),
                progress: Progress {
                    current: Some(section),
                    ..Progress::default()
                },
            });
            // at once, and never dropped: the dialog's list of areas
            self.report(true, None, Vec::new());
        }
        if self.lines.len() == MAX_RAW_LINES {
            self.lines.pop_front();
        }
        self.lines.push_back(line.clone());
        if self.op != MoleOp::Preview {
            self.pending.push(line);
        }
    }

    fn tick(&mut self) {
        if let Some(lines) = self.pending.due() {
            self.report(true, None, lines);
        }
    }

    fn kill_now(&self) -> bool {
        self.admin
    }
}

impl Live<'_> {
    fn report(&self, partial: bool, report: Option<preview::Report>, lines: Vec<String>) {
        (self.emit)(JobEvent::MoleReport {
            id: self.id.to_string(),
            op: self.op,
            partial,
            report: report.map(Box::new),
            lines,
            sections: self.sections.clone(),
        });
    }
}

pub fn run(
    id: &str,
    op: MoleOp,
    hub: &Arc<MoleHub>,
    brew_lock: &BrewLock,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let Some(env) = hub.env().filter(|e| e.supported) else {
        return failed(error(
            FsErrorCode::MoleUnsupported,
            "Mole is not available here",
        ));
    };
    // from here to the end of this function no other Mole job runs
    let _running = match hub.begin(op) {
        Ok(r) => r,
        Err(e) => return failed(e),
    };
    // `mo clean` deletes Homebrew's downloads and lock files and runs `brew cleanup`: no
    // installation may run meanwhile (the installation takes the lock in `brew::install`)
    let _homebrew = match (op == MoleOp::Clean)
        .then(|| brew_lock.acquire())
        .transpose()
    {
        Ok(guard) => guard,
        Err(e) => return failed(e),
    };
    if op == MoleOp::Preview {
        // review 082 #1: from now on the older preview says nothing – if this one fails or
        // is cancelled, there is none
        hub.forget();
    }
    let program = match program_for(op, &env) {
        Ok(p) => p,
        Err(e) => return failed(e),
    };
    if control.is_cancelled() {
        return (JobState::Cancelled, Summary::default());
    }
    let started = SystemTime::now();
    let mut live = Live {
        id,
        op,
        emit,
        lines: VecDeque::new(),
        pending: Batch::new(),
        sections: Vec::new(),
        system_skipped: false,
        admin: false,
    };
    let ended = if op == MoleOp::Install {
        brew::install(
            Formula::Mole,
            &program,
            &env.env,
            env.silence_limit,
            brew_lock,
            control,
            &mut live,
        )
    } else {
        let mut cmd = Command::new(&program);
        cmd.args(args(op)).current_dir("/");
        for (k, v) in child_env(&env) {
            cmd.env(k, v);
        }
        // stdin = null, stdout/stderr piped, own process group
        spawn_group(cmd)
            .map_err(|e| spawn_error(&e, "mo"))
            .map(|g| watched::watch(g, env.silence_limit, MAX_SOURCE_BYTES, control, &mut live))
    };
    let ended = match ended {
        Ok(e) => e,
        Err(e) => return failed(e),
    };
    if op == MoleOp::Clean {
        // whatever happened: the preview no longer describes the disk
        hub.forget();
    }
    if ended.cancelled {
        return (JobState::Cancelled, Summary::default());
    }
    let lines: Vec<String> = live.lines.iter().cloned().collect();
    if live.admin {
        live.report(false, None, lines);
        return failed(error(
            FsErrorCode::MoleAdminSession,
            "Mole reported administrator access",
        ));
    }
    if ended.timed_out {
        live.report(false, None, lines);
        return failed(error(FsErrorCode::TimedOut, "No output for too long"));
    }
    if !ended.success {
        live.report(false, None, lines);
        return failed(if op == MoleOp::Install {
            brew::failure()
        } else {
            error(FsErrorCode::MoleFailed, "Mole reported an error")
        });
    }
    if op == MoleOp::Preview {
        let list = preview::read_list(&env.list_file, started);
        let mut report = preview::parse(&ended.stdout, list.as_deref(), &env.home);
        report.id = crate::shell::env::new_marker();
        hub.store(report.clone());
        live.report(false, Some(report), Vec::new());
    } else {
        live.report(false, None, lines);
    }
    (JobState::Done, Summary::default())
}
