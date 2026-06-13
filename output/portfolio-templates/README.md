# Atmospheric Portfolio Kit — 4 templates

Four dark-canvas portfolio templates, one per goal. Each is a **single self-contained
HTML file** — all HTML, CSS and JavaScript inline, **no shared files and no build step**.
Copy one file anywhere and it just works. Recolour by editing the `:root` color values at
the top of that file's `<style>` block.

Built with the **Openanalyst** design skill (anti-AI-slop): real OKLCH color system,
proper type scale, focus-visible rings, reduced-motion support, mobile-tested, no fake
browser/phone chrome, no italic headers.

> **These ship filled with sample data and live public images** (Unsplash portraits +
> Picsum thumbnails, all with `onerror` fallbacks) so each page looks like a finished
> portfolio the moment you open it. The sample names are placeholders — Maya Sharma,
> Devan Rao, Aarav Mehta, "Field & Form" — swap them for your own. Any numbers shown are
> illustrative; **replace them with true figures and don't invent metrics.**

> A better starting point than a generic single-page "achievement profile": four distinct
> structures and themes so two people's pages don't look like color-swaps of one template.

---

## The four templates

| File | Use it when… | Drives | Macrostructure · Theme |
|------|--------------|--------|------------------------|
| `01-showcase-midnight.html` | You're a **learner / practitioner** proving skills across tracks | View LinkedIn / certificate | Stat-Led · Midnight (dark, blue) |
| `02-consultant-aurora.html` | You **sell services** as a freelancer/consultant | Book a call | Marquee Hero · Aurora (dark, cyan) |
| `03-resume-lumen.html` | You're **applying for a job** | Download CV / contact | Long Document · Lumen (dark, brass, serif) |
| `04-studio-bloom.html` | You're a **designer/studio** and the work is the pitch | View case studies | Portfolio Grid · Bloom (light, coral) |

Open `index.html` first — it's a picker that previews all four.

---

## How to personalise (3 ways)

Each file ships **already filled** with a sample persona, so you're editing real content,
not blank `{{placeholders}}`. The sample names are obvious stand-ins — swap them out:

| Template | Sample name to replace | Other sample text to replace |
|----------|------------------------|------------------------------|
| 01 Showcase | **Maya Sharma** | role line, bio, stat numbers, 4 tracks + skill chips, projects, proof points, journey |
| 02 Consultant | **Devan Rao** | headline, value prop, client logos, 3 services + prices, work rows, 2 testimonials, steps |
| 03 Résumé | **Aarav Mehta** | summary, 3 roles + bullets, projects, skills, education, links |
| 04 Studio | **Field & Form** | tagline, 6 projects + tags, filter categories, services, about facts |

### 1. By hand
Open the `.html` in any text editor and replace the sample text, links (`href="..."`) and
image URLs (`src="..."`) with your own.

### 2. With AI (fastest)
Paste the whole HTML file into Claude / ChatGPT with this prompt:

> *Here is a finished HTML portfolio. Replace the sample person's content (name, role, bio,
> projects, experience, links, image URLs) with mine below. **Keep every HTML tag, class,
> the entire `<style>` block and the JavaScript exactly as-is** — only change visible text,
> `href`s and `src`s. Don't invent statistics or testimonials I didn't give you. My details:
> [paste your name, role, links, projects, experience…]*

### 3. Rebrand the colours
Open the file's `<style>` and find the `:root { … }` block near the top. Every colour is an
OKLCH token (`--color-paper`, `--color-accent`, …). Change those values and the whole page
recolours. To borrow another template's palette, copy its `:root` colour lines over.

---

## Images
- All images are **live public URLs** (Unsplash portraits/avatars, Picsum thumbnails) with an
  `onerror` fallback so a blocked image never breaks the layout.
- Replace `src="https://picsum.photos/..."` and `src="https://images.unsplash.com/..."` with
  your own image URLs or local files. Picsum returns a *random* photo per seed, so the studio
  and project thumbnails are abstract stand-ins until you swap in real work.
- **Certificate (template 01):** point the proof image at your real certificate, or link it
  from the "Open certificate" button. Don't wrap it in a fake browser frame.

## Honesty note
The sample numbers (e.g. "12 projects shipped", a $ price, "time-to-first-chart under 2 min")
are **illustrative**. Replace them with true figures. Invented stats like "trusted by 10,000+"
or "+47% conversion" are the fastest way to look fake — leave a number out before you make one up.

## Files
```
index.html                  ← start here: picker + previews
01-showcase-midnight.html   ← learner / practitioner   (self-contained)
02-consultant-aurora.html   ← freelancer / consultant  (self-contained)
03-resume-lumen.html        ← job-seeker résumé         (self-contained)
04-studio-bloom.html        ← creative studio / designer (self-contained)
README.md                   ← this file
```
Every `.html` is standalone — no `tokens.css`, no shared assets, no build step.
