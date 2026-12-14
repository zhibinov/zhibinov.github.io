// «Слово Жизни» · Валенсия — прототип: базовые скрипты
(function () {
  "use strict";

  // Мобильное меню
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Год в футере
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Карта церквей + поиск по городам
  function initCitiesMap() {
    var mapEl = document.getElementById("cities-map");
    if (!mapEl || !window.L) return;

    if (L.Icon.Default && L.Icon.Default.prototype && L.Icon.Default.prototype.options) {
      L.Icon.Default.prototype.options.imagePath = "assets/vendor/leaflet/images/";
    }

    var map = L.map(mapEl, { scrollWheelZoom: false }).setView([40.2, -3.6], 5.2);
    // Убираем украинский флаг из атрибуции Leaflet (общее правило проектов).
    if (map.attributionControl) {
      map.attributionControl.setPrefix(
        '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>'
      );
    }
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap"
    }).addTo(map);

    var items = Array.prototype.slice.call(document.querySelectorAll(".city-list-item"));
    var markers = {};
    var layers = [];

    items.forEach(function (item) {
      var lat = parseFloat(item.getAttribute("data-lat"));
      var lng = parseFloat(item.getAttribute("data-lng"));
      var name = item.getAttribute("data-name") || "";
      var popup = item.getAttribute("data-popup") || "";
      if (isNaN(lat) || isNaN(lng)) return;

      var marker = L.marker([lat, lng]).bindPopup(
        "<strong>" + name + "</strong>" + (popup ? "<br>" + popup : "")
      );
      markers[item.getAttribute("data-city")] = marker;
      layers.push(marker);
      marker.addTo(map);

      item.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        map.flyTo([lat, lng], 11, { duration: 0.8 });
        marker.openPopup();
        items.forEach(function (i) { i.classList.toggle("is-active", i === item); });
      });
    });

    if (layers.length) {
      map.fitBounds(L.featureGroup(layers).getBounds().pad(0.2));
    }

    var input = document.getElementById("city-search");
    var empty = document.querySelector(".city-list-empty");
    if (input) {
      input.addEventListener("input", function () {
        var q = this.value.trim().toLowerCase();
        var visible = 0;
        items.forEach(function (item) {
          var hay = (item.getAttribute("data-name") || "") + " " + item.textContent;
          var show = !q || hay.toLowerCase().indexOf(q) > -1;
          item.hidden = !show;
          if (show) visible++;
          var m = markers[item.getAttribute("data-city")];
          if (m) {
            if (show) { if (!map.hasLayer(m)) m.addTo(map); }
            else if (map.hasLayer(m)) { map.removeLayer(m); }
          }
        });
        if (empty) empty.hidden = visible > 0;
      });
    }
  }

  function startCitiesMap() {
    var mapEl = document.getElementById("cities-map");
    if (!mapEl) return;
    if (!("IntersectionObserver" in window)) {
      initCitiesMap();
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          observer.disconnect();
          initCitiesMap();
          return;
        }
      }
    }, { rootMargin: "600px 0px" });
    observer.observe(mapEl);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startCitiesMap);
  } else {
    startCitiesMap();
  }
})();
