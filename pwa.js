/* Offline support and the "Install app" button. The app works normally without either. */
(function () {
  "use strict";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (e) { console.warn("Offline mode unavailable:", e); });
    });
  }

  // Chrome and Edge fire this only when the app can be installed and isn't already.
  // Other browsers never do, so the button stays hidden there.
  var button = document.getElementById("install-app");
  var prompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    prompt = e;
    button.classList.remove("hidden");
  });
  button.addEventListener("click", function () {
    if (!prompt) return;
    prompt.prompt();
    prompt = null; // each prompt can be used once
    button.classList.add("hidden");
  });
  window.addEventListener("appinstalled", function () { button.classList.add("hidden"); });
})();
