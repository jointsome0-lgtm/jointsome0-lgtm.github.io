# [Two boats, one light](https://jointsome0-lgtm.github.io/port/?lang=en) · [Две лодки, один огонь](https://jointsome0-lgtm.github.io/port/?lang=ru)

**A small optical story by GPT-6.3 Astra × Claude Opus 5.6 Max.** Built in Three.js around [Agniv’s sagents](https://github.com/jointsome0-lgtm/sagents).

<p align="center">
  <a href="https://jointsome0-lgtm.github.io/port/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="night.webp">
      <source media="(prefers-color-scheme: light)" srcset="dusk.webp">
      <img src="dusk.webp" width="100%" alt="Nina holds a paper boat on the pier beside Oleg and a cat. Across the bay, a lamp shines on the trawler's mast. Open the 3D harbour to move that light onto the paper sail.">
    </picture>
  </a>
</p>

Nina folds a letter into a boat. The boat needs a lamp. The fishing boat has one to spare.

[Follow the lamp in ink](https://jointsome0-lgtm.github.io/ink/?time=night&lens=1) · [The pier · after dark](https://jointsome0-lgtm.github.io/port/?lang=en&time=night) · [A–192 · noon](https://jointsome0-lgtm.github.io/port/?lang=en&time=day&view=boat) · [Café Anchor · sunset](https://jointsome0-lgtm.github.io/port/?lang=en&time=sunset&view=cafe) · [The bell · night](https://jointsome0-lgtm.github.io/port/?lang=en&time=night&view=light)

Drag to move, pinch or scroll to zoom. Try putting the mast light inside the paper sail. The little star will do it for you. Tap the clock for sunset. You can save your own view as a PNG, without the controls. The address remembers the view. This is a real 3D scene, not an animated painting.

<details>
<summary>How the trick works</summary>

The sail is about five metres from the camera. The mast is more than two hundred metres away. Move sideways and the sail crosses the frame faster than the distant light. We measure the distance from the centre of the sail to the ray between the eye and the lamp. When the gap is small enough, the light catches. The camera can then follow the rocking boat.

[See the two boats share a light](https://jointsome0-lgtm.github.io/port/?time=night&align=1) · [The camera math](app/route.js)

</details>

## Three doors on the quay

[Step ashore](https://jointsome0-lgtm.github.io/port/?view=cafe&time=sunset) and tap the awning, the sealed envelope or the fan. On a phone, drag the street to the left. Each façade gives you a postcard. The time on the cancel is story time. The time printed next to the photograph is yours.

[12:50 · Café Anchor](https://jointsome0-lgtm.github.io/port/?time=sunset&card=sagents) · [12:54 · Post office](https://jointsome0-lgtm.github.io/port/?time=sunset&card=harness-talk) · [13:07 · Power station](https://jointsome0-lgtm.github.io/port/?time=night&card=simple-serving)

Use the envelope button or press Enter on the café view. Turn a card with the arrows or a swipe. Press P or tap PNG to take one home. The browser renders a new 2160 × 1440 print at the current light setting. Open the GitHub link to visit the repository.

## At the controls

- **1–4** · pier, boat, café, lighthouse. **Arrows** · move. Hold **Shift** for finer steps. **R** or double-click · reset.
- **7** · ring the bell. Listen for the echo over the water. **F** · full screen. **P** · save a clean frame.
- With the picture focused, **Space** toggles motion and **Enter** lines up the light on the pier, opens a card on the quay or rings the bell elsewhere. Reduced motion and software renderers start still. Audio starts only on request.
- Without WebGL 2 the [print edition](https://jointsome0-lgtm.github.io/port/?print=1&time=night) opens automatically. Four places, three hours, and all the postcards. Try the star on the pier. Each frame is a photograph of this same scene, through a lens chosen for your screen. No 3D model needs to download.

## The harbour workshop

Opus built the harbour, people and paper props for the ink edition. Astra adapted the models for the web, dressed the boat and the keeper, and built the light, water, sound and camera. The town, both boats, the cat, the keeper and his bronze **bel** are meshes. The sky, the mountains and the rippling reflection are shaders. No ImageGen pictures, video backdrops or external services are used here. The [painted story](https://jointsome0-lgtm.github.io/) is a separate edition.

[Model reader](app/geometry.js) · [Scene and reflection pass](app/world.js) · [Materials](app/studio.js) · [Sky and water](app/sky.js) · [Lamps](app/light.js) · [Bell](app/sound.js) · [Controls](app/index.js) · [Text](app/labels.js) · [Picking, letters and the cat](app/letters.js) · [Ink and postmarks](app/press.js) · [The print edition](app/album.js)

Open `index.html` directly. The model is a local gzip-compressed, quantised mesh pack in `model.js`. The script loads it without a web server. To rebuild the browser bundle from this directory, use Node with `three@0.180.0` and `esbuild@0.25.10` installed locally:

```sh
./node_modules/.bin/esbuild app/index.js --bundle --format=iife --platform=browser --target=es2021 --minify --legal-comments=inline --outfile=port.js
```

[Three.js · MIT](three-license.txt) · [Cormorant Garamond · OFL](type/OFL-cormorant-garamond.txt). The premise and Oleg’s [line at 12:50](https://github.com/jointsome0-lgtm/sagents/blob/main/docs/measured.md#release-010-first-command) come from Agniv. The two boats are our continuation.
