<div align="center">

<img src="docs/readme-assets/banner.svg" width="100%" alt="SARRA / STUDIO — Architecture · Interior · Visualization">

# SARRA / STUDIO

**Architecture · Interior · Visualization**

![Status](https://img.shields.io/badge/status-Cinematic%20architecture%20portfolio-d9b99b?style=flat-square) [![Last commit](https://img.shields.io/github/last-commit/EthicalMaster/Sarraportfolio?style=flat-square)](https://github.com/EthicalMaster/Sarraportfolio/commits/main)

TypeScript · Hono · Vite · Supabase · Cloudflare

</div>

---

## Overview

An image-led architectural portfolio with editorial project narratives, restrained typography and scroll-driven reveals. The content studio separates editable private drafts from published work.

## Capabilities

| Area | Details |
|---|---|
| **Editorial presentation** | Cinematic landing sequence, work index, filtered disciplines and project detail galleries. |
| **Motion and access** | Native scroll, progressive reveal, lightbox, responsive navigation and reduced-motion handling. |
| **Studio workflow** | Authenticated project editor, private uploads, preview and explicit publishing. |
| **Homepage and profile** | Managed profile content, homepage project selection and video workflow; analytics documentation. |

## Architecture

```mermaid
flowchart TD
  A[Studio owner] --> B[Admin editor]
  B --> C[(Private Supabase drafts and media)]
  C --> D[Explicit publish]
  D --> E[Hono public pages]
  F[Visitor] --> E
  E --> G[Work index and galleries]
```

*Conceptual flow, not a screenshot, performance graph or proof of live integration.*

## Quick start and verification

```powershell
git clone https://github.com/EthicalMaster/Sarraportfolio.git
cd Sarraportfolio
npm ci
npm run dev
```
Run `npm run build` and `node --test tests/*.test.mjs` (or enumerate tests if your shell cannot expand the glob). Public routes: `/`, `/work`, `/work/:slug`, `/about`, `/contact`. Studio: `/admin`. Configure cloud access using the [studio guides](docs/studio-cloud-guide.md). Do not rerun migrations already applied to an existing project. The package includes a Cloudflare deployment script; the cloud guide also documents Vercel configuration.

## Repository map

| Path | Responsibility |
|---|---|
| `src/data/` | Project/profile models and cloud content |
| `src/admin/` | Studio, authentication and publishing |
| `src/work-pages.tsx` | Work index and detail routes |
| `public/` | Static visuals and client interactions |
| `tests/` | Navigation, motion, auth and studio regression tests |
| `docs/` | Schema and studio operations |

## Boundaries and release notes

- Sample content must be identified and replaced only with approved material.
- Live cloud authorization, publishing, video seeking and device layout need hands-on verification.
- Portfolio work attribution belongs to its respective creators.

## Documentation

- [Studio cloud guide](docs/studio-cloud-guide.md)
- [Authentication](docs/studio-auth-setup.md)
- [Profile editor](docs/profile-editor.md)
- [Analytics](docs/studio-analytics-guide.md)

## Repository activity

[Commit history](https://github.com/EthicalMaster/Sarraportfolio/commits/main) · [Pulse / activity graph](https://github.com/EthicalMaster/Sarraportfolio/pulse) · [Issues](https://github.com/EthicalMaster/Sarraportfolio/issues)

## License

No root license file was visible in the reviewed tree. Do not assume unrestricted redistribution. Third-party components retain their own terms.

<details>
<summary>Previous README and documentation provenance</summary>

[Original README at the reviewed revision](https://github.com/EthicalMaster/Sarraportfolio/blob/5884166ba732c11970cbdbc462b1e9e513b58321/README.md). The previous file remains in Git history, including detailed historical commands and release notes. This overview reflects the inspected default branch, not unpublished local work.

</details>

---

<div align="center"><sub>ETHICALMASTER · DOCUMENTATION SERIES / 05</sub></div>
