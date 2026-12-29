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
`ferris.js` here is a copy from the [ferris.js](https://github.com/Ferrisa11y/ferris.js) repository. Make changes there; the [Sync ferris.js](https://github.com/Ferrisa11y/Ferris/actions/workflows/sync-ferris-js.yml) workflow checks the published copy at https://ferrisa11y.github.io/ferris.js/ferris.js every hour and commits it when it changes (it can also be run on demand). Chrome extensions can't load content scripts from remote URLs, so the file must be committed rather than fetched at runtime.

Every commit to `main` is automatically released by the [Release](https://github.com/Ferrisa11y/Ferris/actions/workflows/release.yml) workflow: it bumps only the patch digit of the version in `manifest.json`, commits and tags that bump with the new version, and publishes a GitHub release. Don't hand-edit `manifest.json` version numbers in commits - the workflow takes care of it.

## Licence
Code: GNU GPLv3 (`LICENSE`). Fonts: see `licences/`.
