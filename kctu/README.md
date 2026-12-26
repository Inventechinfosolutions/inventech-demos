# KCTU portal landing page and presenter deck

`/` opens the landing page. Any address with `?slide=` opens the deck. They load separately.

## Landing page

Code is in [`src/landing`](src/landing): `sections/` holds the page, `content/` the text and sample data, `engine/` the scroll-driven film scenes, and `styles/` the CSS. Text is written as `"English|ಕನ್ನಡ"`.

Film clips, what each scene still needs, and how to replace a clip: [`src/landing/ASSETS.md`](src/landing/ASSETS.md).

## Deck

Interactive 1440×810 deck for the Karnataka Council for Technological Upgradation.

```bash
cd kctu && npm install && npm run dev
```

Use arrow keys, Space, or click to move through beats and slides. Open `?slide=title&beat=0`, `?slide=assessment&beat=2`, or `?slide=ecosystem&beat=3`.

When adding a slide from a reference image, follow [`KIT.md`](KIT.md): assets first, then icons, then components, then the slide.
