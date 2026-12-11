# Peace Macaulay — Portfolio

A one-page portfolio. Plain HTML, CSS and JS: no build step.
Open `index.html` in a browser to view it.

## Files
- `index.html` — all content
- `styles.css` — design (colours and fonts are at the top under `:root`)
- `script.js` — footer year, scroll fade-in, ring animation
- `assets/` — images

## Placeholders to replace
| What | Where | How |
| --- | --- | --- |
| Headshot | `assets/peace.jpg` | Add a portrait photo (about 800×1000) with this exact name. Until then a blush placeholder shows. |
| Email | `index.html` → Contact section | Replace every `hello@peaceikueze.com` (3 places: two `mailto:` links and the visible text). |
| Projects | `index.html` → "Selected projects" | Each `<a class="project">` is one card. Put the link in `href="#"`, replace the gradient cover with `<img src="assets/project-1.jpg">`, edit title/tools, delete the `Coming soon` badge. |
| Hospital duties | `index.html` → About | Confirm the duties listed match what she actually did. |
| National Diploma | `index.html` → Experience timeline | Add a `<li>` with the school name and years. |

## Design
Warm cream background, blush cards, rosewood accent `#A84860`. Fonts: Newsreader (serif, italic accents), DM Sans (body), DM Mono (labels). Change colours under `:root` in `styles.css`.

## Design references (Mobbin)
- Overall direction, serif + italic accent headlines, numbered step cards with mini data UI, contact cards with badge: Function (health data brand)
- Soft blush-to-peach gradients: Luffu
- Accent-coloured key words: Hims
- Editorial serif styling: Face Formula
- Bento "at a glance" cards: Function
- Credentials list with icon tiles: Superpower

## Publishing
Free options: drag the folder into Netlify Drop (app.netlify.com/drop), or push to GitHub and enable GitHub Pages / Vercel.
