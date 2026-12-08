[English](../release.md) · [Deutsch](../de/release.md) · **Français** · [Español](../es/release.md) · [Polski](../pl/release.md) · [Русский](../ru/release.md)

# Publication et distribution

> Portails, dépôts de paquets, listes sélectionnées et prompt navigateur associé : [`distribution.md`](../distribution.md).

> État : Prompt 017 (conception : `prompts/done/017-release-distribution.design.md`). **Publications, tags, signature
> et mise en ligne uniquement avec l'accord explicite de Marc.** Licence : **MIT** (`LICENSE`, `license` dans
> `Cargo.toml`/`package.json`, `bundle.license` dans `tauri.conf.json`).

## Version – une source unique

| Fichier | Version |
|---|---|
| `package.json` | **Source** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` – Tauri la lit directement là (app, paquets, À propos) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copie, mise à jour par `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # écrit package.json, Cargo.toml, Cargo.lock (pas de commit, pas de tag)
pnpm version:check          # inclus dans `pnpm check` et la CI ; le test Rust `about::tests` vérifie la même chose
```

La version est visible dans la fenêtre **À propos** (action `OPEN_ABOUT_DLG`, menu Aide ou le menu natif « À propos
de… » sous macOS) avec le type de build, la plateforme et la version de Tauri ; « Copier » place le texte dans le
presse-papiers pour les rapports de bogue.

## Déroulement d'une publication (liste de contrôle)

1. `main` est au vert (CI réussie sur les trois OS).
2. `pnpm version:set X.Y.Z`, mettre à jour la version dans les textes (`README.md` : texte alternatif du badge de
   version, « Version X.Y.Z is available » en haut et sous « Installation » ; `site/index.html` : deux fois
   « Version X.Y.Z » – chercher avec `grep -n "Version [0-9]\|Release: v" README.md site/index.html`), `pnpm check`,
   commit `chore: release X.Y.Z`.
3. Notes de version : `pnpm release:notes` (Conventional Commits depuis le dernier tag, regroupés : Breaking, Features,
   Fixes, Performance, Docs ; `chore`/`test`/`ci` masqués).
4. Pousser le tag `vX.Y.Z` **ou** Actions → Release → Run workflow. Le workflow crée un **brouillon**.
5. Installer et lancer les paquets du brouillon sur une machine par famille d'OS (voir « Vérification »), coller les
   notes et publier le brouillon.

## Paquets par OS (`tauri.conf.json` → `bundle`)

| OS | Paquets | Réglages |
|---|---|---|
| macOS | `.app`, `.dmg` (universel : Apple Silicon + Intel) | `minimumSystemVersion` **12.0** (WKWebView ≥ Safari 17 pour Angular 22), `hardenedRuntime`, catégorie `Utility` (→ `public.app-category.utilities`), fenêtre DMG 660×400 |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (sans droits administrateur), langues anglais/allemand ; WebView2 via bootstrapper ; `upgradeCode` WiX fixe (les mises à jour remplacent l'ancienne version) ; SHA-256 + horodatage à la signature |
| Linux | `.deb`, `.rpm`, `.AppImage` | dépendances (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) ajoutées par Tauri ; section `utils` ; AppImage sans GStreamer (aucune lecture multimédia nécessaire) |

Compilé en conteneur (Linux x86_64, 2026-10-18) : voir conception 017 « Progression » (tailles, vérification).

## Signature et notarisation (préparées, non configurées)

Sans secrets, `release.yml` produit des paquets **non signés**. Conséquences pour les utilisateurs : README « Installation ».

### macOS – Developer ID + notarisation

Prérequis : Apple Developer Program (Team), certificat **Developer ID Application**.

Guide pas à pas (certificat, clé API, compilation locale, vérification avec `spctl`/`stapler`, prompt navigateur) :
**[macos-signing.md](../macos-signing.md)** (Prompt 031).

| Secret | Contenu |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` du certificat Developer ID, en base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | mot de passe du `.p12` |
| `APPLE_SIGNING_IDENTITY` | p. ex. `Developer ID Application: GUI Expert GmbH (TEAMID)` |
| `APPLE_ID` | identifiant Apple pour la notarisation |
| `APPLE_PASSWORD` | mot de passe spécifique à l'application pour cet identifiant Apple |
| `APPLE_TEAM_ID` | identifiant d'équipe (Team ID) |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | au lieu de l'identifiant Apple (recommandé) : clé API App Store Connect – ID émetteur, ID clé, contenu du `.p8` |

Tauri signe avec Hardened Runtime et soumet à la notarisation lorsque `APPLE_ID`/`APPLE_PASSWORD`/`APPLE_TEAM_ID` sont
définis (une clé API App Store Connect fonctionne également : `APPLE_API_KEY`, `APPLE_API_ISSUER`,
`APPLE_API_KEY_PATH`). L'application n'a pas besoin d'entitlements pour l'instant (pas de sandbox, pas de JIT en dehors
de celui de la WebView). **Remarque :** macOS demande l'accès dossier par dossier pour les emplacements protégés
(`~/Library/…`, autres volumes), indépendamment de la signature.

### Windows – Signature de code

Variante A (classique, préparée dans `release.yml`) : certificat OV/EV en `.pfx`.

| Secret | Contenu |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | mot de passe du `.pfx` |

