// Cookie consent: banner + settings modal
(function () {
  "use strict";

  var KEY = "wol-cookie-consent";
  var banner = document.getElementById("cookie-banner");
  var modal = document.getElementById("cookie-modal");
  if (!banner || !modal) return;

  var analytics = modal.querySelector("[data-cookie-analytics]");
  var closeBtn = modal.querySelector(".cookie-modal__close");
  var lastFocused = null;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    hide();
  }

  function hide() {
    banner.hidden = true;
    modal.hidden = true;
    document.body.classList.remove("cookie-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }

  function open() {
    var state = read();
    analytics.checked = !!(state && state.analytics);
    lastFocused = document.activeElement;
    modal.hidden = false;
    banner.hidden = true;
    document.body.classList.add("cookie-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    hide();
    if (!read()) banner.hidden = false;
  }

  var state = read();
  banner.hidden = !!state;

  var accept = banner.querySelector("[data-cookie-accept]");
  if (accept) accept.addEventListener("click", function () {
    save({ necessary: true, analytics: true, ts: Date.now() });
  });

  var settings = banner.querySelector("[data-cookie-settings]");
  if (settings) settings.addEventListener("click", open);

  document.querySelectorAll("[data-cookie-open]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      open();
    });
  });

  var saveBtn = modal.querySelector("[data-cookie-save]");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    save({ necessary: true, analytics: !!analytics.checked, ts: Date.now() });
  });

  modal.querySelectorAll("[data-cookie-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "Tab" && !modal.hidden) {
      var focusables = modal.querySelectorAll("button, input:not([disabled]), a[href]");
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
