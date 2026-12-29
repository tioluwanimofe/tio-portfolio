# Tio Adesanya — Portfolio (six views)

**Live site:** https://tio-portfolio.netlify.app/

![Terminal view of the portfolio](docs/screenshot.png)

A single-page portfolio for **Tio Adesanya**, Electrical & Computer Engineer, that can be shown in six different designs. A "Switch View" control flips between them, and a gallery lets visitors pick one (or a random one).

## The six views

| View | Style |
| --- | --- |
| **Terminal** | Minimalist dark, sticky sidebar, neon-teal accents |
| **Circuit** | A PCB-themed board with copper traces, built for an EE |
| **Quilt** | A bold, colorful asymmetric grid of everything at once |
| **Lamp** | Cozy editorial serif with a pull-cord light/dark switch |
| **Playground** | Playful color blocks and floating shapes that follow the cursor |
| **Showcase** | Live previews of the real sites Tio has designed and deployed |

## What's on the site

- **About**: dual B.S. in Electrical and Computer Engineering, Trevecca Nazarene University (May 2026), plus a toolkit of C++, Python, Verilog, Dart, KiCAD, PIC18F47Q84 and SolidWorks.
- **Experience**: Lipscomb University Cybersecurity Department (Student Programmer & Outreach Assistant, part-time), Hayward Pool Products (Engineering Intern, part-time), Climb Works Design and Pro Charging Systems (Electrical Engineering Intern).
- **Projects**: Nashville Campus Radar, Food for Budget, Brightest Planner, Still Waters, Event Companion, and earlier hardware and software back to 2022.
- **Live sites**: [tiosanya.netlify.app](https://tiosanya.netlify.app/) and [tio-ai-port.netlify.app](https://tio-ai-port.netlify.app/).
- **Contact**: [GitHub](https://github.com/tioluwanimofe), [LinkedIn](https://linkedin.com/in/tioluwanimofe-adesanya), [Twitter](https://twitter.com/Mofe_Sanya), email.

## Changing the words

Edit the text at the top of `words.js`: short texts, jobs, projects and the Showcase cards. It swaps the words in as each design loads, so all six designs stay as they are.

## About this repo

This is the **compiled production build** (React + Vite, with Framer Motion), not the source code. It runs as-is on any static host.

```
index.html        entry page
assets/           bundled JS and CSS
images/           avatar and live-site preview screenshots
_redirects        Netlify rule so every path serves index.html
favicon.ico
```

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to Netlify

Connect this repo in Netlify with **no build command** and **publish directory `.`** (the repo root), or drag the folder onto Netlify Drop. The `_redirects` file is already set up.

> Note: in this repo the asset filenames were restored to the exact case `index.html` expects (`index-_MDSei62.js`, `index-DaHQUvPQ.css`). The uploaded zip had them lower-cased, which breaks the page on case-sensitive hosts like Netlify.
