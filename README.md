# Forn El Balad: bakery landing page

A one-page site for a small neighbourhood bakery: the menu, the oven times, the
address and an order button. Plain HTML, CSS and a little JavaScript. No
frameworks, no build step.

**This is a sample project.** Forn El Balad is a fictional bakery, built as a
portfolio piece. The address and phone number are invented. The prices are
typical Cairo prices for 2026.

The live page: https://karemdawud.github.io/bakery-landing/

## The files

| File | What it is |
| --- | --- |
| `index.html` | The words: header, hero, menu, oven times, find us, footer. |
| `style.css` | How it looks: colours, type, the menu columns, the phone layout. |
| `script.js` | One job: open and close the menu on a phone. |
| `README.md` | This file. |

## What is on the page

1. **Sample notice.** The black line at the top, so nobody mistakes it for a real shop.
2. **Header.** The name, the Arabic name under it, three links and an Order button.
3. **Hero.** One line about the bakery, a short paragraph, two buttons and a row of facts.
4. **The menu.** Three columns: breads, pastries, cakes and sweets.
5. **Oven times.** What comes out of the oven, and when.
6. **Find us.** Address, opening hours table, WhatsApp and phone.
7. **Footer.** The sample note and a link back to the portfolio.

## How to change the menu

Open `index.html` and find the `<div class="menu-grid">` block. Each dish is one
`<li>`:

```html
<li>
  <span class="item-name">Butter croissant</span>
  <span class="price">80 EGP</span>
  <span class="item-note">Laminated over three days, folded by hand.</span>
</li>
```

Copy a whole `<li>` block to add a dish, delete one to remove it. Change only the
words between `>` and `<`.

## How to change the hours and the address

- The hours are in the table inside `<section id="find-us">`, and again in the
  hero facts at the top of the page.
- The address is the first block in that section.
- The order links all point at `https://wa.me/201000000000`. Replace that number
  with a real one, in international form with no plus sign and no spaces, and
  change the text in `?text=` if you want a different first message.

## How to change the colours

The first block of `style.css` holds every colour:

```css
:root {
  --bg: #fbf6ee;      /* the page behind everything */
  --surface: #ffffff; /* cards */
  --warm: #f4e9d8;    /* the tinted band */
  --ink: #241a12;     /* the main writing */
  --muted: #6c5c4d;   /* smaller, greyer writing */
  --line: #e3d5c2;    /* thin borders */
  --accent: #9c3b1b;  /* links, buttons, prices */
}
```

## How the live page updates

GitHub Pages builds this site from the repository. Commit a change and the live
page updates by itself in about a minute.