Le workflow l'importe et définit `bundle.windows.certificateThumbprint` ; Tauri signe `.exe`, `.msi` et l'installeur
NSIS (SHA-256, horodatage `http://timestamp.digicert.com`). Depuis 2023, les nouvelles clés OV/EV résident le plus
souvent sur matériel/HSM – dans ce cas **Variante B** : Azure Trusted Signing ou équivalent via
`bundle.windows.signCommand` (commande sous forme de tableau d'arguments, p. ex. `trusted-signing-cli`) ; secrets alors
`AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID`. Décision encore ouverte (coûts, société).

### Linux

Aucune signature requise. En option : sommes de contrôle (`SHA256SUMS`) jointes à la version, signature GPG du fichier.

### Trousseau et signature (connexions serveur, 034)

Les mots de passe de serveur enregistrés vivent dans le trousseau du système (service
`io.github.krocon.filesandfolders`). Le Trousseau macOS lie l'autorisation à la **signature de code** : un build non
signé ou signé ad hoc redemande à chaque nouvelle compilation « … souhaite accéder au trousseau » (« Toujours
autoriser » ne vaut que jusqu'au build suivant). Avec une signature Developer ID, l'autorisation survit aux mises à
jour. Windows (Gestionnaire d'informations d'identification) et Linux (Secret Service) ne vérifient pas de signature.

## Vérifier les mises à jour (075) – implémenté, sans outil de mise à jour

L'application interroge `api.github.com/repos/krocon/files-and-folders-tauri/releases/latest` (manuellement via
« Vérifier les mises à jour… », automatiquement uniquement avec `general.checkForUpdates`) et renvoie vers la page de
publication. **Seules les versions publiées sont détectées** : les brouillons (étape 4 ci-dessus) et pré-versions ne
sont pas retournés par GitHub sur ce point – une nouvelle version n'atteint donc les utilisateurs qu'à la publication.
Le tag doit suivre SemVer (`vX.Y.Z`, comme `pnpm version:set`). Le téléchargement et l'installation restent manuels ;
un vrai mécanisme de mise à jour (ci-dessous) reste en suspens.

## Mise à jour automatique (`tauri-plugin-updater`) – évalué, **non activé**

| Point | Évaluation |
|---|---|
| Intérêt | Mises à jour sans retéléchargement manuel ; Windows/macOS/AppImage (pas deb/rpm – gérés par le gestionnaire de paquets) |
| Prérequis | paire de clés dédiée (`pnpm tauri signer generate`), clé publique dans `tauri.conf.json` (`plugins.updater.pubkey`), clé privée en secret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`) ; `bundle.createUpdaterArtifacts: true` ; point d'accès (`latest.json` des releases GitHub, généré par `tauri-action`) |
| Sécurité | Vérification de signature dans le plugin ; nouvelle capability `updater:default` – étroite, conforme à CLAUDE.md §4. **Perte de la clé = plus aucune mise à jour** pour les versions installées (conserver la clé en lieu sûr) |
| macOS | Pertinent uniquement avec une application signée et notarisée |
| Recommandation | Seulement après la licence, la signature et la première sortie publique ; d'ici là, GitHub Releases manuellement. Aucune clé générée. |

## Vérification (recette)

| OS | Ce qu'il faut vérifier | État 017 |
|---|---|---|
| Linux | installer `.deb` (`apt install ./…deb`), lancer, À propos affiche la version ; lancer l'AppImage | compilé en conteneur, voir conception 017 |
| macOS | ouvrir `.dmg`, glisser l'application dans Applications, lancer (non signée : clic droit → Ouvrir) | **ouvert** (pas de macOS en conteneur) |
| Windows | installer `-setup.exe` sans droits admin, lancer ; installer/désinstaller `.msi` | **ouvert** (pas de Windows en conteneur) |

## Licences des dépendances

Rapport : [`licenses.md`](../licenses.md) (`pnpm licenses:report > docs/licenses.md`). État 017 : toutes les
dépendances npm d'exécution sont permissives (MIT, Apache-2.0, 0BSD) ; Rust : presque tout en
MIT/Apache/BSD/ISC/Zlib/Unicode, plus **MPL-2.0** dans 5 crates (`cssparser`, `cssparser-macros`, `dtoa-short`,
`selectors` – via le traitement HTML de Tauri à la compilation ; `option-ext` – via `dirs`). MPL-2.0 est une licence
copyleft au niveau du fichier : pour une utilisation non modifiée, la mention accompagnée de la source suffit ; elle
est compatible avec toute licence propre (y compris propriétaire).
Avis de licences tierces : **`THIRD-PARTY-NOTICES.txt`** à la racine du dépôt, généré par `pnpm notices`
(`scripts/notices.mjs`, sans `cargo about`) : les textes de licence de tous les composants distribués – crates Rust des
dépendances normales de toutes les plateformes cibles (`cargo metadata`), paquets npm d'exécution, Font Awesome (OFL
1.1 + MIT, `scripts/notices/`) et le texte de licence UnRAR. Les textes identiques n'apparaissent qu'une fois avec tous
les composants listés ; les crates sans fichier de licence reçoivent le texte standard d'une licence proposée (MIT/BSD
avec les auteurs de `Cargo.toml`). Le fichier est inclus dans chaque paquet (`bundle.resources` dans
`tauri.conf.json`) ; `pnpm check` et le workflow de publication vérifient qu'il est à jour via `pnpm notices:check` –
exécuter `pnpm notices` après tout changement de dépendance.
