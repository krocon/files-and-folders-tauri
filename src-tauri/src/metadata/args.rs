//! Every argument ExifTool is given (design 083 E-c). Constants only: no tag name and no
//! text of a user reaches the command line; the one thing put in is the path of the
//! argument file.

/// First on every command line: no configuration file (it is Perl code ExifTool runs).
/// Only honoured in this place.
pub const CONFIG: [&str; 2] = ["-config", ""];

/// Reading: everything, as JSON with groups, print and raw values.
pub const READ: &[&str] = &[
    "-charset",
    "filename=utf8",
    "-json",
    "-l",
    "-G0:1",
    "-api",
    "QuickTimeUTC=1",
    "-api",
    "LargeFileSupport=1",
    "-q",
    "-q",
];

/// Followed by the path of the file that lists the files, one per line.
pub const ARGFILE: &str = "-@";

pub const VERSION: &str = "-ver";
