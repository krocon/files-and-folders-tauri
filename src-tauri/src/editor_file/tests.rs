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

/// Windows refuses to open any folder, Unix one without rights: still "not a file", not "access
/// denied".
#[cfg(unix)]
#[test]
fn a_folder_that_cannot_be_opened_is_no_file_either() {
    use std::os::unix::fs::PermissionsExt;
    let dir = tempdir().unwrap();
    let folder = dir.path().join("folder");
    fs::create_dir(&folder).unwrap();
    let rights = |mode| fs::set_permissions(&folder, fs::Permissions::from_mode(mode)).unwrap();
    rights(0);
    let (loaded, probed) = (load(&folder, None), probe(&folder));
    rights(0o700);
    assert_eq!(code(loaded), FsErrorCode::NotAFile);
    assert_eq!(code(probed), FsErrorCode::NotAFile);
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

    /// Replacing fails and the old file is gone (Windows can stop half way): the temporary file
    /// is the only one left – it stays, and the error names it.
    #[test]
    fn the_only_text_left_is_never_deleted() {
        if root() {
            return;
        }
        let (dir, path) = file(b"one");
        let saved = save::write(&path, b"two", &|| {
            fs::remove_file(&path).unwrap();
            chmod(dir.path(), 0o555);
            Ok(())
        });
        chmod(dir.path(), 0o755);
        let e = saved.unwrap_err();
        assert_eq!(e.code, FsErrorCode::SaveInterrupted);
        assert_eq!(fs::read(e.path.unwrap()).unwrap(), b"two");
    }

    /// Writing over the file itself breaks off (disk full): the whole text lies beside it.
    #[test]
    fn an_interrupted_save_says_where_the_text_is() {
        let (dir, path) = file(b"one");
        let tmp = dir.path().join("whole text");
        fs::write(&tmp, b"two").unwrap();
        let mut from = fs::File::open(&tmp).unwrap();
        let r = save::overwrite_in_place(&mut from, &tmp, &path, &|_, _| {
            Err(std::io::ErrorKind::StorageFull.into())
        });
        let e = r.unwrap_err();
        assert_eq!(e.code, FsErrorCode::SaveInterrupted);
        assert_eq!(e.path.as_deref(), Some(&*tmp.to_string_lossy()));
        assert_eq!(fs::read(&tmp).unwrap(), b"two");
    }

    /// No file can lie beside it, and the disk is full: the old content goes back.
    #[test]
    fn a_save_without_a_copy_puts_the_old_content_back() {
        use std::cell::Cell;
        use std::io::Write;
        let (_dir, path) = file(b"one one one");
        let before = stamp_of(&fs::metadata(&path).unwrap());
        let tries = Cell::new(0);
        let full = |to: &mut fs::File, bytes: &[u8]| {
            tries.set(tries.get() + 1);
            if tries.get() == 1 {
                to.write_all(&bytes[..2])?;
                return Err(std::io::ErrorKind::StorageFull.into());
            }
            to.write_all(bytes)
        };
        let r = save::overwrite_alone(&path, b"two", &full);
        assert_eq!(code(r), FsErrorCode::DiskFull);
        assert_eq!(fs::read(&path).unwrap(), b"one one one");
        // the next save does not take it for another program's file
        assert_eq!(stamp_of(&fs::metadata(&path).unwrap()), before);
        // not even that works any more: said so
        let r = save::overwrite_alone(&path, b"two", &|_, _| {
            Err(std::io::ErrorKind::StorageFull.into())
        });
        assert_eq!(code(r), FsErrorCode::SaveIncomplete);
        assert!(save::overwrite_alone(&path, b"two", &|to, bytes| to.write_all(bytes)).is_ok());
        assert_eq!(fs::read(&path).unwrap(), b"two");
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
        let mut from = fs::File::open(&tmp).unwrap();
        let copy = |a: &mut fs::File, b: &mut fs::File| std::io::copy(a, b);
        assert!(save::overwrite_in_place(&mut from, &tmp, &path, &copy).is_err());
        assert_eq!(fs::read(&victim).unwrap(), b"keep");
    }

    /// The temporary file in `dir`, if there is one.
    fn temp_in(dir: &Path) -> Option<PathBuf> {
        let mut found = fs::read_dir(dir).unwrap().flatten().map(|e| e.path());
        found.find(|p| p.to_string_lossy().contains(".fnf-edit-"))
    }

    /// A private file in a locked folder beside the share a foreign program writes to.
    fn share_and_secret(dir: &TempDir) -> (PathBuf, PathBuf) {
        let (locked, share) = (dir.path().join("locked"), dir.path().join("share"));
        fs::create_dir(&locked).unwrap();
        fs::create_dir(&share).unwrap();
        let secret = locked.join("secret");
        fs::write(&secret, "SECRET").unwrap();
        chmod(&secret, 0o600);
        let target = share.join("a.txt");
        fs::write(&target, "one").unwrap();
        chmod(&target, 0o666);
        (target, secret)
    }

    /// The share belongs to others too: a foreign container puts a link in the place of the
    /// temporary file. Nothing is read, changed or put in place through it.
    #[test]
    fn a_link_in_the_place_of_the_temporary_file_leads_nowhere() {
        for hard_link in [false, true] {
            let dir = tempdir().unwrap();
            let (target, secret) = share_and_secret(&dir);
            let share = target.parent().unwrap();
            if hard_link {
                fs::hard_link(&target, share.join("b.txt")).unwrap();
            }
            let saved = save::write(&target, b"mine", &|| {
                let tmp = temp_in(share).unwrap();
                fs::remove_file(&tmp).unwrap();
                symlink(&secret, &tmp).unwrap();
                Ok(())
            });
            assert!(!fs::symlink_metadata(&target).unwrap().is_symlink());
            let now = fs::read(&target).unwrap();
            match hard_link {
                // written from the open file, whatever has its name
                true => assert_eq!((saved, now), (Ok(()), b"mine".to_vec())),
                false => assert_eq!((code(saved), now), (FsErrorCode::Io, b"one".to_vec())),
            }
            assert_eq!(fs::read(&secret).unwrap(), b"SECRET");
            assert_eq!(temp_in(share), None);
        }
    }

    /// The same as fast as a foreign program can, while the text is being written.
    #[test]
    fn a_foreign_program_gets_nothing_by_swapping_the_temporary_file() {
        use std::sync::atomic::{AtomicBool, Ordering};
        for hard_link in [false, true] {
            let dir = tempdir().unwrap();
            let (target, secret) = share_and_secret(&dir);
            let share = target.parent().unwrap();
            if hard_link {
                fs::hard_link(&target, share.join("b.txt")).unwrap();
            }
            let read = load(&target, None).unwrap();
            let text = "my long work\n".repeat(200_000);
            let stop = AtomicBool::new(false);
            let saved = std::thread::scope(|s| {
                s.spawn(|| {
                    while !stop.load(Ordering::Relaxed) {
                        if let Some(tmp) = temp_in(share)
                            && fs::remove_file(&tmp).is_ok()
                        {
                            let _ = symlink(&secret, &tmp);
                            return;
                        }
                    }
                });
                let saved = save(&target, &request(&read, &text));
                stop.store(true, Ordering::Relaxed);
                saved
            });
            assert_eq!(mode(&secret), 0o600, "{saved:?}");
            assert_eq!(fs::read(&secret).unwrap(), b"SECRET");
            assert!(!fs::symlink_metadata(&target).unwrap().is_symlink());
            let expected = if saved.is_ok() { &*text } else { "one" };
            assert!(fs::read_to_string(&target).unwrap() == expected);
        }
    }

    /// A private file was moved into a folder whose access list new files inherit.
    #[cfg(target_os = "macos")]
    #[test]
    fn saving_opens_a_private_file_to_nobody() {
        use std::process::Command;
        let dir = tempdir().unwrap();
        let shared = dir.path().join("shared");
        fs::create_dir(&shared).unwrap();
        let chmod_acl = Command::new("chmod")
            .args(["+a", "everyone allow read,file_inherit"])
            .arg(&shared)
            .status();
        assert!(chmod_acl.unwrap().success());
        let outside = dir.path().join("key");
        fs::write(&outside, "one").unwrap();
        chmod(&outside, 0o600);
        let path = shared.join("key");
        fs::rename(&outside, &path).unwrap();
        let acl = || {
            let ls = Command::new("ls").arg("-le").arg(&path).output().unwrap();
            String::from_utf8_lossy(&ls.stdout).contains("everyone")
        };
        assert!(!acl());
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        assert!(!acl());
        assert_eq!(mode(&path), 0o600);
    }

    #[cfg(target_os = "linux")]
    #[test]
    fn saving_opens_a_private_file_to_nobody() {
        use std::ffi::OsStr;
        let dir = tempdir().unwrap();
        let shared = dir.path().join("shared");
        fs::create_dir(&shared).unwrap();
        // user::rwx, user:12345:rw-, group::r-x, mask::rwx, other::---
        let mut acl = vec![2u8, 0, 0, 0];
        for (tag, perm, id) in [
            (1u16, 7u16, u32::MAX),
            (2, 6, 12345),
            (4, 5, u32::MAX),
            (0x10, 7, u32::MAX),
            (0x20, 0, u32::MAX),
        ] {
            acl.extend(tag.to_le_bytes());
            acl.extend(perm.to_le_bytes());
            acl.extend(id.to_le_bytes());
        }
        let default = OsStr::new("system.posix_acl_default");
        let folder = fs::File::open(&shared).unwrap();
        if meta::xattr::set(&folder, default, &acl).is_err() {
            return; // a file system without access lists
        }
        let outside = dir.path().join("key");
        fs::write(&outside, "one").unwrap();
        chmod(&outside, 0o640);
        let path = shared.join("key");
        fs::rename(&outside, &path).unwrap();
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        let access = OsStr::new("system.posix_acl_access");
        assert!(meta::xattr::get(&fs::File::open(&path).unwrap(), access).is_err());
        assert_eq!(mode(&path), 0o640);
    }

    #[cfg(any(target_os = "macos", target_os = "linux"))]
    #[test]
    fn extended_attributes_stay() {
        use std::ffi::OsStr;
        let (_dir, path) = file(b"one");
        let name = OsStr::new("user.fnf.test");
        let open = |p: &Path| fs::File::open(p).unwrap();
        if meta::xattr::set(&open(&path), name, b"\0tag").is_err() {
            return; // a file system without attributes
        }
        let read = load(&path, None).unwrap();
        save(&path, &request(&read, "two")).unwrap();
        assert_eq!(meta::xattr::get(&open(&path), name).unwrap(), b"\0tag");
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

/// `appdata` lies on one pool only: Unraid makes the share a link to it. A link in there leads
/// to the pool by its physical name, which is hidden – it is the share all the same.
#[cfg(unix)]
#[test]
fn a_link_in_a_share_with_exclusive_access_can_be_saved() {
    use crate::access::{Policy, Settings, install};
    use std::os::unix::fs::symlink;
    let dir = tempdir().unwrap();
    let root = fs::canonicalize(dir.path()).unwrap();
    let pool = root.join("mnt/cache/appdata/nginx");
    fs::create_dir_all(&pool).unwrap();
    fs::create_dir_all(root.join("mnt/user/other/x")).unwrap();
    symlink(
        root.join("mnt/cache/appdata"),
        root.join("mnt/user/appdata"),
    )
    .unwrap();
    fs::write(pool.join("real.conf"), "one").unwrap();
    symlink("real.conf", pool.join("site.conf")).unwrap();
    let settings = Settings {
        root: root.clone(),
        view: root.clone(),
        exclude: vec![],
        show: vec![],
        show_disks: false,
        own: vec![],
        private: vec![],
    };
    install(Policy::new(settings).unwrap());
    let link = root.join("mnt/user/appdata/nginx/site.conf");
    let read = load(&link, None).unwrap();
    assert!(!read.read_only);
    save(&link, &request(&read, "two")).unwrap();
    assert_eq!(fs::read(pool.join("real.conf")).unwrap(), b"two");
    assert!(fs::symlink_metadata(&link).unwrap().is_symlink());
}

/// The folder is swapped for a link into a locked one right before the text goes into the file.
#[cfg(unix)]
#[test]
fn a_file_is_not_written_in_place_in_a_locked_folder() {
    use crate::access::{Policy, Settings, install};
    use std::os::unix::fs::symlink;
    let dir = tempdir().unwrap();
    let root = fs::canonicalize(dir.path()).unwrap();
    let (sub, locked) = (
        root.join("mnt/user/Texte/sub"),
        root.join("mnt/user/Geheim"),
    );
    fs::create_dir_all(&sub).unwrap();
    fs::create_dir_all(&locked).unwrap();
    fs::write(sub.join("a.txt"), "one").unwrap();
    fs::hard_link(sub.join("a.txt"), sub.join("b.txt")).unwrap();
    fs::write(locked.join("a.txt"), "secret").unwrap();
    let settings = Settings {
        root: root.clone(),
        view: root.clone(),
        exclude: vec!["/mnt/user/Geheim".into()],
        show: vec![],
        show_disks: false,
        own: vec![],
        private: vec![],
    };
    install(Policy::new(settings).unwrap());
    let saved = save::write(&sub.join("a.txt"), b"mine", &|| {
        fs::rename(&sub, sub.with_file_name("away")).unwrap();
        symlink(&locked, &sub).unwrap();
        Ok(())
    });
    assert_eq!(code(saved), FsErrorCode::PathExcluded);
    assert_eq!(fs::read(locked.join("a.txt")).unwrap(), b"secret");
}
