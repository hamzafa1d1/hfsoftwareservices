# HF Software Services

[Hamza Faidi’s engineering portfolio](https://www.hfsoftwareservices.com/)

The public page and the contact-free Upwork variant ship as static HTML. Vue 3 runs the interactive computer, Tunis clock and email copy control. The project disclosures use native HTML and all content remains readable without JavaScript. Three.js loads separately and renders on demand. The workstation poster stays visible without WebGL.

## Local development

From the repository root, run `python3 -m http.server 5173 --bind 127.0.0.1` and open http://127.0.0.1:5173/.

- Edit the content in `index.html` and layout in `styles.css`. Keep commercial case studies anonymous and distinguish staging measurements from production results.
- Edit Vue interactions in `src/main.js`, geometry in `src/model.js` and rendering in `src/scene.js`. Run `npm ci --prefix tools` once, then `npm run build:scene --prefix tools` after changes. Include the generated `assets/js/` files in the change.
- In the viewer, drag horizontally or use left/right arrows to rotate. Tap the computer or press Enter to cycle pixel art. The center label resets the angle.
- Wrap direct contact and external portfolio links in the existing public markers. Run `python3 scripts/build-upwork.py` after changing HTML and include `upwork/index.html`. Never edit the generated page directly.

## Checks and deployment

Run `python3 scripts/check-site.py` and test both routes at desktop and phone widths. Vercel deploys the checked-in files from main and creates pull request previews. The GitHub workflow validates both pages and checks that the Upwork variant is current.
