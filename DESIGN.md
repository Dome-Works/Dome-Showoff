# DESIGN.md: dome-works.nl

Vue marketing site for **DOME** (github.com/Dome-Works/DOME, v0.8.0 preview, GPL-3.0), a self-hosted Docker manager. Audience: engineers, Docker and homelab users. Token and component contract: `DESIGN_SYSTEM.md`.

## Concept: "ops console"
The page reads like a DOME session. Same dark tokens, same fonts, same logo as the v0.8.0 app, so real screenshots blend into the page. Dot-grid canvas background (as in the Topology view), mono eyebrows like `// 01 · topology`, a header styled like the app header with a `Ctrl K` hint chip, screenshots in a plain app-window frame, terminal cards for the "before" state.

## Design direction
| # | Decision | Why |
|---|---|---|
| 1 | **Palette = the app's tokens** (`design-system/dome/MASTER.md` in the DOME repo). Dark only, "code dark + run green". | Screenshots blend in. No new brand colours. |
| 2 | **Type = the app's fonts.** JetBrains Mono for headings, eyebrows, commands and code; IBM Plex Sans for body. Bundled via `@fontsource-variable`, no CDN. | Technical signal; GDPR-clean. |
| 3 | **Flat surfaces.** Borders define surfaces; minimal glow (one subtle primary glow behind the hero shot). | Matches the app; no SaaS gloss. |
| 4 | **Motion is small and optional.** `motion` (vanilla API) for scroll reveals, tab cross-fades and the mobile nav; CSS only for the blinking cursor and SVG edge flow. 150 to 300ms ease-out. All off under reduced motion. | Feels alive, never in the way. |
| 5 | **Show, don't claim.** Before: three terminal cards with `docker ps` per host. After: the Overview screenshot. | Engineers trust a contrast more than adjectives. |
| 6 | **Real UI only.** Every product image is a real DOME v0.8.0 capture with fictional homelab data. No mockups, no overlays that fake UI. | Honesty. |
| 7 | **Layout:** single column, max ~1200px, one idea per section. Checked at 375 / 768 / 1024 / 1440. Mobile: header collapses, terminal cards and tabs stack. | Scannable. |
| 8 | **Accessible by default:** visible focus ring, `role=tablist` with arrow keys, text contrast ≥ 4.5:1, images with `width`/`height` and alt text. | Keyboard and screen-reader users are engineers too. |

## Page structure (one component per section, `src/components/sections/`)
**Home page (`/`)**

| # | Component | Anchor | Content |
|---|---|---|---|
| 1 | `SiteHeader.vue` | n/a | Logo (inline SVG) + "DOME"; brand link to `/#`; home section links (`/#tour` etc.) Tour · Features · Architecture, then Install (`/install/`); `v{VERSION} preview` chip; `Ctrl K` hint chip; GitHub button. Collapses on mobile. |
| 2 | `Hero.vue` | n/a | H1 "Your entire Docker infrastructure, under one roof."; sub = the About line; CTAs "Get started" (`/install/`) and "View on GitHub". Large Overview or Topology shot in `AppFrame` with a subtle primary glow. |
| 3 | `Problem.vue` | `#problem` | H2 "Stop SSH-ing into every host." Three `TerminalCard`s (`ssh nas`, `ssh local`, `ssh edge-pi`, `docker ps` output using the fictional container names from the shots) next to the Overview shot and its caption, then a link "Manage Docker on multiple hosts" to `/multi-host/`. |
| 4 | `Tour.vue` | `#tour` | Tabs, one real shot each: Topology · Containers · Stacks (Compose editor) · Command palette (Ctrl+K) · Hosts. `role=tablist`, arrow keys. The Stacks tab shows a link "Edit and deploy Compose stacks in the browser" to `/compose/` under its text. |
| 5 | `Features.vue` | `#features` | Spec grid of the 12 features below, inline SVG icons (Lucide paths, no library). |
| 6 | `Architecture.vue` | `#architecture` | Inline SVG of the README diagram (Browser → Client → Server API → SQLite; Server → "HTTPS + key" → Socket A/B → Docker Engine A/B), edges animate unless reduced motion. The 4 architecture bullets. Tech stack as mono tags. |
| 7 | `GetStarted.vue` | `#install` | Short on purpose: both warnings (below), the `docker-compose.yml` link, `docker compose up -d` and an "Open the install guide" button to `/install/`. |
| 8 | `SiteFooter.vue` | n/a | GPL-3.0; a "Guides" nav: Install guide `/install/` · Multiple hosts `/multi-host/` · Compose stacks `/compose/`; a "Project links" nav: Releases · Changelog · Discussions · Issues · Security; "Made by MathijsNabbe". |

