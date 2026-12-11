/* ТехГаз-Урал — интерактив: cookie-согласие (152-ФЗ), модалка звонка, демо-формы */
(function () {
  'use strict';

  var CONSENT_KEY = 'gaz_cookie_consent_v1';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function readConsent() {
    try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null'); }
    catch (e) { return null; }
  }

  function saveConsent(obj) {
    obj.ts = new Date().toISOString();
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(obj)); } catch (e) {}
    applyConsent(obj);
    return obj;
  }

  /* Точка интеграции с аналитикой: здесь можно подключать счётчики
     только после согласия пользователя. Сейчас счётчиков нет. */
  function applyConsent(consent) {
    if (!consent) return;
    document.documentElement.setAttribute('data-cookie-consent',
      consent.analytics && consent.marketing ? 'all' : (consent.analytics ? 'analytics' : 'necessary'));
    if (consent.analytics && !window.__gazAnalyticsLoaded) {
      window.__gazAnalyticsLoaded = true;
      /* Пример: загрузка Метрики/GA только после согласия. */
    }
  }

  ready(function () {
    /* ---------- Мобильное меню (бургер) ---------- */
    var burger = document.querySelector('.b-header__burger');
    var mainNav = document.getElementById('mainnav');
    if (burger && mainNav) {
      var setMenu = function (open) {
        mainNav.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      };
      burger.addEventListener('click', function () {
        setMenu(!mainNav.classList.contains('is-open'));
      });
      mainNav.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
      });
      document.addEventListener('click', function (e) {
        if (!mainNav.contains(e.target) && !burger.contains(e.target)) setMenu(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 960) setMenu(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
      });
    }

    /* ---------- Cookie-баннер ---------- */
    var banner = document.getElementById('cookie-consent');
    var modal = document.getElementById('cookie-settings');
    var consent = readConsent();

    if (banner && !consent) {
      setTimeout(function () { banner.classList.add('is-open'); }, 600);
    } else if (consent) {
      applyConsent(consent);
    }

    function closeBanner() { if (banner) banner.classList.remove('is-open'); }
    function closeModal() { if (modal) modal.classList.remove('is-open'); }

    function setAll(analytics, marketing) {
      saveConsent({ necessary: true, analytics: !!analytics, marketing: !!marketing });
      closeBanner();
      closeModal();
    }

    document.querySelectorAll('[data-cookie="all"]').forEach(function (b) {
      b.addEventListener('click', function () { setAll(true, true); });
    });
    document.querySelectorAll('[data-cookie="necessary"]').forEach(function (b) {
      b.addEventListener('click', function () { setAll(false, false); });
    });
    document.querySelectorAll('[data-cookie="settings"], [data-cookie-open-settings]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        if (!modal) return;
        var c = readConsent() || { analytics: false, marketing: false };
        var an = modal.querySelector('[data-cat="analytics"]');
        var mk = modal.querySelector('[data-cat="marketing"]');
        if (an) an.checked = !!c.analytics;
        if (mk) mk.checked = !!c.marketing;
        modal.classList.add('is-open');
      });
    });
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('[data-cookie-close]')) closeModal();
      });
    }
    document.querySelectorAll('[data-cookie-save]').forEach(function (b) {
      b.addEventListener('click', function () {
        var an = modal && modal.querySelector('[data-cat="analytics"]');
        var mk = modal && modal.querySelector('[data-cat="marketing"]');
        saveConsent({ necessary: true, analytics: !!(an && an.checked), marketing: !!(mk && mk.checked) });
        closeBanner();
        closeModal();
      });
    });

    /* ---------- Модалка «Заказать звонок» ---------- */
    function openModal(id) {
      var m = document.getElementById(id);
      if (!m) return;
      m.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      var f = m.querySelector('input, textarea, button');
      if (f) f.focus();
    }
    function closeAny(m) {
      m.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('[data-popup]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(el.getAttribute('data-popup').replace('#', ''));
      });
    });
    document.querySelectorAll('.popup-overlay').forEach(function (m) {
      m.addEventListener('click', function (e) {
        if (e.target === m || e.target.closest('[data-popup-close]')) closeAny(m);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.popup-overlay.is-open').forEach(closeAny);
        closeModal();
      }
    });

    /* ---------- Демо-отправка форм ---------- */
    document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = form.querySelector('[data-form-ok]');
        if (ok) ok.hidden = false;
        form.querySelectorAll('input, textarea, button[type="submit"]').forEach(function (f) {
          if (f.type !== 'checkbox') f.disabled = true;
        });
      });
    });
  });
})();
