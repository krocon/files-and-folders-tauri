# syntax=docker/dockerfile:1
#
# Files and Folders as a server for a NAS (design 089): the Angular frontend and the windowless
# Rust server in one image – no Tauri, no WebKit, no shell for the browser, one process.
#
#   docker build -t files-and-folders .
#   docker run -p 8090:8080 -e FNF_PASSWORD=… -v /mnt:/data/mnt:rw,slave \
#     -v /mnt/user/appdata/files-and-folders:/config files-and-folders
#
# Settings: docs/server.md. Unraid: docs/unraid.md.

# --- 1. the frontend ------------------------------------------------------------------------
FROM node:24-trixie-slim AS web
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
WORKDIR /src
# pnpm in the version of package.json ("packageManager")
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=fnf-pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile
COPY angular.json tsconfig.json tsconfig.app.json tsconfig.web.json ./
COPY public ./public
COPY src ./src
# browsers that take gzip get the `.gz` next to a file – the server compresses nothing at run time
RUN pnpm build:web \
 && find dist/web/browser -type f -size +1k \
      \( -name '*.js' -o -name '*.css' -o -name '*.html' -o -name '*.svg' -o -name '*.json' \
         -o -name '*.wasm' \) \
      -exec gzip -9 -k {} +

# --- 2. the server: fnf_lib without its `desktop` feature -------------------------------------
FROM rust:1-slim-trixie AS server
ARG TARGETARCH
# the UnRAR sources are C++
RUN apt-get update \
 && apt-get install -y --no-install-recommends g++ \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /src/src-tauri
COPY src-tauri/Cargo.toml src-tauri/Cargo.lock src-tauri/build.rs ./
COPY src-tauri/src ./src
COPY src-tauri/server ./server
# shared with the frontend (`include_str!` in settings.rs)
COPY src/app/core/settings/settings-schema.json /src/src/app/core/settings/settings-schema.json
ENV CARGO_PROFILE_RELEASE_STRIP=symbols
RUN --mount=type=cache,id=fnf-registry,target=/usr/local/cargo/registry,sharing=locked \
    --mount=type=cache,id=fnf-target-${TARGETARCH},target=/src/src-tauri/target,sharing=locked \
    cargo build --release --locked -p files-and-folders-server \
 && cp target/release/files-and-folders-server /files-and-folders-server

# --- 3. the image ---------------------------------------------------------------------------
FROM debian:trixie-slim
ARG VERSION=dev
LABEL org.opencontainers.image.title="Files and Folders" \
      org.opencontainers.image.description="Dual-pane file manager for the shares of a NAS, in the browser" \
      org.opencontainers.image.source="https://github.com/krocon/files-and-folders-tauri" \
      org.opencontainers.image.url="https://github.com/krocon/files-and-folders-tauri" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="${VERSION}"
COPY --from=server /files-and-folders-server /usr/local/bin/files-and-folders-server
COPY --from=web /src/dist/web/browser /app/web
COPY --chmod=755 docker/entrypoint.sh /usr/local/bin/entrypoint.sh
# the licences of everything inside (among them the unRAR licence)
COPY LICENSE THIRD-PARTY-NOTICES.txt /app/
# /data/mnt is the server's /mnt. The link lets the app speak of the folders by the names the
# server itself uses: /mnt/user/Movies, not /data/mnt/user/Movies.
RUN mkdir -p /config /data && rmdir /mnt && ln -s /data/mnt /mnt
ENV FNF_CONFIG_DIR=/config \
    FNF_DATA_DIR=/data \
    FNF_BIND=0.0.0.0 \
    FNF_PORT=8080 \
    FNF_WEB_DIR=/app/web \
    FNF_ROOT=yes \
    PUID=99 \
    PGID=100 \
    UMASK=000
EXPOSE 8080
# checked every 2 s until the server is up, then every 30 s
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --start-interval=2s --retries=3 \
  CMD ["/usr/local/bin/files-and-folders-server", "--healthcheck"]
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