**Install guide (`/install/`, `src/pages/InstallGuide.vue`)**

| # | Part | Anchor | Content |
|---|---|---|---|
| 1 | `PageIntro` | n/a | Eyebrow `// install guide`, H1 "Install DOME with Docker Compose", lead with prerequisite and platforms. |
| 2 | `Install.vue` | `#install` | Eyebrow `// setup`, H2 "Start DOME and add your first host." Both warnings (below), then tabs "Published images" and "From source", commands verbatim (below). `CodeBlock` with copy button (`$` not copied). "More hosts" links to `/multi-host/#add-host`; "Full guide on GitHub" → `{REPO_URL}#getting-started`. |
| 3 | `AppFrame` | n/a | `hosts.jpg` with a one-line caption. |
| 4 | `PageSection` | `#pin-version` | Image tags; replace `latest` in all three images. |
| 5 | `PageSection` | `#configuration` | Environment variables table; `DOME_COMPOSE_ROOT` note. |
| 6 | `PageSection` | `#backups` | What is stored where, full backup, `down -v` warning. |
| 7 | `PageSection` | `#reset-password` | The 5 steps and the warning. |
| 8 | `PageSection` | `#https` | TLS reverse proxy, `X-Forwarded-Proto`, no internet exposure. |

**Multi-host (`/multi-host/`, `src/pages/MultiHost.vue`)**

| # | Part | Anchor | Content |
|---|---|---|---|
| 1 | `PageIntro` | n/a | Eyebrow `// multi-host`, H1 "Manage Docker on multiple hosts", lead, one sentence for people looking for an alternative, "Install DOME" primary button to `/install/`. |
| 2 | `AppFrame` | n/a | `overview.jpg` with a one-line caption. |
| 3 | `PageSection` | `#sockets` | What the Socket, Server and Client do and how they connect. |
| 4 | `PageSection` | `#add-host` | Numbered steps: run a Socket, get its key, **Add host**. |
| 5 | `AppFrame` | n/a | `hosts.jpg` with a one-line caption. |
| 6 | `PageSection` | `#overview` | Overview cards, host status, per-host tabs, command palette. |
| 7 | `PageSection` | `#troubleshooting` | The troubleshooting facts, one H3 per problem. |
| 8 | `PageSection` | `#limits` | Limits that matter with multiple hosts. |

**Compose (`/compose/`, `src/pages/Compose.vue`)**

| # | Part | Anchor | Content |
|---|---|---|---|
| 1 | `PageIntro` | n/a | Eyebrow `// compose`, H1 "A web UI for Docker Compose stacks", lead, "Install DOME" primary button to `/install/`. |
| 2 | `AppFrame` | n/a | `compose-editor.jpg` with a one-line caption. |
| 3 | `PageSection` | `#edit-deploy` | Create, edit, deploy, bring down and delete stacks; command palette actions. |
| 4 | `PageSection` | `#stack-contents` | Topology grouped by stack, containers table, volume details. |
| 5 | `AppFrame` | n/a | `topology.jpg` with a one-line caption. |
| 6 | `PageSection` | `#compose-files` | Where the Socket writes Compose files, `DOME_COMPOSE_ROOT`, link to `/install/#configuration`. |
| 7 | `PageSection` | `#image-updates` | The update icon and which images are checked. |
| 8 | `PageSection` | `#limits` | Read-only stacks, topology and loading limits, link to `/multi-host/`. |

**Error page (`/404.html`, served for unknown URLs, `noindex`, not in the sitemap):** `src/pages/NotFound.vue`. Eyebrow `// 404`, H1 "Page not found.", one line, "Back to home" primary button to `/`.

## Copy voice
**Do**
- Short, imperative sentences. Concrete nouns: `docker ps`, Compose, Socket, host, volume, GHCR.
- Mono for commands, container names, eyebrows.
- Keep the `v{VERSION} preview` chip (from `src/site.ts`, never hard-coded).
- Be honest about limits.

