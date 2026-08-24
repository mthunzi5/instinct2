# Instinct 2 — Website

Static site for **Instinct 2**, a suit store at West Walk Building, Shop 116,
405–407 Dr Pixley Kaseme Street, Durban. No build step — open `index.html`
in a browser, or serve the folder with any static host (Netlify, Vercel,
GitHub Pages, Render, etc.).

## Two designs

The client asked for two colour options to choose between:

- **Gold design** (default) — `index.html`, `collection.html`, etc. at the
  project root. Black/white with gold accents.
- **Green design** — the same five pages, same content, same photos, under
  `green/` (e.g. `green/index.html`). Black/white with light-green accents
  instead of gold.

Both link to each other — there's a "View Green Design" / "View Gold
Design" link in the footer of every page. They share the same `js/`
scripts, `js/config.js` settings, and `assets/` photos — only the
stylesheet differs (`css/style.css` vs `css/style-green.css`) and the button
class (`btn-gold` vs `btn-green`). Editing content, contact details, or
photos in one place updates both designs at once; editing colours means
touching both CSS files (see **Customising** below).

Once you've picked a favourite, the other folder can simply be deleted —
ask and it can be done in one step.

## Pages

- `index.html` — Home
- `collection.html` — Full suit showcase, filterable by category
- `services.html` — Services (tailoring, alterations, wedding styling, etc.)
- `about.html` — Story, values, store hours
- `contact.html` — Enquiry form, location, contact details, live map

Each page exists twice — once at the root (gold) and once under `green/`
(green) — see **Two designs** above.

## Design

Black, white and gold (or light green) — a light theme by default (white
background, dark accents), with a dark theme available via the sun/moon
toggle in the header (`#0a0a0a` background, ivory text, brighter accents).
Fonts: **Playfair Display** (headings) + **Jost** (body), loaded from Google
Fonts.

## Logo

The brand mark (header + footer) is a heart pierced by an arrow, drawn in
the same thin-line style as the rest of the site, coloured with the site's
accent (gold or green depending on which design). It's inline SVG — search
`brand-mark` in any page to find and edit it, or swap it for a real logo
file later (replace the `<svg class="brand-mark">...</svg>` block with an
`<img>`).

## 1. Suit photos — already live

Your 10 photos are in `assets/images/suits/`, renamed to match what the site
expects, and wired into both the homepage teaser and the full Collection
page:

| Filename | Labelled as | Category |
|---|---|---|
| `suit-01.jpg` | Dot-Textured Black Tuxedo | Tuxedo |
| `suit-02.jpg` | Beaded Shawl-Lapel Tuxedo | Tuxedo |
| `suit-03.jpg` | Crystal Lapel Tuxedo | Tuxedo |
| `suit-04.jpg` | Classic Black Three-Piece | Wedding |
| `suit-05.jpg` | Sequin Peak-Lapel Tuxedo | Tuxedo |
| `suit-06.jpg` | Camel Three-Piece Suit | Casual |
| `suit-07.jpg` | Brown Textured Double-Breasted | Casual |
| `suit-08.jpg` | Emerald Safari Jacket | Casual |
| `suit-09.jpg` | Charcoal Pinstripe Double-Breasted | Business |
| `suit-10.jpg` | Slate Grey Three-Piece | Business |

Names and categories are my best read of each photo — edit the captions
directly in `index.html` and `collection.html` (search for the filename) if
you'd rather use your own product names, prices, or a different category.

**Note on image quality:** these are supplier/wholesale catalogue photos.
The brand logos, model codes ("Z7-2", "1026-black", etc.), and Chinese
caption text that were burned into the photo backgrounds have been cleaned
up (cropped out where possible, softly retouched elsewhere) — originals are
kept untouched in `assets/images/suits/_originals/` if you ever want to
compare or redo one. Two things couldn't be removed without risking a
sloppy edit: the black hangtags still hanging on the garment in `suit-05.jpg`
and `suit-08.jpg` (removing those cleanly would mean redrawing the fabric
behind them), and a couple of very faint ghost outlines on `suit-07.jpg`
where the text sat on a busy gradient. These work fine to launch with, but
in-store photos of your own actual stock (even shot on a phone against a
plain wall) will look sharper and more "this is our shop" than manufacturer
catalogue images. Swap any file at any time — same filename, new photo,
nothing else to change. To add more than 10, copy a `.suit-item` block in
`collection.html` (and `green/collection.html`) and give it the next
filename.

