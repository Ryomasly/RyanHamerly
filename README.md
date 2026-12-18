# Ryan Hamerly — portfolio

Static portfolio for Ryan Hamerly, a Tier II NOC technician aiming for SOC analyst roles. No build step and no server. Open `index.html`, or serve the folder with any static host.

Asset links are relative (`css/styles.css`, `assets/...`), so the same files work at a project path such as `https://ryomasly.github.io/RyanHamerly/` and at a domain root.

This folder is the site published from `main` on [Ryomasly/RyanHamerly](https://github.com/Ryomasly/RyanHamerly). The previous site is on the `old-site` branch.

## GitHub Pages

The current site lives in [Ryomasly/RyanHamerly](https://github.com/Ryomasly/RyanHamerly) and is published at [ryomasly.github.io/RyanHamerly](https://ryomasly.github.io/RyanHamerly).

**From the repository root** (same layout as the current site):

1. Replace the repository contents with this folder (`index.html` at the root).
2. In the repository settings, open Pages → Deploy from a branch → branch `main` → folder `/ (root)`.
3. Leave `.nojekyll` in place so Pages serves the files as-is.

**From `/docs`:**

1. Move `index.html`, `css/`, `js/`, `assets/`, and `.nojekyll` into a `docs/` folder. Do not rewrite the links.
2. Set the Pages folder to `/docs`.

Use a trailing slash on the project URL (`/RyanHamerly/`). Relative links resolve correctly from that address and from a root domain.

## File layout

```
index.html
.nojekyll
css/styles.css
js/boot.js
js/main.js
assets/favicon.svg
assets/certs/          Certification badges (SVG and PNG)
assets/resume/Ryan-Hamerly-Resume.pdf
assets/fonts/          IBM Plex files and OFL.txt
```

## View locally

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Certificate images

A+, Network+, and Security+ use the SVG badges in `assets/certs/`. Matching PNGs sit beside them. The page prefers the SVG.

JNCIA-Junos is still a text card. To swap it for an image, put the file at `assets/certs/juniper-jncia-junos.svg` and replace that card’s `.cert-text` block in `index.html` with an `img` pointing at the file. Search `index.html` for the filename.

| Certification | File | On the page now |
| --- | --- | --- |
| LPI Linux Essentials | `assets/certs/lpi-linux-essentials.png` | Badge |
| Microsoft Azure Fundamentals (AZ-900) | `assets/certs/microsoft-azure-fundamentals.svg` | Badge from the Microsoft Learn credential page. Verify link: https://learn.microsoft.com/en-us/users/ryanth/credentials/985b4619be757c69 |
| Microsoft Azure AI Fundamentals (AI-900) | `assets/certs/microsoft-azure-ai-fundamentals.svg` | Badge from the Microsoft share page. Verify link: https://learn.microsoft.com/api/credentials/share/en-us/RyanTH/A2773081222B4C1?sharingId=FC107085165650B2 |
| CompTIA A+ | `assets/certs/comptia-a-plus.svg` | Badge (SVG). PNG also in the folder. |
| CompTIA Network+ | `assets/certs/comptia-network-plus.svg` | Badge (SVG). PNG also in the folder. |
| CompTIA IT Operations Specialist (CIOS) | `assets/certs/comptia-cios-it-operations-specialist.png` | Badge |
| CompTIA Security+ | `assets/certs/comptia-security-plus.svg` | Badge (SVG). PNG also in the folder. |
| CompTIA Secure Infrastructure Specialist (CSIS) | `assets/certs/comptia-csis-secure-infrastructure-specialist.png` | Badge |
| Juniper JNCIA-Junos (JN0-106), in progress | `assets/certs/juniper-jncia-junos.svg` | Text card |

## Swap the resume

Both **Download resume** buttons use:

`assets/resume/Ryan-Hamerly-Resume.pdf`

Replace that file and keep the same name. The buttons pick it up with no HTML change. The file in the repo now is a placeholder, not a finished resume.

## Contact

Public email: ryanthamerly@gmail.com

LinkedIn: https://www.linkedin.com/in/ryan-hamerly

The phone number is intentionally omitted.

## Security headers

GitHub Pages cannot set custom response headers. The page sets a Content-Security-Policy and a referrer policy with meta tags instead. A meta policy cannot include `frame-ancestors`, `report-uri`, or `sandbox`.

These headers are not settable from the repository: `X-Content-Type-Options`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and a Content-Security-Policy response header. GitHub Pages already redirects HTTP to HTTPS and sends `Strict-Transport-Security`.

## Fonts

IBM Plex (Sans, Serif, Mono) is self-hosted in `assets/fonts/` under the SIL Open Font License. See `assets/fonts/OFL.txt`.
