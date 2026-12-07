# Jacob Barninger – Resume Web Profile

A personal resume website built for IST 256 (Lesson 13: Generative AI for your Online Web Profile), starting from the class starter files at https://github.com/trigerman/gen-ai-resume-week13.

**Live site:** https://JBlax88.github.io/resume/  *(update once GitHub Pages is enabled)*

## Features
- Gradient header with name and tagline (from the starter template)
- About Me section with profile picture
- Education, Experience, and Projects sections
- Interactive experience timeline: clicking an entry shows a toast notification that fades after 3 seconds
- Skills section with animated progress bars that fill when scrolled into view
- Dark / light mode toggle (remembers your choice)
- Download PDF button using html2pdf.js
- Contact form with validation (name required, valid email, message of 10+ characters)
- Responsive layout using Flexbox and CSS Grid

## Files
| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `styles.css` | Layout, theme variables, animations, responsive rules |
| `script.js` | Theme toggle, skill bars, toast, PDF download, form validation |

## Run locally
Open `index.html` in a browser. No build step is required.

## Host on GitHub Pages
1. Create a new public repository on GitHub (e.g. `resume`).
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` (Add file → Upload files → Commit).
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and click **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Generative AI use
Generative AI was used to help generate the HTML/CSS/JavaScript code and to draft and edit the written content of this site, following the prompts provided in the Lesson 13 slides (layout generation, skills progress bars, dark/light toggle, interactive timeline, PDF download, contact form validation, and About Me / project descriptions). All content is based on my own resume and was reviewed and edited by me.

**Reference (APA 7):**
Anthropic. (2026). *Claude* (Claude Opus 5.5) [Large language model]. https://claude.ai
