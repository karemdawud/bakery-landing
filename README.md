# Demo Bakery (practice landing page)

A one-page landing layout for a small bakery, built with plain HTML, CSS and
JavaScript. This is a **practice project**: the bakery, the prices, the address
and the opening hours are all placeholders, and the photos are empty tiles. No
real business is represented.

Live page: https://karemdawud.github.io/bakery-landing/

## How to run it

Nothing to install and nothing to build.

- Open the live page above, or
- keep the three files in one folder and double-click `index.html`.

## What is on the page

1. A thin bar at the top saying it is a demo.
2. Header with the name, a menu button on phones, and three links.
3. Hero: one promise, a short paragraph and two buttons, one of them WhatsApp.
4. Menu: three example products with placeholder prices.
5. Gallery: four placeholder tiles, ready to be swapped for real photos.
6. Contact: address, opening hours and an order link.
7. Footer with the demo note.

## The files

| File | What it does |
| --- | --- |
| `index.html` | All the words and the structure. |
| `style.css` | Colours, spacing, and the phone layout. |
| `script.js` | Opens and closes the menu on a phone. |

## Turning it into a real page for a real business

1. **Name and logo.** In `index.html`, change "Demo Bakery" in the header and in
   `<title>`. The square mark with "DB" is plain text, so it can stay or go.
2. **WhatsApp number.** Both links look like
   `https://wa.me/201000000000?text=...`. Replace `201000000000` with the
   business number, country code first and no plus sign.
3. **Prices.** They are written as `00 EGP` on purpose. Replace with real ones.
4. **Photos.** Each gallery tile is a `<div class="tile">`. Replace a whole tile
   with `<img src="photo-1.jpg" alt="Sourdough loaves on a tray">` and keep the
   alt text describing the photo.
5. **Address and hours.** In the contact section, replace the placeholder text.
6. **Colours.** In `style.css`, the `:root` block at the top holds every colour.
   `--accent` is the orange.
7. **Remove the demo bar.** Delete the `<p class="demo-bar">` line once the page
   is for a real business.
