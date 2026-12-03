# 🌀 Maze Generator — Free Online Maze Creator

> **Create, solve, and print unlimited mazes — right in your browser. No signup, no limits, no cost.**

[![Website](https://img.shields.io/badge/live-maze--creator.com-blue?style=flat-square&logo=google-chrome)](https://maze-creator.com)
[![MIT License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-%23__-orange?style=flat-square&logo=producthunt)](https://www.producthunt.com/posts/maze-creator)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

---

## ✨ Features

| Feature | Description |
|---|---|
| **🎛️ Configurable size** | 5×5 to 50×50 — adjust with a single slider |
| **🎯 Three difficulty levels** | Easy, Medium, Hard — affects corridor & dead-end complexity |
| **🧠 DFS generation** | Depth-First Search with backtracking guarantees exactly one solution |
| **🖼️ Export as PNG** | Download high-resolution maze images with one click |
| **🛠️ Maze Solver** | Upload any maze image (PNG/JPG/WebP) and get the shortest solution path |
| **🖨️ Printable Mazes** | Print-ready layouts: 1, 4, or 9 mazes per page |
| **🌍 Bilingual** | Full English & French interface with automatic language detection |
| **📱 Fully responsive** | Works on desktop, tablet, and mobile |
| **🔒 No signup required** | 100% free, no accounts, no hidden limits |
| **🌙 Dark theme** | Modern dark UI with amber accent colors |
| **⚡ Client-side only** | All generation runs in your browser — nothing is uploaded |

---

## 🖥️ Tech Stack

| Technology | Role |
|---|---|
| **Vanilla JavaScript** | Maze generation engine, solver, rendering |
| **HTML5 Canvas** | Maze drawing and PNG export |
| **CSS3 (custom properties)** | Dark theme UI with design tokens |
| **Schema.org (JSON-LD)** | Structured data for SEO (HowTo + FAQPage) |
| **Open Graph** | Social sharing metadata |
| **Google AdSense** | Monetization (non-intrusive) |

**Algorithm:** Recursive Depth-First Search (DFS) with randomized wall carving and backtracking. Solution path computed via BFS on the resulting graph.

---

## 🏗️ Project Structure

```
mazegenerator-com/
├── index.html                  # Home — Maze Generator tool
├── 404.html                    # Custom 404 page
├── css/
│   └── style.css               # Global styles (771 lines)
├── js/
│   ├── maze-generator.js       # DFS generation engine + canvas renderer
│   └── translator.js           # FR/EN internationalization system
├── tools/
│   ├── maze-solver.html        # Maze Solver — upload + solve
│   └── printable-mazes.html    # Printable Mazes — print-ready layouts
├── legal/
│   ├── privacy.html            # Privacy Policy
│   ├── terms.html              # Terms of Service
│   └── mentions-legales.html   # Legal notice (French)
├── img/
│   └── logo.png                # Site logo
└── README.md                   # This file
```

---

## 🚀 Getting Started

This is a **static website** — no build step, no framework, no dependencies.

```bash
# Clone the repo
git clone https://github.com/your-username/mazegenerator-com.git
cd mazegenerator-com

# Serve locally (any static server works)
python3 -m http.server 8000
# Or use npx serve, live-server, etc.
```

Open `http://localhost:8000` in your browser and start generating mazes.

---

## 🧩 Tools

### 1. Maze Generator (`/`)
The core tool. Pick a size and difficulty, click **Generate**, and a unique maze appears on the canvas. Toggle **Show solution** to overlay the solution path, or click **Export PNG** to download.

### 2. Maze Solver (`/tools/maze-solver`)
Upload a maze image (PNG, JPG, WebP — up to 10 MB) or draw one freehand. The solver finds and highlights the shortest path using BFS.

### 3. Printable Mazes (`/tools/printable-mazes`)
Generate 1, 4, or 9 mazes on a single page for printing. Choose size and difficulty, then use `Ctrl+P` / `Cmd+P` → **Save as PDF** for a printer-ready file.

---

## 🌐 Internationalization

The site detects your browser language automatically and stores your preference in `localStorage`. Language switching is instant — no page reload needed.

- **English** (default)
- **Français**

Translations are managed entirely in `js/translator.js` via `data-i18n` attributes.

---

## ⚙️ Maze Algorithm

- **Generation:** Randomized Depth-First Search (recursive backtracker)
  1. Start at a random cell and mark it visited
  2. Pick a random unvisited neighbor, remove the wall between them, recurse
  3. Backtrack when all neighbors are visited
- **Difficulty tuning:** After generation, dead-ends are selectively removed (Easy → fewer dead-ends, Hard → more)

Every generated maze is guaranteed to have **exactly one solution**.

---

## 📄 License

```
MIT License

Copyright (c) 2026 Maze-Creator.com

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a [GitHub issue](https://github.com/your-username/mazegenerator-com/issues) or submit a PR.

**Ideas for improvement:**
- Hexagonal maze shape support (partial i18n strings already exist)
- Additional export formats (SVG, PDF)
- Maze difficulty preview / thumbnail
- Shareable maze URLs (seed-based generation)

---

## 📬 Contact

- **Website:** [maze-creator.com](https://maze-creator.com)
- **Email:** contact@maze-creator.com
- **Product Hunt:** [Maze Creator on Product Hunt](https://www.producthunt.com/posts/maze-creator)