**Tips for future photos:** at least 1200px on the longest side, JPG or
WEBP, under ~500KB each. Portrait crops (3:4) work best since the tiles are
portrait-oriented.

## 2. Other section photos (optional but recommended)

| File | Used on |
|---|---|
| `assets/images/hero/hero-poster.jpg` | Homepage hero background (still image) |
| `assets/video/hero.mp4` | Homepage hero background (looping video, optional — poster shows if omitted) |
| `assets/images/store/story.jpg` | Home — "Our Story" panel |
| `assets/images/store/about-story.jpg` | About — "Since Day One" panel |
| `assets/images/store/shopfront.jpg` | About — "The Store" panel (photo of the actual Shop 116 storefront works great here) |

## 3. Contact details

Edit `js/config.js` — every page (both designs) pulls from this one file:

```js
const SITE_CONFIG = {
  bookingUrl: "",                 // e.g. a booking-system URL — see below
  phone: "+27 00 000 0000",       // TODO: still a placeholder
  whatsapp: "https://wa.me/27678497629",  // live — the WhatsApp button uses this
  email: "info@instinct2.co.za",  // TODO: still a placeholder
  addressLine1: "West Walk Building, Shop 116",
  addressLine2: "405–407 Dr Pixley Kaseme Street (West St), Durban",
  mapQuery: "405-407 Dr Pixley Kaseme Street, Durban, South Africa",
  ...
};
```

- **WhatsApp** is live — the round green button fixed to the bottom-right
  corner of every page opens a chat to `0678497629`. It's separate from
  `bookingUrl`: leave `bookingUrl` empty and "Book a Fitting" buttons link
  to the on-site enquiry form instead; paste a booking-system URL in and
  every "Book a Fitting" button switches to that instead.
- **`phone`** and **`email`** are still placeholders — replace with the real
  number/address once you have them; they feed the footer and the Contact
  page automatically.

## 4. Testimonials & socials

The three testimonials on the homepage are still placeholders — swap in
real client quotes before launch (search `testimonial-slide` in
`index.html`). Socials are wired through `SITE_CONFIG.social` in
`js/config.js`:

```js
social: {
  instagram: "#", // TODO
  facebook: "#",  // TODO
  tiktok: "https://www.tiktok.com/@siewe.taffou" // live
}
```

TikTok is live and linked from the footer on every page (both designs);
Instagram and Facebook are still `#` placeholders — paste real URLs in when
ready and every page picks them up automatically (no per-page editing
needed).

## 5. Map

Live — `contact.html` embeds a Google Map centred on `SITE_CONFIG.mapQuery`
(no API key needed, so no billing setup required). It also inverts to a
dark map automatically when the site is switched to dark theme. If the
address is ever refined (exact suburb/postal code), just update
`mapQuery` in `js/config.js` and the map updates on every page.

## Customising

- **Colours/fonts/spacing:** `css/style.css` (gold design) and
  `css/style-green.css` (green design) — see the `:root` variables at the
  top of each (`--gold`/`--green`, `--bg`, `--text`, `--font-display`,
  `--font-body`). There's a light-theme override block
  (`:root[data-theme="light"]`) right below in each file — update both
  blocks if you change a palette, and update both files if the change
  should apply to both designs.
- **Interactivity** (nav, filters, testimonial slider, theme toggle, form
  demo, map, WhatsApp/social links): `js/script.js` — shared by both
  designs.
- **Copy** (services, values, address, hours, prices): edit directly in each
  `.html` file — there's no templating engine, so header/footer markup is
  repeated across all five pages (×2 designs) by design (keeps the site
  build-free). Content changes need to be made in both the root page and
  its `green/` counterpart to stay in sync.

## Services page

`services.html` currently lists five example services (made-to-measure,
alterations, wedding/groomsmen styling, corporate uniforms, personal
styling) based on what's typical for a suit store — since you mentioned
Instinct 2 also offers other services, edit that page to reflect exactly
what's on offer.