**Don't**
- No em dashes anywhere (copy, alt text, docs).
- No "revolutionary", "seamless", "powerful", "next-gen", "effortless".
- Competitor names may appear briefly in body copy. Never claim or imply differences. Never use them in titles or meta descriptions.
- No invented features, metrics, testimonials or star counts.
- Nothing that contradicts the Limits list.

## Content facts (source: DOME README and CHANGELOG v0.8.0. Do not invent beyond these.)

**Identity**
- Name: DOME, "Docker Orchestration & Management Engine".
- Tagline: "Your entire Docker infrastructure, under one roof."
- One-liner: "DOME is a self-hosted web app that shows and manages the Docker containers and Compose stacks on all your hosts from one place."
- About: one dashboard for every Docker host. A small agent, the **Socket**, runs on each host and talks to the local Docker Engine. The **Server** stores your hosts and collects their data from the Sockets. The **Client** is the web interface in the browser. See which containers run where, how they group into Compose stacks, which images have updates and which volumes they use. Start, stop and delete containers; create, edit and deploy Compose stacks.

**Features (12)**
| Feature | Fact |
|---|---|
| Overview | A card per host with its status, running containers and available image updates. Hosts that need attention come first. |
| Multi-host | Connect any number of Docker hosts, each through its own Socket. |
| Topology | A diagram per host that shows its containers grouped by Compose stack. |
| Containers | A sortable, filterable table. Start or stop one or several containers, or delete a container and optionally its anonymous volumes. |
| Stacks | Create, edit and deploy Compose stacks in a built-in editor. Bring down and delete stacks. Stacks found on the host but not made in DOME are read-only. |
| Volumes | Name, mount path, size and read-only or read-write status for every mounted volume. |
| Image updates | An icon shows when a newer tag of a public Docker Hub or GHCR image exists. |
| Search | A command palette (Ctrl+K or Cmd+K) to jump to any page, host, stack, container or volume, and to run actions on it. |
| Host status | Reachability, pairing and version status for every Socket, with a reminder when a Socket's version differs from the Server's. |
| Sign-in | One admin account, created during onboarding. |
| Privacy | Anonymous usage statistics are off by default; you choose during onboarding. |
| Deployment | Published images for `linux/amd64` and `linux/arm64`. The database updates itself at startup. |

**v0.8.0 specifics (CHANGELOG):** host-centric navigation (Hosts, each with Topology, Containers, Stacks and Settings tabs); hierarchical service selector; Overview page; command palette that can also start, stop or deploy the selected container or stack; new dark look with new colours, fonts and logo, and a dark Compose editor.

**Tech stack**
| Part | Built with |
|---|---|
| Client | React 19, TypeScript, Vite, React Router, TanStack Query, React Flow, Tailwind CSS, shadcn/ui (Radix UI), Monaco editor |
| Server | .NET 11, ASP.NET Core, FastEndpoints, Entity Framework Core, SQLite, Refit |
| Socket | .NET 11, ASP.NET Core, Docker.DotNet, Docker Compose v2 |
| Tests | xUnit v3, FakeItEasy, FsCheck |
| Delivery | Docker images on GitHub Container Registry, nginx for the Client |

**Architecture (4 bullets, verbatim)**
- The Client only talks to the Server.
- The Server never connects to a Docker Engine. It calls each Socket over HTTPS.
- Each Socket only talks to the Docker Engine on its own host, through the local Unix socket.
- The Server pairs with each Socket using the Socket's key and pins the Socket's certificate.

