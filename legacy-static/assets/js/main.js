/* =========================================================
   JENBER · Gestión Pública Inteligente SAS
   Interacciones del sitio
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año dinámico ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Encabezado al hacer scroll ---------- */
  var header = document.getElementById('site-header');
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  /* ---------- Menú móvil ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function openMenu() {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.inert = false;
    mobileMenu.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('menu-open');
    // Esperar a que el menú sea visible y enfocable.
    window.setTimeout(function () {
      if (!mobileMenu.classList.contains('is-open')) return;
      var firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    }, 120);
  }

  function closeMenu(returnFocus) {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('menu-open');
    if (returnFocus) navToggle.focus();
    mobileMenu.inert = true;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.contains('is-open');
      if (isOpen) closeMenu(true);
      else openMenu();
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (!mobileMenu.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;

      // Mantener el foco dentro del menú y el botón que lo controla.
      var focusables = [navToggle].concat(Array.prototype.slice.call(
        mobileMenu.querySelectorAll('a[href], button:not([disabled])')
      ));
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 1001px)');
    var onDesktop = function (event) {
      if (event.matches) closeMenu(false);
    };
    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', onDesktop);
    else if (typeof desktop.addListener === 'function') desktop.addListener(onDesktop);
  }

  /* ---------- Enlace activo según la sección visible ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.header__nav .nav-link'));

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var visibility = {};
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visibility[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
      });
      var bestId = null;
      var bestRatio = 0;
      Object.keys(visibility).forEach(function (id) {
        if (visibility[id] > bestRatio) {
          bestRatio = visibility[id];
          bestId = id;
        }
      });
      if (bestId) setActiveNav(bestId);
    }, {
      rootMargin: '-32% 0px -48% 0px',
      threshold: [0, 0.15, 0.35, 0.6, 0.9]
    });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Revelado al hacer scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach(function (el, index) {
      el.style.transitionDelay = (index % 4) * 70 + 'ms';
      revealObserver.observe(el);
    });
  }

  /* ---------- Acordeones de servicios ---------- */
  document.querySelectorAll('.service').forEach(function (card) {
    var button = card.querySelector('.service__toggle');
    var panel = card.querySelector('.service__panel');
    if (!button || !panel) return;

    panel.inert = true;

    button.addEventListener('click', function () {
      var isOpen = card.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
      panel.inert = !isOpen;
      var label = button.querySelector('span');
      if (label) {
        label.textContent = isOpen ? 'Ocultar servicios' : 'Ver servicios incluidos';
      }
    });
  });

  /* ---------- Pestañas de SG-SST ---------- */
  var tablist = document.querySelector('.sst__tabs');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.sst__tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.sst__panel'));

  function activateTab(tab, focus) {
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== tab.getAttribute('aria-controls');
    });
    if (focus) tab.focus();
  }

  if (tabs.length && tablist) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activateTab(tab, false); });
    });

    tablist.addEventListener('keydown', function (event) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      var next = null;

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        next = (current + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        next = (current - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        next = 0;
      } else if (event.key === 'End') {
        next = tabs.length - 1;
      }

      if (next !== null) {
        event.preventDefault();
        activateTab(tabs[next], true);
      }
    });

    var stacked = window.matchMedia('(max-width: 1000px)');
    var syncOrientation = function () {
      tablist.setAttribute('aria-orientation', stacked.matches ? 'horizontal' : 'vertical');
    };
    syncOrientation();
    if (typeof stacked.addEventListener === 'function') stacked.addEventListener('change', syncOrientation);
    else if (typeof stacked.addListener === 'function') stacked.addListener(syncOrientation);
  }

  /* ---------- Formulario de contacto ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = document.getElementById('form-status');

      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) status.textContent = 'Complete los campos obligatorios para continuar.';
        return;
      }

      var data = new FormData(form);
      var get = function (key) {
        return String(data.get(key) || '').trim();
      };

      var subject = 'Solicitud de asesoría · ' + (get('servicio') || 'JENBER');
      var body = [
        'Hola equipo JENBER,',
        '',
        'Nombre: ' + get('nombre'),
        'Entidad u organización: ' + (get('entidad') || 'No indicada'),
        'Correo: ' + get('correo'),
        'Teléfono: ' + (get('telefono') || 'No indicado'),
        'Servicio de interés: ' + get('servicio'),
        '',
        'Mensaje:',
        get('mensaje'),
        '',
        'Enviado desde el sitio web de JENBER Gestión Pública Inteligente SAS.'
      ].join('\n');

      var mailto = 'mailto:jenbergestionpublicainteligent@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      window.location.href = mailto;

      if (status) {
        status.textContent = 'Se abrió su cliente de correo con la solicitud lista para enviar.';
      }
    });
  }
})();
