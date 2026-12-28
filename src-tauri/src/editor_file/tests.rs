use super::encode::{Unmappable, encode};
use super::*;
use std::fs;
use tempfile::{TempDir, tempdir};

fn file(content: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempdir().unwrap();
    let path = dir.path().join("Größe ä b.txt");
    fs::write(&path, content).unwrap();
    (dir, path)
}

fn request(read: &EditorFile, text: &str) -> SaveRequest {
    SaveRequest {
        text: text.into(),
        encoding: read.encoding.into(),
        bom: read.bom,
        expected: read.stamp.clone(),
        overwrite: false,
    }
}

fn code<T: std::fmt::Debug>(r: Result<T, FsError>) -> FsErrorCode {
    r.unwrap_err().code
}

/// Names in the folder – nothing temporary may stay behind.
fn names(dir: &TempDir) -> Vec<String> {
    let mut v: Vec<String> = fs::read_dir(dir.path())
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    v.sort();
    v
}

/// Makes sure the next write gets another modification time.
fn touch_later(path: &Path) {
    let t = fs::metadata(path).unwrap().modified().unwrap();
    let f = fs::File::options().write(true).open(path).unwrap();
    f.set_modified(t + std::time::Duration::from_secs(5))
        .unwrap();
}

// ---- reading and writing back ----

#[test]
fn every_encoding_comes_back_byte_for_byte() {
    let utf16 = |s: &str, le: bool, bom: bool| {
        let mut out = Vec::new();
        for u in bom.then_some(0xFEFF).into_iter().chain(s.encode_utf16()) {
            out.extend(if le { u.to_le_bytes() } else { u.to_be_bytes() });
        }
        out
    };
    let s = "Grüße 🎉\r\nzwei\nüber\r\u{2028}ende";
    let cases: Vec<(&str, Vec<u8>, &str, bool)> = vec![
        ("utf-8", s.as_bytes().to_vec(), s, false),
        ("utf-8", [b"\xEF\xBB\xBF", s.as_bytes()].concat(), s, true),
        ("utf-16le", utf16(s, true, true), s, true),
        ("utf-16be", utf16(s, false, true), s, true),
        (
            "utf-16le",
            utf16("plain ascii text", true, false),
            "plain ascii text",
            false,
        ),
        (
            "utf-16be",
            utf16("plain ascii text", false, false),
            "plain ascii text",
            false,
        ),
        (
            "windows-1252",
            b"5 \x80 f\xFCr \x93alle\x94\r\n".to_vec(),
            "5 € für “alle”\r\n",
            false,
        ),
        ("utf-8", Vec::new(), "", false),
        ("utf-8", b"\xEF\xBB\xBF".to_vec(), "", true),
    ];
    for (enc, bytes, text, bom) in cases {
        let (_dir, path) = file(&bytes);
        let read = load(&path, None).unwrap();
        assert_eq!(
            (read.encoding, read.text.as_str(), read.bom),
            (enc, text, bom)
        );
        assert!(!read.lossy && !read.read_only, "{enc}");
        assert_eq!(read.name, "Größe ä b.txt");
        save(&path, &request(&read, &read.text)).unwrap();
        assert_eq!(fs::read(&path).unwrap(), bytes, "{enc}");
    }
}

#[test]
fn an_encoding_can_be_chosen() {
    let (_dir, path) = file(b"f\xFCr \x81");
    let guessed = load(&path, None).unwrap();
    assert_eq!((guessed.encoding, guessed.lossy), ("windows-1252", true));
    let chosen = load(&path, Some("latin-1")).unwrap();
    assert_eq!((chosen.text.as_str(), chosen.lossy), ("für \u{81}", false));
    save(&path, &request(&chosen, &chosen.text)).unwrap();
    assert_eq!(fs::read(&path).unwrap(), b"f\xFCr \x81");
    assert_eq!(
        code(load(&path, Some("klingon"))),
        FsErrorCode::InvalidMessage
    );
}

#[test]
fn a_file_changes_its_encoding_on_saving() {
    let (_dir, path) = file("für 5 €".as_bytes());
    let read = load(&path, None).unwrap();
    let mut req = request(&read, "für 5 €");
    req.encoding = "windows-1252".into();
    let stamp = save(&path, &req).unwrap();
    assert_eq!(fs::read(&path).unwrap(), b"f\xFCr 5 \x80");
    req.encoding = "latin-1".into();
    req.expected = stamp;
    req.text = "eins\r\nzwei\rfür 5 €".into();
    let e = save(&path, &req).unwrap_err();
    assert_eq!(
        (e.code, e.message.as_str()),
        (FsErrorCode::UnmappableChar, "€ (3:7)")
    );
    // nothing was touched
    assert_eq!(fs::read(&path).unwrap(), b"f\xFCr 5 \x80");
    req.encoding = "klingon".into();
    assert_eq!(code(save(&path, &req)), FsErrorCode::InvalidMessage);
}

