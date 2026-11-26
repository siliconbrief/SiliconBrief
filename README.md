# Silicon Brief Link Tree

A lightweight, self-hosted link-in-bio page with no framework, no paid provider lock-in, and nothing to build. One small script prepares images when you add or change one (see Images below).

## Edit Your Details

- Update social and button links in `app.js`.
- Social icons are inline SVGs in `app.js`; add more to the `icons` object if you add another platform.
- Tune colors, spacing, and card styles in `styles.css`. Every rounded corner uses the one `--radius` value at the top.
- The dark backdrop and its blue edge glow are the `body` and `body::before` backgrounds in `styles.css`.
- The glass look of the link cards and social squares is the `.link-card, .social-link` rule in `styles.css`, with its edge lighting in the `--glass-*` values at the top of the file.
- The moving 3D mesh network is the last section of `app.js`. The values at the top of that section set how deep the space is and how strongly it responds to scrolling; `setup()` sets how many dots there are and how far links reach.
- The title uses the self-hosted Fredoka font in `assets/fonts`.
- Vercel Web Analytics is loaded from `index.html`, and `vercel.json` tells browsers to keep images and fonts for a year.

## Images

The page never shows an original image directly. `python3 tools/build-images.py` turns the originals into small, fast copies and stamps each image address with a `?v=` code taken from the image's contents, so a changed image is picked up straight away even though browsers keep images for a year. Run it after any of the changes below, then `python3 tools/build-images.py --check` to confirm everything is current.

### Adding a logo

1. Save the original image in `logos/` (PNG, JPG, WebP or SVG, any size).
2. Add the link in `app.js`, pointing at the tile the script will make (same name, `.webp` ending, in `logos/tiles/`):

```js
{ title: "Verdent", href: "https://example.com", image: "logos/tiles/Verdent.webp", initials: "VE" }
```

3. Run `python3 tools/build-images.py`. It writes the tile and adds the `?v=` code for you.

Always use the tile, never the original. A logo with see-through corners or a white backing shows a thin white line around its rounded corners on the glass cards; the tiles are solid edge to edge so that cannot happen.

### Changing the profile photo

Save the new photo over `Profile.png` and run `python3 tools/build-images.py`. It rebuilds the page photo and the browser-tab and home-screen icons in `assets/`.

## Preview

Open `index.html` directly in your browser. No server is required.
