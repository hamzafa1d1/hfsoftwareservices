# HF Software Services

[Hamza Faidi’s engineering portfolio](https://www.hfsoftwareservices.com/)

The public page and the contact-free Upwork variant ship as static HTML. Vue 3 runs the card renewal simulation, Tunis clock and email copy control. The project disclosures use native HTML and all content remains readable without JavaScript. Three.js loads separately and renders on demand. The card poster stays visible without WebGL.

## Local development

From the repository root, run `python3 -m http.server 5173 --bind 127.0.0.1` and open http://127.0.0.1:5173/.

- Edit the content in `index.html` and layout in `styles.css`. Keep commercial case studies anonymous and distinguish staging measurements from production results.
- Edit Vue interactions in `src/main.js`, geometry in `src/model.js` and rendering in `src/scene.js`. Run `npm ci --prefix tools` once, then `npm run build:scene --prefix tools` after changes. Include the generated `assets/js/` files in the change.
- Drag or use arrow keys to tilt the cards. Click the card or use the renewal control to swap cards and reset. All details are illustrative. The demo makes no banking requests.
- Wrap direct contact and external portfolio links in the existing public markers. Run `python3 scripts/build-upwork.py` after changing HTML and include `upwork/index.html`. Never edit the generated page directly.

## Checks and deployment

Run `python3 scripts/check-site.py` and test both routes at desktop and phone widths. Vercel deploys the checked-in files from main and creates pull request previews. The GitHub workflow validates both pages and checks that the Upwork variant is current.
