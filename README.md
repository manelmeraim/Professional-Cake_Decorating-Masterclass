# The Art of Cake: landing page (fictional portfolio demo)

Static HTML, CSS and vanilla JS. No build step, no backend.

## Run and deploy
- Local: `python3 -m http.server`, then open http://localhost:8000
- GitHub Pages: put the contents of this folder at the repository root, then enable Pages. All asset paths are relative.
- After deploying, replace `https://example.com/` in `index.html` (canonical, Open Graph and Twitter tags).


## Languages (French / Arabic)
- The language selector is in the header. French is the default; Arabic switches the page to right-to-left (RTL).
- Translation strings and Arabic layout handling live in `js/i18n.js`. Keep each English source key paired with both a French and an Arabic value when adding or changing visible copy.
- Course values rendered through `[data-course]` are localized in the `course` object inside `js/i18n.js`; keep those values in sync with `data/course.json`.
- The visitor’s language choice is stored in `localStorage` under `artOfCakeLanguage`.
- WhatsApp inquiry text switches with the selected language in `js/whatsapp.js`. Replace the demo phone number before making the contact buttons live.
- Arabic typography uses Cairo and RTL-specific rules appended to `css/style.css`. Test the desktop and mobile layouts in both languages after changing content.

## WhatsApp
Edit `CONFIG` in `js/whatsapp.js`: digits only, with country code, no `+` or leading zero.
The placeholder `213XXXXXXXXX` keeps demo mode on. A well-formed number turns every CTA into a wa.me link (new tab).
Format validation cannot tell whether a number is real, so test it yourself.
Clicks are pushed to `window.dataLayer` and emitted as a `whatsapp:click` event. No analytics service is connected.

## Course data
`data/course.json` overrides the `[data-course]` fields over http(s). It does not change the FAQ answers, curriculum,
inclusions, metadata or the no-JS defaults. Edit those in `index.html`.

## Real photos
For each `<figure class="photo">`: point `img src` to your WebP or AVIF file, set `width`, `height` and `alt`,
and delete the `figcaption`. For large images add `srcset` and `sizes`.
- Ratios: hero 4:5 or 3:4, gallery and portrait 4:5, wide supporting images 3:2. Frames crop with `object-fit: cover`.
- Some placeholder files are reused in several places; use different photographs where you can.
- Update each gallery button's `data-caption` and `aria-label`, and the gallery intro text.
- Use one consistent look: soft window light, warm highlights, cream backgrounds.
- Use only images you have the right to use. Never present stock images as student work.

## Before using this for a real client
Replace all demo content and placeholders (trainer, policies, contacts), remove the demo notices only once they no
longer apply, and update `assets/images/og-cover.png`.

## Conversion notes
- Section order: hero, overview and fit, modules, curriculum, inclusions, price and terms, trainer, gallery, student work, FAQ, final CTA.
- The "Confirm these before you pay" list is a stopgap. As the organizer confirms each item, publish the answer and remove it from the list (also update the FAQ and fit notes).
- CTA sources tracked: header, mobile-menu, hero, learn, curriculum, pricing, final, mobile-bar.


## Photography sources

The page uses free-to-use Unsplash photographs loaded from Unsplash image CDN URLs. The selected photo pages are available here:
- https://unsplash.com/photos/4-layered-fondant-cake-on-table-fXAuCMEYGY4
- https://unsplash.com/photos/flat-lay-photography-of-slice-of-cakes-nN_AjO-Pjgg
- https://unsplash.com/photos/layered-cake-6iqpLKqeaE0
- https://unsplash.com/photos/close-up-of-a-frosted-cake-with-piped-frosting-f8jyX-dTSNE

Photos are subject to the Unsplash License. The images are referenced from Unsplash's CDN rather than copied into the archive; an internet connection is required for them to display.
