[English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · **Español** · [Polski](../pl/release.md) · [Русский](../ru/release.md)

# Lanzamiento y distribución

> Portales, repositorios de paquetes, listas seleccionadas y un prompt de navegador para ello: [`distribution.md`](../distribution.md).

> Estado: Prompt 017 (diseño: `prompts/done/017-release-distribution.design.md`). **Lanzamientos, etiquetas, firma y
> publicación únicamente con la aprobación expresa de Marc.** Licencia: **MIT** (`LICENSE`, `license` en
> `Cargo.toml`/`package.json`, `bundle.license` en `tauri.conf.json`).

## Versión – una única fuente

| Archivo | Versión |
|---|---|
| `package.json` | **Fuente** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` – Tauri la lee desde ahí (app, paquetes, Acerca de) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copia, actualizada por `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # escribe package.json, Cargo.toml, Cargo.lock (sin commit, sin tag)
pnpm version:check          # parte de `pnpm check` y de la CI; la prueba de Rust `about::tests` comprueba lo mismo
```

La versión es visible en el diálogo **Acerca de** (acción `OPEN_ABOUT_DLG`, menú Ayuda o el nativo «Acerca de…» en
macOS), incluidos el tipo de compilación, la plataforma y la versión de Tauri; «Copiar» guarda el texto en el
portapapeles para informes de errores.

## Proceso de lanzamiento (lista de comprobación)

1. `main` está en verde (CI en los tres SO).
2. `pnpm version:set X.Y.Z`, actualizar las referencias de versión en los textos (`README.md`: texto alternativo de la
   insignia de lanzamiento, «Version X.Y.Z is available» arriba y en «Installation»; `site/index.html`: dos veces
   «Version X.Y.Z» – buscar con `grep -n "Version [0-9]\|Release: v" README.md site/index.html`), `pnpm check`, commit
   `chore: release X.Y.Z`.
3. Notas de la versión: `pnpm release:notes` (Conventional Commits desde la última etiqueta, agrupados: Breaking,
   Features, Fixes, Performance, Docs; `chore`/`test`/`ci` ocultos).
4. Subir la etiqueta `vX.Y.Z` **o** Actions → Release → Run workflow. El flujo de trabajo crea un **borrador**.
5. Instalar y arrancar los paquetes del borrador en un equipo por familia de SO (véase «Verificación»), pegar las notas
   y publicar el borrador.

## Paquetes por SO (`tauri.conf.json` → `bundle`)

| SO | Paquetes | Ajustes |
|---|---|---|
| macOS | `.app`, `.dmg` (universal: Apple Silicon + Intel) | `minimumSystemVersion` **12.0** (WKWebView ≥ Safari 17 para Angular 22), `hardenedRuntime`, categoría `Utility` (→ `public.app-category.utilities`), ventana DMG 660×400 |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (sin permisos de administrador), idiomas inglés/alemán; WebView2 mediante bootstrapper; `upgradeCode` fijo de WiX (las actualizaciones sustituyen la versión anterior); SHA-256 + sello de tiempo al firmar |
| Linux | `.deb`, `.rpm`, `.AppImage` | dependencias (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) añadidas por Tauri; sección `utils`; AppImage sin GStreamer (no hace falta reproducción multimedia) |

Compilado en contenedor (Linux x86_64, 2026-10-18): véase diseño 017 «Progreso» (tamaños, verificación).

## Firma y notarización (preparadas, no configuradas)

Sin secretos, `release.yml` genera paquetes **sin firmar**. Efectos para el usuario: README «Instalación».

### macOS – Developer ID + notarización

Requisito: Apple Developer Program (Team), certificado **Developer ID Application**.

Guía paso a paso (certificado, clave API, compilación local, comprobación con `spctl`/`stapler`, prompt de navegador):
**[macos-signing.md](../macos-signing.md)** (Prompt 031).

| Secreto | Contenido |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` del certificado Developer ID, en base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | contraseña del `.p12` |
| `APPLE_SIGNING_IDENTITY` | p. ej. `Developer ID Application: GUI Expert GmbH (TEAMID)` |
| `APPLE_ID` | Apple ID para la notarización |
| `APPLE_PASSWORD` | contraseña específica de aplicación de ese Apple ID |
| `APPLE_TEAM_ID` | Team ID |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | en lugar de Apple ID (recomendado): clave API de App Store Connect – ID de emisor, ID de clave, contenido del `.p8` |

Tauri firma con Hardened Runtime y envía a notarización cuando están definidos
`APPLE_ID`/`APPLE_PASSWORD`/`APPLE_TEAM_ID` (en vez de Apple ID también sirve una clave API de App Store Connect:
`APPLE_API_KEY`, `APPLE_API_ISSUER`, `APPLE_API_KEY_PATH`). La aplicación no necesita entitlements por ahora (sin
sandbox, sin JIT salvo el de la WebView). **Nota:** macOS solicita acceso por carpeta a ubicaciones protegidas
(`~/Library/…`, otros volúmenes); esto es independiente de la firma.

### Windows – Firma de código

Variante A (clásica, preparada en `release.yml`): certificado OV/EV como `.pfx`.

| Secreto | Contenido |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | contraseña del `.pfx` |

El flujo de trabajo lo importa y define `bundle.windows.certificateThumbprint`; Tauri firma `.exe`, `.msi` y el
instalador NSIS (SHA-256, sello de tiempo `http://timestamp.digicert.com`). Desde 2023 las nuevas claves OV/EV suelen
residir en hardware/HSM – en ese caso **Variante B**: Azure Trusted Signing o similar mediante
`bundle.windows.signCommand` (comando como array de argumentos, p. ej. `trusted-signing-cli`); secretos entonces
`AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID`. Decisión abierta (costes, empresa).

### Linux

No requiere firma. Opcional: sumas de verificación (`SHA256SUMS`) en el lanzamiento, firma GPG del archivo.

### Llavero y firma (conexiones a servidores, 034)

Las contraseñas de servidor guardadas residen en el llavero del sistema (servicio
`io.github.krocon.filesandfolders`). El Llavero de macOS vincula el acceso a la **firma de código**: una compilación
sin firmar o firmada ad hoc pregunta tras cada nueva compilación «… desea acceder al llavero» («Permitir siempre» solo
dura hasta la siguiente compilación). Con firma Developer ID el permiso se mantiene entre actualizaciones. Windows
(Administrador de credenciales) y Linux (Secret Service) no verifican firma.

## Buscar actualizaciones (075) – implementado, sin actualizador

La aplicación consulta `api.github.com/repos/krocon/files-and-folders-tauri/releases/latest` (manualmente desde
«Buscar actualizaciones…», automáticamente solo con `general.checkForUpdates`) y enlaza a la página de lanzamiento.
**Solo se detectan lanzamientos publicados**: GitHub no devuelve allí borradores (paso 4) ni pre-lanzamientos, así
que una nueva versión solo llega a los usuarios al pulsar «Publicar». La etiqueta debe ser SemVer (`vX.Y.Z`, como
`pnpm version:set`). Descargar e instalar queda en manos del usuario; el actualizador completo (abajo) sigue abierto.

## Actualizador (`tauri-plugin-updater`) – evaluado, **no activado**

| Punto | Valoración |
|---|---|
| Beneficio | Actualizaciones sin descarga manual; Windows/macOS/AppImage (no deb/rpm – ahí manda el gestor de paquetes) |
| Requisitos | par de claves propio (`pnpm tauri signer generate`), clave pública en `tauri.conf.json` (`plugins.updater.pubkey`), clave privada como secreto `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; punto final (`latest.json` de los lanzamientos de GitHub, generado por `tauri-action`) |
| Seguridad | Verificación de firma dentro del plugin; nueva capability `updater:default` – acotada, encaja con CLAUDE.md §4. **Perder la clave = sin más actualizaciones** para versiones instaladas (custodiar bien la clave) |
| macOS | Solo tiene sentido con una aplicación firmada y notarizada |
| Recomendación | Solo tras licencia, firma y primer lanzamiento público; hasta entonces, GitHub Releases de forma manual. Sin claves generadas. |

## Verificación (aceptación)

| SO | Qué comprobar | Estado 017 |
|---|---|---|
| Linux | instalar `.deb` (`apt install ./…deb`), iniciar, Acerca de muestra la versión; iniciar AppImage | compilado en contenedor, véase diseño 017 |
| macOS | abrir `.dmg`, arrastrar la app a Aplicaciones, iniciar (sin firmar: clic derecho → Abrir) | **abierto** (sin macOS en contenedor) |
| Windows | instalar `-setup.exe` sin admin, iniciar; instalar/desinstalar `.msi` | **abierto** (sin Windows en contenedor) |

## Licencias de las dependencias

Informe: [`licenses.md`](../licenses.md) (`pnpm licenses:report > docs/licenses.md`). Estado 017: todas las
dependencias npm en tiempo de ejecución son permisivas (MIT, Apache-2.0, 0BSD); Rust: casi todo
MIT/Apache/BSD/ISC/Zlib/Unicode, más **MPL-2.0** en 5 crates (`cssparser`, `cssparser-macros`, `dtoa-short`,
`selectors` – mediante el procesamiento HTML de Tauri en compilación; `option-ext` – mediante `dirs`). MPL-2.0 es una
licencia copyleft a nivel de archivo: para uso sin modificaciones bastan el aviso y la referencia al origen; es
compatible con cualquier licencia propia (incluso propietaria).
Avisos de terceros: **`THIRD-PARTY-NOTICES.txt`** en la raíz del repositorio, generado con `pnpm notices`
(`scripts/notices.mjs`, sin `cargo about`): los textos de licencia de todos los componentes distribuidos – crates de
Rust en dependencias normales de todas las plataformas destino (`cargo metadata`), paquetes npm de ejecución, Font
Awesome (OFL 1.1 + MIT, `scripts/notices/`) y el texto de licencia de UnRAR. Los textos idénticos aparecen una vez con
todos sus componentes; los crates sin archivo de licencia reciben el texto estándar de una licencia ofrecida (MIT/BSD
con los autores de `Cargo.toml`). El archivo se empaqueta en cada instalador (`bundle.resources` en `tauri.conf.json`);
`pnpm check` y el flujo de lanzamiento comprueban con `pnpm notices:check` que está actualizado – ejecutar
`pnpm notices` tras cambios en dependencias.
