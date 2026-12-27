// The desktop app only (design 089 E1): the server crate builds this library without Tauri.
fn main() {
    #[cfg(feature = "desktop")]
    tauri_build::build();
}
