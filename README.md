<img src="logo.svg" width="96" alt="Ferris logo">

# Ferris

A Chrome extension that adds accessibility tools to websites. Early version.

## Install the Chrome extension
1. Download this repository (green **Code** button, then **Download ZIP**) and extract it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder containing `manifest.json`.

## AI and privacy
AI is used only for **Shorten text** and **Fix with AI**, in this order:

1. Chrome's built-in AI (on your computer). Set it up in the extension's options.
2. Ollama (on your computer). Run `ollama pull llama3.2`.
3. Groq (cloud), only if you add a key and confirm each request. Page text is sent to Groq.

Fix with AI sends HTML tag and class names, not page text. AI can change meaning, so check the original.
Settings are saved in your browser (and Chrome sync for display settings). Your Groq key stays in local extension storage.

## For website owners
To build the same tools into your site, use [ferris.js](https://github.com/Ferrisa11y/ferris.js).

## Developing
`ferris.js` is loaded dynamically from the [published site](https://ferrisa11y.github.io/ferris.js/ferris.js) by `loader.js` at runtime. Make changes in the [ferris.js](https://github.com/Ferrisa11y/ferris.js) repository; updates there are immediately available to users via the loader.

## Licence
Code: GNU GPLv3 (`LICENSE`). Fonts: see `licences/`.