**Install: prerequisites**
- [Docker Engine](https://docs.docker.com/engine/) with Docker Compose v2.

**Install: published images (verbatim)**
1. Download `docker-compose.yml` or clone the repository.
2. `docker compose up -d`
3. Open `http://localhost:5200` and create the admin account.
4. `docker logs dome-socket`, then copy the key from the `DOME SOCKET KEY` block.
5. Go to **Hosts**, choose **Add host**: Name `Local`, Address `https://socket:8080`, Key from step 4.
6. DOME pairs with the Socket and the host status turns green.
- Update: `docker compose pull`, then `docker compose up -d`.
- More hosts: run a Socket on every Docker host (the `socket` service from `docker-compose.yml`); the Server must reach it over HTTPS.
- Add each Socket with **Add host**, using a unique name, its `https://` address and the key from its logs.

**Install: from source (verbatim)**
```
git clone https://github.com/Dome-Works/DOME.git
cd DOME
docker compose -f dev.docker-compose.yml up --build -d
```
Then follow steps 3 to 5 above.

**Image tags and version pinning**
- The images (`ghcr.io/dome-works/server`, `ghcr.io/dome-works/socket`, `ghcr.io/dome-works/client`) are tagged `latest`, `MAJOR`, `MAJOR.MINOR` and the exact version.
- Pre-releases get only their exact version tag.
- To pin a version, replace `latest` in all three images with the same version.

**Configuration (environment variables, for example in your Compose file)**
| Component | Variable | Default | Purpose |
|---|---|---|---|
| Server | `ConnectionStrings__Dome` | `Data Source=/var/lib/dome/dome.db` | SQLite database location |
| Server | `DOME_RESET_ADMIN` | Unset | `true` deletes the admin account at startup |
| Socket | `DOME_SOCKET_KEY` | Unset (generated) | Set your own Socket key |
| Socket | `Socket__CertificateDirectory` | `/var/lib/dome-socket` | Where the Socket keeps its key and certificate |
| Socket | `Docker__Endpoint` | `unix:///var/run/docker.sock` | Docker Engine socket |
| Socket | `Docker__Compose__WorkingRoot` | `/var/lib/dome/compose` | Where the Socket writes stack Compose files |
| Compose host | `DOCKER_SOCKET_PATH` | `/var/run/docker.sock` | Docker socket on the host, mounted into the Socket |
| Compose host | `DOME_COMPOSE_ROOT` | `/var/lib/dome/compose` | Host folder for stack Compose files. Must be the same path inside and outside the container so bind mounts in stacks resolve. |

**Data and backups**
- The Server stores its data in SQLite in the `dome-data` volume, at `/var/lib/dome/dome.db`. The volume survives updates.
- `docker-compose.yml` keeps two more things outside `dome-data`, on every Docker host: the `socket-data` volume (the Socket's key and certificate) and the `DOME_COMPOSE_ROOT` folder (stack Compose files).
- `docker compose down -v` deletes both volumes, so do not use `-v` unless you want to start over.
- Full backup: stop the Server and copy `dome-data`; on every host, stop the Socket and copy `socket-data` and the Compose folder. Copying only `dome-data` is a database backup.

**Reset the admin password** (Sockets, stacks and settings are kept)
1. Add `DOME_RESET_ADMIN: "true"` to the Server's `environment`.
2. Run `docker compose up -d`.
3. Open DOME and create the admin account again.
4. Remove `DOME_RESET_ADMIN`.
5. Run `docker compose up -d` again.
- Warning: "Do not skip steps 4 and 5. While the variable is set, every restart deletes the admin account."

**Troubleshooting**
| Problem | What to check |
|---|---|
| Host is unreachable | The Socket is running and the address is reachable from the Server. Inside Docker, use `https://socket:8080`, not `localhost`. Check firewalls between hosts. |
| Needs pairing or key rejected | Enter the key from the Socket's logs with **Change key** in the host's Settings tab. Server and Socket must run the same DOME version. |
| Certificate changed | The Socket's `socket-data` volume was recreated. Use **Change key** with the new key from its logs. |
| No containers listed | Docker is running and `/var/run/docker.sock` is mounted into the Socket and readable. |

**Security**
- One admin account, created at onboarding on first visit. Finish onboarding right after installing.
- Sessions are HttpOnly cookies valid for 7 days of use; logging out ends every session on all devices.
- Login attempts are limited to 5 per minute per client address.
- Sockets only accept requests with their key. The Server pins each Socket's self-signed certificate on pairing and refuses a different one.
- The Client serves plain HTTP; put a TLS reverse proxy (for example Caddy or Traefik) in front of port 5200. When it sends `X-Forwarded-Proto: https`, the session cookie is marked `Secure`.

**Telemetry (DOME app):** off by default, chosen during onboarding, changeable in Settings. When on, the Server sends one anonymous `instance_heartbeat` at startup and every 24 hours with Socket and stack counts. Never names, addresses, Compose files, container, image or host names, page views or clicks.

**What's next (known gaps)**
- More than one user, with roles and two-factor authentication
- Built-in HTTPS for the Client
- Live updates from Docker events instead of on-demand loading
- Windows hosts (named pipes) and remote Docker Engines over `tcp://`
- Networks and dependencies between containers in the topology
- Editing and deploying stacks that were not created in DOME
- Image update checks for private images and other registries

**Warnings (show both)**
- Pre-1.0: "DOME is in active development and is not production-ready before version 1.0. Breaking changes can occur between releases."
- Caution: "The DOME Socket has privileged access to the Docker Engine. Run DOME on a trusted homelab or private network. Do not expose the Server, Socket or Client to the internet without extra access controls."

### Limits (never contradict)
- One admin user only. No multiple users, roles or 2FA.
- No built-in HTTPS for the Client (Server to Socket traffic is HTTPS).
- No live Docker events; data loads on demand.
- No Windows hosts and no remote Docker Engines over `tcp://`; Sockets use the local Unix socket.
- No network or dependency edges in the topology.
- Stacks not created in DOME are read-only.
- Update checks cover public Docker Hub and GHCR images only.
- Not production-ready before 1.0; not for exposure to the internet.

## Asset map
All assets live in `public/media/`, referenced as `/media/…`. Product shots are **captured in S3 from local DOME v0.8.0 with fictional homelab data** (Chrome at 1600×1000, DPR 2; processed with `sips`; format webp or jpg q82, picked in S3).

| File | Content | Source |
|---|---|---|
| `favicon.svg` | DOME logo, also inlined in the header | `DOME/src/Dome.Client/public/favicon.svg` (S2) |
| `favicon.png` | logo raster fallback | rendered from the SVG (S3) |
| `apple-touch-icon.png` | 180×180 logo | rendered from the SVG (S3) |
| `og.jpg` | 1200×630 share image | from a shot (S3) |
| `overview.*` | Overview page, host cards | capture (S3) |
| `topology.*` | Topology tab, stacks grouped | capture (S3) |
| `containers.*` | Containers tab table | capture (S3) |
| `compose-editor.*` | Stacks tab with the Compose editor open | capture (S3) |
| `command-palette.*` | Ctrl+K palette open | capture (S3) |
| `hosts.*` | Hosts list with status | capture (S3) |

Old media (`brag.mp4`, `hero-poster.jpg`, `sockets.jpg`, `exited-panel.jpg`, `diagram-overview.jpg`, old `compose-editor.jpg`) is deleted in S3. Private containers on the capture machine must never appear in a shot.

## Analytics (site)
`src/analytics.ts` is the single entry point. PostHog EU, `cookieless_mode: 'always'`, no cookies, no localStorage or sessionStorage, no `identify`, `autocapture: false`, no session recording, no surveys, `respect_dnt: true`, skipped in dev.

| Status | Event | Props |
|---|---|---|
| keep | `$pageview`, `$pageleave` | auto |
| keep | `section_viewed` | `section` (observes `[data-track-view]`) |
| keep | `scroll_depth` | `percent` 25/50/75/100 |
| keep | `nav_clicked` | `target` (in-page anchor, or a page path such as `/install/`; `/` for the brand link) |
| keep | `cta_clicked` | `cta`, `location` (section id, `footer` or `page`), `destination` (in-page anchor, page path such as `/install/`, URL hash such as `getting-started`, `repo` for the DOME repo, else `external`) |
| keep | `outbound_clicked` | `url_host`, `path` |
| change | `install_command_copied` | `step`, `method` (`published`, `source`, `guide` for the commands of the `/install/` page, or `multi-host` for those of the `/multi-host/` page), `success` (clipboard write worked) |
| add | `tour_tab_selected` | `tab` |
| add | `install_tab_selected` | `method` |
| add (if frames zoom) | `screenshot_zoomed` | `shot` |
| config | `capture_performance: { web_vitals: true }`, `capture_exceptions: true` | |
| remove | `hero_video_played`, `hero_video_progress`, `hero_video_unmuted`, `showcase_row_viewed` | |

## Out of scope
GSAP or other animation libraries beyond `motion`, a light mode, a live demo, a hero video, GitHub star counts, competitor tables, i18n.
