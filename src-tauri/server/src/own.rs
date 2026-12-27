//! Where on the host does the server's own folder lie? (design 089 E4)
//!
//! `/config` is a bind mount of a folder below `/mnt` – usually
//! `/mnt/user/appdata/files-and-folders`. Through the shares the app could delete its own
//! settings, or someone could read what lies there. The folder is found by a marker: a file with
//! a random name in `/config` turns up at the same place in the share. Device and inode do not
//! help – Unraid's user shares are a file system of their own with their own numbers.

use std::fs;
use std::path::{Path, PathBuf};

/// The path a bind mount shows, below its file system: field 4 of the line in
/// `/proc/self/mountinfo` whose mount point (field 5) is the longest above `dir`.
pub fn mount_root(mountinfo: &str, dir: &Path) -> Option<PathBuf> {
    mountinfo
        .lines()
        .filter_map(|line| {
            let mut fields = line.split(' ');
            let root = unescape(fields.nth(3)?);
            let point = PathBuf::from(unescape(fields.next()?));
            let rest = dir.strip_prefix(&point).ok()?.to_path_buf();
            Some((point.components().count(), Path::new(&root).join(rest)))
        })
        .max_by_key(|(depth, _)| *depth)
        .map(|(_, root)| root)
}

/// The kernel writes blanks, tabs, line breaks and backslashes as `\040` and so on.
fn unescape(field: &str) -> String {
    let bytes = field.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        let code = (bytes[i] == b'\\')
            .then(|| field.get(i + 1..i + 4))
            .flatten()
            .and_then(|octal| u8::from_str_radix(octal, 8).ok());
        match code {
            Some(b) => {
                out.push(b);
                i += 4;
            }
            None => {
                out.push(bytes[i]);
                i += 1;
            }
        }
    }
    String::from_utf8_lossy(&out).into_owned()
}

fn folders_in(dir: &Path) -> Vec<PathBuf> {
    fs::read_dir(dir)
        .map(|entries| entries.filter_map(|e| e.ok().map(|e| e.path())).collect())
        .unwrap_or_default()
}

/// Host paths (`/mnt/…`) below `data` that are `config`. `mountinfo` is the text of
/// `/proc/self/mountinfo`, empty where there is none.
pub fn find(config: &Path, data: &Path, mountinfo: &str) -> std::io::Result<Vec<PathBuf>> {
    let marker = format!(".fnf-own-{}", fnf_lib::preview::random_token(0));
    fs::write(config.join(&marker), b"")?;
    let mnt = data.join("mnt");
    // Disks and pools are not looked at (they may sleep): what lies on one of them is in the
    // user shares as well, and a lock there holds for the disks (`access`).
    let mut tops = vec![mnt.join("user")];
    for others in ["disks", "addons"] {
        tops.extend(folders_in(&mnt.join(others)));
    }
    let shares: Vec<PathBuf> = tops.iter().flat_map(|top| folders_in(top)).collect();
    // below a share, a disk or a pool the mount table names the folder from the top of that
    // file system: `/appdata/files-and-folders`, or less if the share is one of its own
    let tail = mount_root(mountinfo, config).unwrap_or_default();
    let tail: Vec<_> = tail.components().skip(1).collect();
    let mut candidates: Vec<PathBuf> = Vec::new();
    for skip in 0..tail.len() {
        let rest: PathBuf = tail[skip..].iter().collect();
        candidates.extend(tops.iter().chain(&shares).map(|dir| dir.join(&rest)));
    }
    // the usual place, whatever the mount table says
    candidates.extend(shares.iter().map(|s| s.join("files-and-folders")));
    candidates.extend(shares);
    candidates.sort();
    candidates.dedup();
    let found = candidates
        .into_iter()
        .filter(|c| fs::symlink_metadata(c.join(&marker)).is_ok())
        .filter_map(|c| c.strip_prefix(data).ok().map(|p| Path::new("/").join(p)))
        .collect();
    fs::remove_file(config.join(&marker))?;
    Ok(found)
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    const DOCKER: &str = "\
1020 960 0:210 / / rw,relatime master:460 - overlay overlay rw
1060 1020 0:36 /appdata/files-and-folders /config rw,noatime - fuse.shfs shfs rw
1061 1020 0:2 /mnt /data/mnt rw,relatime master:1 - rootfs rootfs rw
1062 1061 9:1 / /data/mnt/disk1 rw,noatime master:30 - xfs /dev/md1p1 rw
1063 1020 0:50 /my\\040share/x /with\\040blank rw - fuse.shfs shfs rw
";

    #[test]
    fn the_folder_behind_a_mount() {
        let root = |dir: &str| mount_root(DOCKER, Path::new(dir)).unwrap();
        assert_eq!(root("/config"), Path::new("/appdata/files-and-folders"));
        assert_eq!(
            root("/config/cache"),
            Path::new("/appdata/files-and-folders/cache")
        );
        assert_eq!(root("/data/mnt/disk1/a"), Path::new("/a"));
        assert_eq!(root("/with blank"), Path::new("/my share/x"));
        assert_eq!(mount_root("", Path::new("/config")), None);
        assert_eq!(mount_root("garbage \\9 x\n\n", Path::new("/config")), None);
    }

    #[test]
    fn found_by_every_name_and_nothing_else() {
        let tmp = tempfile::tempdir().unwrap();
        let data = fs::canonicalize(tmp.path()).unwrap();
        for dir in [
            "mnt/cache/appdata/tools/fnf",
            "mnt/user/Filme",
            "mnt/disk1/appdata/tools",
        ] {
            fs::create_dir_all(data.join(dir)).unwrap();
        }
        // an exclusive share, and `/config` as another name of the folder
        std::os::unix::fs::symlink(
            data.join("mnt/cache/appdata"),
            data.join("mnt/user/appdata"),
        )
        .unwrap();
        let config = data.join("config");
        std::os::unix::fs::symlink(data.join("mnt/cache/appdata/tools/fnf"), &config).unwrap();
        let info = format!(
            "1 1 0:36 /appdata/tools/fnf {} rw - xfs x rw",
            config.display()
        );
        assert_eq!(
            find(&config, &data, &info).unwrap(),
            [PathBuf::from("/mnt/user/appdata/tools/fnf")]
        );
        assert_eq!(
            fs::read_dir(&config).unwrap().count(),
            0,
            "the marker is gone"
        );
        // somewhere else: not in the shares, nothing to lock
        let other = tempfile::tempdir().unwrap();
        assert!(find(other.path(), &data, "").unwrap().is_empty());
        // the usual place is found without the mount table
        fs::create_dir_all(data.join("mnt/cache/appdata/files-and-folders")).unwrap();
        let usual = data.join("mnt/cache/appdata/files-and-folders");
        assert_eq!(
            find(&usual, &data, "").unwrap(),
            [PathBuf::from("/mnt/user/appdata/files-and-folders")]
        );
        // a drive of its own, and a share that is a file system of its own (a ZFS dataset)
        let ssd = data.join("mnt/disks/ssd/docker/fnf");
        fs::create_dir_all(&ssd).unwrap();
        let info = format!("1 1 0:9 /docker/fnf {} rw - xfs x rw", ssd.display());
        assert_eq!(
            find(&ssd, &data, &info).unwrap(),
            [PathBuf::from("/mnt/disks/ssd/docker/fnf")]
        );
        let info = format!("1 1 0:9 /tools/fnf {} rw - zfs x rw", config.display());
        assert_eq!(find(&config, &data, &info).unwrap().len(), 1);
    }
}
