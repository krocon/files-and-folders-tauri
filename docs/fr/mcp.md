[English](../mcp.md) · [Deutsch](../de/mcp.md) · **Français** · [Español](../es/mcp.md) · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

# Interface MCP

Files and Folders intègre un **serveur MCP** ([Model Context Protocol](https://modelcontextprotocol.io)) : un agent IA
(Claude Desktop, Claude Code, autres clients MCP) travaille avec l'**application en cours d'exécution**. Il voit ce que
vous voyez (panneaux, onglets, curseur, fichiers marqués), s'appuie sur les moteurs de l'application (recherche, index
des noms, espace disque, doublons, comparaison de dossiers, sommes de contrôle) et **propose** des opérations sur
fichiers – rien ne s'exécute tant que vous ne confirmez pas dans la boîte de dialogue habituelle de l'application.

> Un client MCP ne peut rien faire qu'un utilisateur équipé d'une souris et d'un clavier ne puisse faire – et rien qui
> modifie des fichiers sans confirmation dans la fenêtre.

Conception, décisions et modèle de menaces : [`prompts/done/071-mcp-schnittstelle.design.md`](../../prompts/done/071-mcp-schnittstelle.design.md).
État : macOS et Linux. Windows : pas encore de transport (le paramètre indique « pas encore disponible sur cette
plateforme »).

## Activation

MCP est **désactivé** jusqu'à ce que vous l'activiez : **Paramètres → MCP (agents IA)**.

| Paramètre | Par défaut | Signification |
| --- | --- | --- |
| `mcp.enabled` – Autoriser les agents IA à travailler avec cette application | désactivé | Désactivé : rien n'écoute, le socket n'existe pas. Activé : les clients locaux peuvent se connecter. |
| `mcp.allowContent` – Autoriser le contenu des fichiers | désactivé | `read_text` et la recherche dans le contenu. Désactivé : uniquement noms, tailles, dates. Même activé : jamais de fichiers contenant des identifiants, ni rien de la partie privée du dossier personnel (voir Modèle de sécurité 7). |
| `mcp.roots` – Dossiers visibles par les agents | vide = dossier personnel | Un dossier par ligne. Tout ce qui est en dehors est refusé (`out_of_scope`), y compris via un lien symbolique. Un dossier de la partie privée du dossier personnel inscrit ici (`~/.config/monprojet`) devient aussi lisible en contenu. |
| `mcp.clients` – Clients toujours autorisés | vide | Noms pour lesquels vous avez choisi « Toujours autoriser ». Supprimer une ligne = révoquer. |

L'application doit être en cours d'exécution. Le pont ne la lance jamais.

## Configurer un client

Le client lance le **pont** : le même exécutable que l'application avec l'argument `--mcp`. Il n'ouvre aucune fenêtre,
parle MCP via stdin/stdout et relaie les appels à l'application en cours d'exécution via un socket local.

Chemin de l'exécutable :

- macOS : `/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri`
- Linux (deb/rpm) : `/usr/bin/files-and-folders-tauri`, AppImage : le chemin du fichier AppImage

**Claude Code**

```bash
claude mcp add files-and-folders -- "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "files-and-folders": {
      "command": "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri",
      "args": ["--mcp"]
    }
  }
}
```

Lors du premier appel d'outil, l'application demande dans la fenêtre : **Refuser / Toujours autoriser / Autoriser une
fois**. Autoriser ne se fait qu'au clic (les boutons restent verrouillés un instant), Échap refuse. Après chaque refus,
le délai avant la demande suivante augmente (30 s, 1 min, 2 min, 4 min – quel que soit le nom du client) ; après cinq
refus, plus aucune demande n'apparaît tant que vous ne désactivez puis réactivez MCP. Une connexion jamais autorisée
est coupée au bout de cinq minutes. Tant qu'un client est connecté, il apparaît dans la barre de boutons (`⇄ MCP :
Claude Code`) ; un clic (ou l'action « MCP : Connexions et journal… ») affiche les connexions avec « Déconnecter » et
le journal des appels.

Si l'application ne tourne pas ou si MCP est désactivé, le pont répond à chaque appel par l'erreur `mcp_disabled`
(« Files and Folders is not running or MCP is switched off … »). Dès que l'application démarre ou que MCP est activé,
la reconnexion se fait d'elle-même au prochain appel – inutile de redémarrer le client.

## Outils

Trois niveaux. **Le niveau 3 n'existe pas.**

### Niveau 0 – lecture

| Outil | Rôle |
| --- | --- |
| `get_workspace` | les deux panneaux : panneau actif, onglets (type, titre, dossier) |
| `get_selection` | dossier, entrée sous le curseur et entrées marquées d'un panneau (`side` : `active`/`other`/`left`/`right`) |
| `list_directory` | entrées d'un dossier (`showHidden`, `offset`, `limit`) ; archives uniquement si ouvertes dans un onglet ; serveurs uniquement si déjà connectés |
| `get_properties` | propriétés (type, taille, dates, droits, cible de lien, format détecté) – aucun contenu |
| `search` | recherche récursive (nom en glob/regex/texte, taille, date, contenu en option) ; `showAsTab` ouvre en plus un onglet de résultats |
| `find_files` | index des noms de la palette de commandes |
| `disk_usage` | taille d'un dossier, plus gros sous-dossiers et fichiers |
| `find_duplicates` | groupes de fichiers identiques (`content`) ou d'images similaires (`similarImages`), octets gaspillés |
| `compare_folders` | comparer deux arborescences (`date`/`size`/`content`) |
| `checksum` | calculer MD5/SHA-1/SHA-256/SHA-512 – n'écrit rien |
| `read_text` | début d'un fichier texte – uniquement avec `mcp.allowContent` |
| `list_jobs`, `get_job` | tâches de ce client : état, progression et, pour les tâches de lecture, résultat |

Les outils longs tournent comme des tâches ordinaires (visibles dans « Tâches »). Un outil attend jusqu'à 30 s ; au-delà
il répond `status: "running"` avec un `jobId`, et `get_job` renvoie le résultat. Si le client annule l'appel, la tâche
s'arrête.

### Niveau 1 – piloter la vue (visible, ne modifie aucun fichier)

`navigate`, `open_tab` (`activate` désactivé par défaut), `set_cursor`, `mark` (`replace`/`add`/`remove`, uniquement
des entrées du dossier affiché), `quick_view` (entrée dans le dossier du panneau actif), `show_results` (onglet de
résultats contenant exactement ces chemins, dans l'autre panneau sans `side`), `cancel_job` (uniquement les tâches de
cette connexion).

La navigation n'ouvre jamais un fichier : `navigate` et `open_tab` n'acceptent que des dossiers (`not_a_directory` pour
un chemin de fichier, la requête n'atteint pas la fenêtre). Le fait qu'un chemin de fichier **saisi** dans la barre
d'adresse ouvre le fichier (conception 079) dépend de la touche Entrée de l'utilisateur dans ce champ – « Ouvrir »
relèverait du niveau 3 et n'existe pas.

Ces outils ne modifient aucun fichier – mais ils changent la cible de votre prochaine frappe. Par conséquent :

- MCP ne prend jamais le focus clavier (pas de changement de panneau via `show_results`/`open_tab`).
- Après chaque modification de vue par un client, les actions modifiant des fichiers (F5, F6, F8…), les outils, Entrée
  sur un fichier et Entrée dans la ligne de commandes ne font **rien pendant 1,5 s**.
- Tant que la sélection reste celle du client (jusqu'à ce que vous la modifiiez) ou le curseur/dossier (jusqu'à ce que
  vous déplaciez le curseur ou cliquiez dans le panneau), la barre de boutons affiche « MCP : ‹Client› a modifié la
  vue », et Copier, Déplacer et Supprimer demandent confirmation **comme pour une proposition** : bandeau, liste
  complète, pas de touche Entrée – même si « Corbeille sans confirmation » est activé.

### Niveau 2 – proposer (vous confirmez)

`propose_copy`, `propose_move`, `propose_delete`, `propose_rename` (paires ancien → nouveau dans la boîte de renommage
multiple, mode « Liste »), `propose_mkdir`.

Chacun de ces outils ouvre la **boîte de dialogue normale**, préremplie, avec l'avis « Proposition de « … » ». La
boîte :

- affiche **toutes** les entrées (avec défilement) et leurs chemins, pas seulement un nombre,
- place le focus initial sur « Annuler »,
- ne confirme **jamais** avec Entrée – uniquement au clic ou par Ctrl/⌘+Entrée,
- reste verrouillée tant qu'**aucune touche** n'a été pressée depuis 0,8 s (une touche que vous alliez de toute façon
  presser réinitialise le délai au lieu de confirmer),
- n'a pas de raccourci pour « Supprimer définitivement » (clic uniquement),
- envoie à la corbeille (même si « supprimer définitivement » est le réglage par défaut).

L'outil répond une fois la boîte fermée : `{ "outcome": "confirmed", "jobId": "…" }` ou `{ "outcome": "cancelled" }`.
L'opération elle-même est une tâche normale avec progression, questions de conflit (auxquelles vous répondez),
annulation et – pour le renommage – annulation arrière (undo).

### Niveau 3 – n'existe pas

Aucun outil pour : shell, outils externes, menu Démarrer, actions de double-clic, ouvrir/exécuter un fichier, terminal,
attributs/permissions, mots de passe d'archives, connexion aux serveurs, profils/trousseau,
paramètres/raccourcis/couleurs/boutons, import d'ancienne configuration, quitter l'application, répondre aux conflits.
Un appel portant un tel nom échoue avec `Unknown tool` (test `mcp::tools::tests::tier_3_does_not_exist`).

Encore ouverts (non enregistrés) : `propose_pack`, `propose_extract`, `propose_dedupe`.

## Codes d'erreur

Une erreur d'outil revient avec `isError: true` et `{ "error": { "code", "message" } }`.

| Code | Signification |
| --- | --- |
| `mcp_disabled` | l'application ne tourne pas ou MCP est désactivé |
| `not_paired` | vous avez refusé le client (ou n'avez pas répondu) |
| `busy` | une boîte de dialogue est ouverte dans l'application, ou une autre proposition attend |
| `timeout` | la proposition est restée sans réponse pendant 10 minutes |
| `cancelled` | le client a annulé l'appel |
| `out_of_scope` | chemin hors de `mcp.roots`, dans le dossier de l'application, ou archive non ouverte dans un onglet |
| `content_not_allowed` | `mcp.allowContent` est désactivé, pas un fichier texte, fichier d'identifiants ou dans la partie privée du dossier personnel |
| `not_connected` | chemin serveur sans connexion active – l'application ne se connecte jamais pour un agent |
| `limit_exceeded`, `rate_limited` | limite atteinte (voir ci-dessous) |
| `invalid_arguments`, `not_available`, `not_found` | arguments non conformes au schéma / fenêtre non prête / aucune tâche de ce client |
| `invalid_path`, `not_found`, `permission_denied`, `not_a_directory`, `invalid_name`, `invalid_pattern` … | identiques aux commandes de l'application (codes `FsError`). `invalid_name` aussi pour les noms proposés contenant des caractères de contrôle ou invisibles (bidi, largeur nulle, sélecteurs de variation) |

Les messages du système d'exploitation ne sont jamais transmis (ils peuvent révéler des chemins), seul le code l'est.

## Limites

| | |
| --- | --- |
| Message | 1 Mio par ligne |
| Connexions | 4 |
| Appels par connexion | 4 simultanés, 20 par seconde (rafale 40) |
| Tâches en cours par connexion | 2 |
| Lecture des réponses | Le client doit lire : si l'application ne peut pas écrire pendant 10 s, elle ferme la connexion |
| Listes | 200 par défaut, 2000 entrées maximum – `truncated` indique qu'il y en a davantage |
| Chemins par appel | 100–2000 selon l'outil, une proposition au maximum 5000 entrées |
| `read_text` | 64 Kio par défaut, 256 Kio maximum |
| Propositions ouvertes | une seule |

## Modèle de sécurité

1. **Désactivé par défaut.** Sans `mcp.enabled`, aucun socket n'existe ; la désactivation coupe immédiatement toutes
   les connexions.
2. **Local uniquement, vous uniquement.** Socket de domaine Unix
   `…/io.github.krocon.filesandfolders/mcp/fnf.sock` dans le dossier de données de l'application : dossier `0700`,
   socket `0600`, et l'identifiant utilisateur pair est vérifié à chaque connexion. Aucun port réseau – une page web
   dans le navigateur ou une autre machine ne peut l'atteindre.
3. **Appairage visible.** Demande au premier appel, indicateur tant qu'un client est connecté, journal, « Déconnecter ».
   Le nom d'un client n'est pas vérifiable (il le déclare lui-même) – la demande le précise.
4. **Rien de destructif sans la fenêtre.** Rust ne lance pour un client que des tâches de lecture (`search`,
   `duplicates`, `compare`, `diskUsage`, `checksum` en mode « afficher seulement »). Tout le reste est lancé par la
   fenêtre après votre confirmation – via les mêmes stores et les mêmes contrôles (`JobManager::start`) qu'au clavier.
5. **Les entrées sont des données.** Les noms et contenus de fichiers peuvent renfermer des instructions destinées à
   l'agent (injection de prompt). L'application ne mise pas sur le fait que l'agent les ignore : la protection repose
   sur les niveaux, la validation en Rust et votre confirmation. Les descriptions d'outils marquent noms et contenus
   comme données ; les résultats sont en JSON ; dans l'interface, les noms ne sont jamais injectés en HTML.
6. **Mêmes contrôles que l'interface.** Chaque chemin : absolu, sans `..`, sans NUL, résolu physiquement (liens
   symboliques suivis) dans une racine autorisée.
7. **Les secrets restent protégés.** Les dossiers de l'application (paramètres, `connections.json`, caches) ne sont
   jamais visibles – pas même dans les résultats de recherche, lignes de comparaison ou l'espace disque. Tout ce qui
   examine des **contenus** (`read_text`, `checksum`, recherche de contenu, doublons, comparaison par contenu) applique
   une règle de chemin :
   - toujours bloqué : `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gcloud`, `~/.config/gh`,
     `~/.password-store`, `~/Library/Keychains`, `~/Library/Cookies`, et partout `.env*`, `.netrc`, `.npmrc`,
     `.pypirc`, `.git-credentials` ;
   - bloqué par défaut : toutes les entrées cachées directement dans le dossier personnel (`~/.zsh_history`,
     `~/.claude.json`, `~/.config/…`) et `~/Library` – sauf si vous y inscrivez explicitement un dossier dans
     `mcp.roots`.

   Les noms, tailles et dates de ces fichiers restent visibles (comme dans la liste), pas leur contenu. Aucun outil pour
   les mots de passe, profils ou connexions. Un import de paramètres ne modifie jamais les valeurs `mcp.*`.
8. **Borné.** Voir « Limites ».
9. **Journal sans chemins.** Outil, heure, client, nombre, résultat – uniquement en mémoire, effacé à la désactivation
   ou à la fermeture.
10. **Threads dédiés.** Le serveur ne bloque jamais la fenêtre.

**Ce que MCP n'empêche pas :** Un programme exécuté sous votre compte utilisateur peut se faire passer pour un client
autorisé. Il pourrait toutefois déjà lire et modifier vos fichiers sans MCP – via MCP il gagne seulement la vue sur la
sélection et le curseur, et nécessite toujours votre clic pour chaque modification.

## Pour les développeurs

- Rust : `src-tauri/src/mcp/` (std pur, sans Tauri ; vue d'ensemble dans `mod.rs`), commandes `commands/mcp.rs`.
- Frontend : `src/app/core/mcp/` (API, DTO, `ProposalService`), `src/app/features/mcp/` (`McpStore`, dialogues).
- Tout nouvel outil exige une décision sur son niveau ; le test `the_list_is_exactly_this` verrouille la liste.
- Bout en bout dans le processus : `cargo test --lib mcp::` (vrai socket dans un dossier temporaire, client de test,
  fausse fenêtre).
- `FNF_MCP_SOCKET=<chemin>` déplace le socket : toujours pour le pont, uniquement en build debug pour l'application.
- Tester le pont sans l'application : `node scripts/mcp-bridge-check.mjs [chemin-du-binaire]`.
