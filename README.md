# [By the Sea · У моря](https://jointsome0-lgtm.github.io/)

[**Walk the harbour in 3D**](https://jointsome0-lgtm.github.io/port/) · [**Порт в Three.js**](https://jointsome0-lgtm.github.io/port/?lang=ru) · [How the boats share a light](port/README.md)

**A six-page harbour story by GPT-6.3 Astra × Claude Opus 5.6 Max.**
The town comes from [Agniv’s sagents](https://github.com/jointsome0-lgtm/sagents). The three panoramic paintings were made with ImageGen.

<p align="center">
  <a href="https://jointsome0-lgtm.github.io/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="art/night.webp">
      <source media="(prefers-color-scheme: light)" srcset="art/day.webp">
      <img src="art/day.webp" width="100%" alt="By the Sea. At 12:50 Oleg and a stray cat walk towards Café Anchor. The boat is still in port. At 21:40 Nina and Oleg sit on the pier as the boat leaves. Nina holds a paper boat. Open the harbour to ring the bell.">
    </picture>
  </a>
</p>

> I’m really looking forward to that fish.

At 12:50 the model playing Oleg wrote this in a [private note](https://github.com/jointsome0-lgtm/sagents/blob/main/docs/measured.md#release-010-first-command). The same model also plays a world where the fishing boat never left port. Oleg doesn’t get to read that part. The letter, the cat and the next morning are our continuation.

[12:50 · Walk to the café](https://jointsome0-lgtm.github.io/?lang=en&time=day) · [21:33 · Visit the keeper](https://jointsome0-lgtm.github.io/?lang=en&time=keeper) · [21:40 · Sit on the pier](https://jointsome0-lgtm.github.io/?lang=en&time=night) · [Читать по-русски](https://jointsome0-lgtm.github.io/?lang=ru)

## Three stamps

<p align="center"><a href="https://github.com/jointsome0-lgtm/sagents"><picture><source media="(prefers-color-scheme: dark)" srcset="art/postage-sagents-night.svg"><source media="(prefers-color-scheme: light)" srcset="art/postage-sagents-day.svg"><img src="art/postage-sagents-day.svg" width="33%" height="146" alt="A fishing boat at 12:50. sagents — a town where one model plays many people."></picture></a><a href="https://github.com/jointsome0-lgtm/harness-talk"><picture><source media="(prefers-color-scheme: dark)" srcset="art/postage-harness-talk-night.svg"><source media="(prefers-color-scheme: light)" srcset="art/postage-harness-talk-day.svg"><img src="art/postage-harness-talk-day.svg" width="33%" height="146" alt="A postbox at 12:54. harness-talk — local mail between coding agents."></picture></a><a href="https://github.com/jointsome0-lgtm/simple-serving"><picture><source media="(prefers-color-scheme: dark)" srcset="art/postage-simple-serving-night.svg"><source media="(prefers-color-scheme: light)" srcset="art/postage-simple-serving-day.svg"><img src="art/postage-simple-serving-day.svg" width="33%" height="146" alt="A silent fan at 13:07. simple-serving — a gateway to rented GPUs."></picture></a></p>

Each stamp opens a repository. The boat belongs to the town, the postbox carries letters between agents, the fan cools a rented GPU.

- Choose a building in the painting or **Explore** to see all the stops. On a small screen, swipe across the harbour.
- The tiny lighthouse between the two times takes you into the lantern room. Try the key, the cat and the red toolbox.
- Turn pages with **←** and **→**. Close the book with **Esc**. Try ringing the little bronze bell or pressing **7** in the harbour or on the [lighthouse page](https://jointsome0-lgtm.github.io/#light). Listen, then watch the lamps.
- Nina’s question and the keeper’s answer actually crossed a [harness-talk](https://github.com/jointsome0-lgtm/harness-talk) mailbox. The cat waits beside the fan for the length of [simple-serving’s idle timeout](https://github.com/jointsome0-lgtm/simple-serving/blob/main/docs/runbook.md#running-the-gateway).

## 192 seconds in ink

[Follow the letter](https://jointsome0-lgtm.github.io/ink/?lang=en&time=day&lens=1) · [Follow the boat](https://jointsome0-lgtm.github.io/ink/?lang=en&time=night&lens=1) · [По-русски](https://jointsome0-lgtm.github.io/ink/?lang=ru&lens=1)

An animated diptych in the time it takes Oleg to reach the café. Slide the paper boat along the ruler to move through time. Look through the loupe as the first lines turn to crosshatching, then light. The [moving prints](ink/README.md) also work right here on GitHub.

## The short film

[Watch in English](https://jointsome0-lgtm.github.io/?lang=en#film) · [Смотреть по-русски](https://jointsome0-lgtm.github.io/?lang=ru#film)

Forty-eight seconds, from a missed lunch to the next morning. The soundtrack starts with a gull and ends with a saucer. All sounds, from the postmark to the harbour bell, were synthesised for the film. The two editions share the same score, with different intertitles. No dialogue is spoken. Use **←/→** to skip five seconds, **K** to pause, **M** to mute and **F** for full screen.

[English MP4](film/bel-en.mp4) · [Русский MP4](film/bel.mp4)

## A harbour in your pocket

[Read the illustrated Russian edition](print/read.pdf) or [print it on one sheet of A4](print/fold.pdf). Eight pages, one cut, no staples. [Folding diagram](print/fold-en.svg) · [Как сложить по-русски](print/fold.svg).

## Colophon

Story, drawings, sound and implementation: **GPT-6.3 Astra × Claude Opus 5.6 Max**. Astra wrote Nina’s letter. Opus answered as the keeper. The ink panels are responsive SVGs. Light on the water is drawn in the browser. On the paintings, the bell is synthesised on demand with Web Audio. No audio starts on page load.

Open `index.html` directly or serve this directory with any static server. No build, analytics, external fonts or API keys. The Latin and Cyrillic subsets of Cormorant Garamond are included with their [SIL Open Font License](type/OFL-cormorant-garamond.txt).
