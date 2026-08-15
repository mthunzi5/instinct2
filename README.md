# Instinct 2 — Website

Static site for **Instinct 2**, a suit store at West Walk Building, Shop 116.
No build step — open `index.html` in a browser, or serve the folder with any
static host (Netlify, Vercel, GitHub Pages, Render, etc.).

## Pages

- `index.html` — Home
- `collection.html` — Full suit showcase, filterable by category
- `services.html` — Services (tailoring, alterations, wedding styling, etc.)
- `about.html` — Story, values, store hours
- `contact.html` — Enquiry form, location, contact details

## Design

Black, white and gold — a dark theme by default (`#0a0a0a` background, ivory
text, gold accents), with a light theme available via the sun/moon toggle in
the header (white background, same gold accents). Fonts: **Playfair Display**
(headings) + **Jost** (body), loaded from Google Fonts.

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

**Note on image quality:** these look like supplier/wholesale catalogue
photos (brand logos like MONSAN/BRON/MENGRAN, model codes like "Z7-2",
Chinese caption text, and hangtags are visible in several of them), and
`suit-01.jpg` is a cropped phone screenshot rather than a clean product shot
— it's set to letterbox on a dark background instead of cropping so nothing
important gets cut off. These work fine to launch with, but in-store photos
of your own actual stock (even shot on a phone against a plain wall) will
look sharper and more "this is our shop" than manufacturer catalogue images.
Swap any file at any time — same filename, new photo, nothing else to
change. To add more than 10, copy a `.suit-item` block in `collection.html`
and give it the next filename.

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

## 3. Fill in real contact details

Edit `js/config.js` — every page pulls from this one file:

```js
const SITE_CONFIG = {
  bookingUrl: "",                 // e.g. a WhatsApp link or booking system URL
  phone: "+27 00 000 0000",       // TODO
  whatsapp: "https://wa.me/27000000000", // TODO
  email: "info@instinct2.co.za",  // TODO
  addressLine2: "",               // add suburb/city once confirmed
  ...
};
```

Leave `bookingUrl` empty and every "Book a Fitting" button links to the
on-site enquiry form (`contact.html#enquiry`) — a front-end-only demo for
now. Paste a WhatsApp link or booking system URL in and every button across
all five pages updates at once, opening it in a new tab.

## 4. Real testimonials & socials

The three testimonials on the homepage and the Instagram/Facebook/TikTok
links in the header/footer are placeholders — swap in real client quotes and
real social links before launch (search `testimonial-slide` in `index.html`
and the `<div class="footer-social">` blocks across pages).

## 5. Map

`contact.html` has a placeholder box where a Google Maps (or OpenStreetMap)
embed can go once you confirm the full address (suburb/city) for West Walk
Building — just replace the `.map-placeholder` div with an `<iframe>` embed.

## Customising

- **Colours/fonts/spacing:** `css/style.css` — see the `:root` variables at
  the top (`--gold`, `--bg`, `--text`, `--font-display`, `--font-body`).
  There's a light-theme override block (`:root[data-theme="light"]`) right
  below — update both if you change the palette.
- **Interactivity** (nav, filters, testimonial slider, theme toggle, form
  demo): `js/script.js`.
- **Copy** (services, values, address, hours, prices): edit directly in each
  `.html` file — there's no templating engine, so header/footer markup is
  repeated across all five pages by design (keeps the site build-free).

## Services page

`services.html` currently lists five example services (made-to-measure,
alterations, wedding/groomsmen styling, corporate uniforms, personal
styling) based on what's typical for a suit store — since you mentioned
Instinct 2 also offers other services, edit that page to reflect exactly
what's on offer.
