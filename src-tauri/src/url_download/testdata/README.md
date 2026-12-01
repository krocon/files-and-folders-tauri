# Test data of the download protocol (design 078)

`synthetic-*.txt` are **synthetic**: written by hand from the templates in `../args.rs`
(`--progress-template`, `--print`) and from yt-dlp's source (2026.11.23), with the marker
replaced by `M`. They were not recorded from a run – the session that built the feature
did not run yt-dlp against any URL.

To record real lines (Marc's acceptance – it uses the network):

```bash
cd src-tauri
FNF_RECORD_URL='https://…' cargo test record_protocol_lines -- --ignored --nocapture
FNF_RECORD_URL='https://…' FNF_RECORD_AUDIO=1 cargo test record_protocol_lines -- --ignored --nocapture
```

writes `recorded-video.txt` / `recorded-audio.txt` here (`FNF_RECORD_NAME=playlist` for another
name): exactly the arguments of a job, marker replaced by `M`, stderr lines prefixed `E `, the
target folder by `/ziel`. Compare them with the synthetic files and add them to the parser tests in
`../progress.rs` where they differ.

`recorded-local-video.txt` / `recorded-local-audio.txt` are such recordings (yt-dlp 2026.11.23),
made without the network: a clip generated with ffmpeg (`testsrc` + `sine`, 20 s), served by
`python3 -m http.server 8765 --bind 127.0.0.1` and loaded with
`FNF_RECORD_URL='http://127.0.0.1:8765/Probe%20Film.mp4' FNF_RECORD_NAME=local-video`. They show
the lines the lists need for the file that is arriving: `name` (the planned file, relative to
the target) and the file of the stream at the end of every `dl` line; with "audio only (mp3)"
the planned name still ends in `.mp4`, the result in `.mp3`.

The whole job with the real yt-dlp (what the lists are told about the arriving file):
`FNF_RECORD_URL='…' [FNF_RECORD_AUDIO=1] cargo test real_yt_dlp_reports_the_arriving_file -- --ignored --nocapture`.

Without network, the option names and value types can be checked against the installed yt-dlp:
`cargo test real_yt_dlp_accepts_the_arguments -- --ignored --nocapture`, and what the dialog would
find on this machine: `cargo test probe_this_machine -- --ignored --nocapture`.
