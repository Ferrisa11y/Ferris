// Dynamic loader for ferris.js from the published site
// This allows the extension to always load the latest version directly at runtime

const SCRIPT_URL = "https://ferrisa11y.github.io/ferris.js/ferris.js";

// Fetch the remote script and execute it in the content script isolated context
fetch(SCRIPT_URL)
  .then(r => {
    if (!r.ok) throw new Error("Failed to load ferris.js: " + r.status);
    return r.text();
  })
  .then(code => {
    // Execute inside content script isolated world so chrome.runtime APIs are accessible
    (new Function(code))();
  })
  .catch(e => console.error("[Ferris] Loader error:", e));