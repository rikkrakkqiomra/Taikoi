# Aivoinko

A public artistic site. The home page is an interactive 3D solar system. Services and the sun open the Services landing. The other public routes are narrative halls. There is no build step: each route is one HTML file, and Netlify publishes the repository root.

## Routes

| File | What it is |
|---|---|
| `index.html` | Home. Three.js solar system. Services and the sun collapse into Services. Gallery and Bio warp directly. Library holds, then offers Codex Operum, Fragmenta Apocrypha, or Khaeos Metalogs. Astroteles is a Pluto-scale bead beyond Neptune; click warps into the Hollow. |
| `astroteles.html` | Astroteles. Secret empty space: sparse planets and galaxies, infinite zoom loop. Not in the home nav. Entered from the Astroteles planet. Return reverse-warps home. |
| `services.html` | Services observatory on an ice and amber starfield. Name, contact plates, four colored chambers, then Business Strategy and Contact. |
| `vault/opening.html` | The Opening of Reality manifesto. Vaulted. Netlify serves 404 for `/brain` and `/vault/*`. |
| `branding.html` | The Work brochure. Four service sands on the starfield. Return goes to Services. |
| `business_strategy.html` | Business Strategy. Centered scroll: vision and four instruments. Return goes to Services. |
| `contact.html` | Contact. Enquiry form, phone, email, and LinkedIn. Return goes to Services. |
| `privacy.html` | Privacy notice. Static. Linked from the enquiry form and the gallery order. Not in the home nav or the seal. |
| `gallery.html` | Eighteen framed hangings on a black starfield. |
| `cart.html` | Order scroll. The cart lines and the delivery form. Return goes to the gallery. |
| `physicalus.html` | Side hall of the gallery. Workshop photographs. |
| `modelling.html` | Side hall of the gallery. Eight portraits. Six in rococo gilt; Malli and Diamondface in the ivory palace frame. (C) Riku Korpiaho sits under the seal. |
| `cartomancy.html` | Cartomancy. The suit of Beliefs: thirteen cards, from Imagination to Freedom. |
| `bio.html` | Multimieli. Finnish copy, portraits, and outbound work links. |
| `cv.html` | CV. Finnish and English vita. Return goes to Bio. |
| `diy_realities.html` | Khaeos Metalogs. The Library destination. |
| `gate_left.html` | Left Aperture. Entered from the left seal. Five sealed scrolls, each named with a kind line (university work or Festival Lecture), then the mathematics series. A lecture name opens its PDF. |
| `gate_right.html` | Fragmenta Apocrypha. Entered from the right seal. |

The subpages share `seal-menu.css` and `seal-menu.js`. The seal opens an index. Return reverse-warps home. From Physicalus, Modelling, and Cartomancy, Return reverse-warps to the gallery. From The Work, Business Strategy, and Contact, Return reverse-warps to Services. From CV, Return reverse-warps to Bio. Each public subpage ends with an in-flow closer: the page name and the obsidian return stone. The cart scroll does not; its seal Return goes back to the gallery. The Hollow overlays a compact closer on the chamber because there is no scroll hall. The stone is the same Return as the seal. The vaulted manifesto has no closer. The Hollow is not listed in other halls' seals.

Artwork stills, frames, and hangings live under `art/`. The live logo, favicon, and sun sprite are `AiiAold.8dde82cb.jpg`.

## Stack

- HTML, CSS, and vanilla JavaScript (ES modules). No bundler and no `package.json`.
- Three.js `0.160.0` from unpkg, pinned in every page import map except `404.html`. OrbitControls is used on the home page only.
- Google Fonts: Orbitron, Rajdhani, Cormorant Garamond, and Cinzel.

## Languages

Finnish is the default text in the HTML. English lives in `locales/en.json`. Public URLs use `/fi/` and `/en/` (`/fi/gallery.html`, `/en/`). The choice is kept in that prefix and, when the prefix is missing, in `localStorage` key `taikoi.lang`. A static file server without the Netlify rewrites still opens the HTML files; the language then switches in place.

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/rikkrakkqiomra/Taikoi.git
   ```

2. Serve the folder over HTTP, then open the site root. A local server is required so the browser can load the sun logo and the ES modules. Examples: VS Code Live Server, or `python -m http.server`.

Opening `index.html` as a `file://` URL can fail the logo texture on a cross-origin check.

## License

MIT. See `LICENSE`.