#[test]
fn what_an_encoding_does_not_have_is_named_with_its_place() {
    let at = |ch, line, column| Err(Unmappable { ch, line, column });
    assert_eq!(encode("a\n\nbc–", Encoding::Latin1, false), at('–', 3, 3));
    assert_eq!(encode("ä🎉", Encoding::Windows1252, false), at('🎉', 1, 2));
    // a control character that Windows-1252 uses for something else
    assert_eq!(
        encode("\u{80}", Encoding::Windows1252, false),
        at('\u{80}', 1, 1)
    );
    // the replacement character of a lossy read is no character of the old encodings
    assert_eq!(
        encode("\u{FFFD}", Encoding::Windows1252, false),
        at('\u{FFFD}', 1, 1)
    );
    // no byte order mark where there is none
    assert_eq!(encode("a", Encoding::Latin1, true).unwrap(), b"a");
}

#[test]
fn only_text_up_to_the_limit() {
    let (_dir, path) = file(b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR");
    assert_eq!(code(load(&path, None)), FsErrorCode::NotText);
    let limit = MAX_LOAD_BYTES as usize;
    fs::write(&path, vec![b'x'; limit]).unwrap();
    assert_eq!(load(&path, None).unwrap().text.len(), limit);
    fs::write(&path, vec![b'x'; limit + 1]).unwrap();
    assert_eq!(code(load(&path, None)), FsErrorCode::FileTooLarge);
}

#[test]
fn more_than_the_limit_can_still_be_saved_up_to_another_one() {
    let (_dir, path) = file(b"x");
    let read = load(&path, None).unwrap();
    let stamp = save(
        &path,
        &request(&read, &"x".repeat(MAX_LOAD_BYTES as usize + 1)),
    )
    .unwrap();
    assert_eq!(stamp.size, MAX_LOAD_BYTES + 1);
    let mut req = request(&read, &"x".repeat(MAX_SAVE_BYTES + 1));
    req.expected = stamp.clone();
    assert_eq!(code(save(&path, &req)), FsErrorCode::FileTooLarge);
    assert_eq!(check(&path).unwrap(), Some(stamp));
}

#[test]
fn folders_and_missing_files_are_no_files_to_edit() {
    let (dir, path) = file(b"x");
    assert_eq!(code(load(dir.path(), None)), FsErrorCode::NotAFile);
    fs::remove_file(&path).unwrap();
    assert_eq!(code(load(&path, None)), FsErrorCode::NotFound);
    assert_eq!(check(&path).unwrap(), None);
}

/// A pipe or a socket would hold the program up for ever.
#[cfg(unix)]
#[test]
fn a_pipe_is_never_opened() {
    use std::os::unix::ffi::OsStrExt;
    let dir = tempdir().unwrap();
    let path = dir.path().join("pipe");
    let c = std::ffi::CString::new(path.as_os_str().as_bytes()).unwrap();
    // SAFETY: a valid path
    assert_eq!(unsafe { libc::mkfifo(c.as_ptr(), 0o600) }, 0);
    assert_eq!(code(load(&path, None)), FsErrorCode::NotAFile);
}

#[test]
fn looks_before_a_window_opens() {
    let (dir, path) = file(b"text");
    let place = fs::canonicalize(&path).unwrap();
    assert_eq!(probe(&path).unwrap(), place);
    #[cfg(unix)]
    {
        let link = dir.path().join("link");
        std::os::unix::fs::symlink(&path, &link).unwrap();
        assert_eq!(probe(&link).unwrap(), place);
    }
    assert_eq!(code(probe(dir.path())), FsErrorCode::NotAFile);
    assert_eq!(code(probe(&dir.path().join("no"))), FsErrorCode::NotFound);
    fs::write(&path, b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR").unwrap();
    assert_eq!(code(probe(&path)), FsErrorCode::NotText);
    let f = fs::File::create(&path).unwrap();
    f.set_len(MAX_LOAD_BYTES + 1).unwrap();
    assert_eq!(code(probe(&path)), FsErrorCode::FileTooLarge);
}

// ---- someone else changes the file ----

#[test]
fn a_file_that_changed_meanwhile_is_not_overwritten_unasked() {
    let (dir, path) = file(b"one");
    let read = load(&path, None).unwrap();
    assert_eq!(check(&path).unwrap().as_ref(), Some(&read.stamp));
    fs::write(&path, b"two").unwrap();
    touch_later(&path);
    assert_ne!(check(&path).unwrap().as_ref(), Some(&read.stamp));
    let mut req = request(&read, "mine");
    assert_eq!(code(save(&path, &req)), FsErrorCode::ChangedOnDisk);
    assert_eq!(fs::read(&path).unwrap(), b"two");
    assert_eq!(names(&dir).len(), 1);
    req.overwrite = true;
    let stamp = save(&path, &req).unwrap();
    assert_eq!(fs::read(&path).unwrap(), b"mine");
    // the next save knows the new file
    req.overwrite = false;
    req.expected = stamp;
    req.text = "again".into();
    save(&path, &req).unwrap();
    assert_eq!(fs::read(&path).unwrap(), b"again");
}

#[test]
fn a_file_that_went_away_comes_back_only_on_request() {
    let (dir, path) = file(b"one");
    let read = load(&path, None).unwrap();
    fs::remove_file(&path).unwrap();
    let mut req = request(&read, "mine");
    assert_eq!(code(save(&path, &req)), FsErrorCode::ChangedOnDisk);
    assert!(names(&dir).is_empty());
    req.overwrite = true;
    save(&path, &req).unwrap();
    assert_eq!(fs::read(&path).unwrap(), b"mine");
    // its folder is gone as well: nothing is created there
    let gone = dir.path().join("sub/x.txt");
    assert_eq!(code(save(&gone, &req)), FsErrorCode::NotFound);
}

#[test]
fn a_change_right_before_replacing_is_seen() {
    let (dir, path) = file(b"one");
    let read = load(&path, None).unwrap();
    let r = save::write(&path, b"mine", &|| {
        fs::write(&path, b"two two").unwrap();
        same_as(&path, &read.stamp)
    });
    assert_eq!(code(r), FsErrorCode::ChangedOnDisk);
    assert_eq!(fs::read(&path).unwrap(), b"two two");
    assert_eq!(names(&dir).len(), 1);
}

// ---- what belongs to the file ----

#[cfg(unix)]
mod unix {
    use super::*;
    use std::os::unix::fs::{MetadataExt, PermissionsExt, symlink};

    fn mode(path: &Path) -> u32 {
        fs::metadata(path).unwrap().permissions().mode() & 0o7777
    }
    fn chmod(path: &Path, mode: u32) {
        fs::set_permissions(path, fs::Permissions::from_mode(mode)).unwrap();
    }
    fn root() -> bool {
        // SAFETY: no arguments, never fails
        unsafe { libc::geteuid() == 0 }
    }

    #[test]
    fn permissions_stay() {
        for m in [0o600, 0o755, 0o640] {
            let (dir, path) = file(b"one");
            chmod(&path, m);
            let read = load(&path, None).unwrap();
            save(&path, &request(&read, "two")).unwrap();
            assert_eq!(mode(&path), m, "{m:o}");
            assert_eq!(names(&dir).len(), 1);
        }
    }

    #[test]
    fn a_link_stays_a_link() {
        let (dir, path) = file(b"one");
        let link = dir.path().join("link");
        symlink(&path, &link).unwrap();
        let read = load(&link, None).unwrap();
        assert_eq!(read.name, "link");
        save(&link, &request(&read, "two")).unwrap();
        assert!(fs::symlink_metadata(&link).unwrap().is_symlink());
        assert_eq!(fs::read(&path).unwrap(), b"two");
        // a link to nowhere creates nothing, whatever is asked
        fs::remove_file(&path).unwrap();
        let mut req = request(&read, "three");
        req.overwrite = true;
        assert_eq!(code(save(&link, &req)), FsErrorCode::NotFound);
        assert!(!path.exists());
    }

    #[test]
    fn all_names_of_a_file_see_the_new_text() {
        let (dir, path) = file(b"one");
        let other = dir.path().join("other");
        fs::hard_link(&path, &other).unwrap();
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        assert_eq!(fs::read(&other).unwrap(), b"two");
        let ino = |p: &Path| fs::metadata(p).unwrap().ino();
        assert_eq!(ino(&path), ino(&other));
        assert_eq!(names(&dir).len(), 2);
    }

    #[test]
    fn a_file_without_write_permission_is_left_alone() {
        if root() {
            return; // root may write everything
        }
        let (dir, path) = file(b"one");
        chmod(&path, 0o444);
        let read = load(&path, None).unwrap();
        assert!(read.read_only);
        // its folder would allow to replace it
        assert_eq!(
            code(save(&path, &request(&read, "two"))),
            FsErrorCode::PermissionDenied
        );
        assert_eq!(fs::read(&path).unwrap(), b"one");
        assert_eq!(names(&dir).len(), 1);
    }

    #[test]
    fn a_writable_file_in_a_locked_folder_is_written_in_place() {
        if root() {
            return;
        }
        let (dir, path) = file(b"one one");
        chmod(dir.path(), 0o555);
        let read = load(&path, None).unwrap();
        let saved = save(&path, &request(&read, "two"));
        chmod(dir.path(), 0o755);
        saved.unwrap();
        assert_eq!(fs::read(&path).unwrap(), b"two");
        assert_eq!(names(&dir).len(), 1);
    }

    /// Writing over the file itself breaks off (disk full): the whole text lies beside it.
    #[test]
    fn an_interrupted_save_says_where_the_text_is() {
        let (dir, path) = file(b"one");
        let tmp = dir.path().join("whole text");
        fs::write(&tmp, b"two").unwrap();
        let r = save::overwrite_in_place(&tmp, &path, &|_, _| {
            Err(std::io::ErrorKind::StorageFull.into())
        });
        let e = r.unwrap_err();
        assert_eq!(e.code, FsErrorCode::SaveInterrupted);
        assert_eq!(e.path.as_deref(), Some(&*tmp.to_string_lossy()));
        assert_eq!(fs::read(&tmp).unwrap(), b"two");
    }

    /// The name was replaced by a link after it was looked at: nothing is written through it.
    #[test]
    fn nothing_is_written_through_a_planted_link() {
        let (dir, path) = file(b"one");
        let victim = dir.path().join("victim");
        fs::write(&victim, b"keep").unwrap();
        let tmp = dir.path().join("t");
        fs::write(&tmp, b"two").unwrap();
        fs::remove_file(&path).unwrap();
        symlink(&victim, &path).unwrap();
        assert!(save::overwrite_in_place(&tmp, &path, &|a, b| std::io::copy(a, b)).is_err());
        assert_eq!(fs::read(&victim).unwrap(), b"keep");
    }

    #[cfg(any(target_os = "macos", target_os = "linux"))]
    #[test]
    fn extended_attributes_stay() {
        use std::ffi::OsStr;
        let (_dir, path) = file(b"one");
        let name = OsStr::new("user.fnf.test");
        if meta::xattr::set(&path, name, b"\0tag").is_err() {
            return; // a file system without attributes
        }
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        assert_eq!(meta::xattr::get(&path, name).unwrap(), b"\0tag");
    }

    #[cfg(target_os = "macos")]
    #[test]
    fn creation_date_and_hidden_flag_stay() {
        use std::os::macos::fs::MetadataExt as _;
        use std::process::Command;
        let (_dir, path) = file(b"one");
        assert!(
            Command::new("chflags")
                .arg("hidden")
                .arg(&path)
                .status()
                .unwrap()
                .success()
        );
        let acl = ["+a", "everyone deny delete"];
        assert!(
            Command::new("chmod")
                .args(acl)
                .arg(&path)
                .status()
                .unwrap()
                .success()
        );
        let before = fs::metadata(&path).unwrap();
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        assert_eq!(fs::read(&path).unwrap(), b"two");
        let after = fs::metadata(&path).unwrap();
        assert_eq!(before.created().unwrap(), after.created().unwrap());
        assert_eq!(before.st_flags(), after.st_flags());
        let ls = Command::new("ls").arg("-le").arg(&path).output().unwrap();
        assert!(String::from_utf8_lossy(&ls.stdout).contains("deny delete"));
        assert!(
            Command::new("chmod")
                .arg("-N")
                .arg(&path)
                .status()
                .unwrap()
                .success()
        );
    }
}

// ---- the server's locked folders ----

#[cfg(unix)]
#[test]
fn a_locked_folder_is_neither_read_nor_written() {
    use crate::access::{Policy, Settings, install};
    use std::os::unix::fs::symlink;
    let dir = tempdir().unwrap();
    let root = fs::canonicalize(dir.path()).unwrap();
    let share = root.join("mnt/user/Texte");
    let locked = root.join("mnt/user/Geheim");
    fs::create_dir_all(&share).unwrap();
    fs::create_dir_all(&locked).unwrap();
    fs::write(share.join("a.txt"), "one").unwrap();
    fs::write(locked.join("b.txt"), "secret").unwrap();
    symlink(locked.join("b.txt"), share.join("way in.txt")).unwrap();
    install(
        Policy::new(Settings {
            root: root.clone(),
            view: root.clone(),
            exclude: vec!["/mnt/user/Geheim".into()],
            show: Vec::new(),
            show_disks: false,
            own: Vec::new(),
            private: Vec::new(),
        })
        .unwrap(),
    );
    let read = load(&share.join("a.txt"), None).unwrap();
    save(&share.join("a.txt"), &request(&read, "two")).unwrap();
    for path in [locked.join("b.txt"), share.join("way in.txt")] {
        assert_eq!(code(load(&path, None)), FsErrorCode::PathExcluded);
        assert_eq!(code(check(&path)), FsErrorCode::PathExcluded);
        let mut req = request(&read, "x");
        req.overwrite = true;
        assert_eq!(code(save(&path, &req)), FsErrorCode::PathExcluded);
    }
    assert_eq!(fs::read(locked.join("b.txt")).unwrap(), b"secret");
}
