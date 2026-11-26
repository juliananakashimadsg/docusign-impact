/* Docusign Impact — interações básicas (projeto acadêmico) */
(function () {
  'use strict';

  var PROTO = 'Protótipo acadêmico: esta função é apenas uma simulação e não envia nem armazena nenhum dado.';

  /* ---- 0. Aviso flutuante (substitui alert, bloqueado em visualizadores) ---- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-on');
    }, 4000);
  }

  /* ---- 1. Menu de tela cheia e seletor de páginas (mobile) ---- */
  var toggle = document.querySelector('.navtoggle');
  var masthead = document.querySelector('.masthead');
  var menu = document.getElementById('menumobile');
  var fechar = document.querySelector('.menumobile__fechar');

  function abrirMenu(abrir) {
    if (!menu) return;
    menu.hidden = !abrir;
    menu.classList.toggle('is-open', abrir);
    if (toggle) toggle.setAttribute('aria-expanded', String(abrir));
    if (masthead) masthead.classList.toggle('is-open', abrir);
    document.body.classList.toggle('sem-rolagem', abrir);
    if (abrir && fechar) fechar.focus();
    else if (!abrir && toggle) toggle.focus();
  }

  if (toggle) toggle.addEventListener('click', function () { abrirMenu(menu ? menu.hidden : true); });
  if (fechar) fechar.addEventListener('click', function () { abrirMenu(false); });

  var subnav = document.querySelector('.subnav');
  var selPag = document.querySelector('.subnav__toggle');
  if (selPag && subnav) {
    selPag.addEventListener('click', function () {
      var aberto = subnav.classList.toggle('is-open');
      selPag.setAttribute('aria-expanded', String(aberto));
    });
    document.addEventListener('click', function (e) {
      if (!subnav.contains(e.target)) {
        subnav.classList.remove('is-open');
        selPag.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menu && !menu.hidden) abrirMenu(false);
    if (subnav && subnav.classList.contains('is-open')) {
      subnav.classList.remove('is-open');
      if (selPag) selPag.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- 2. Acordeão: abre um por vez ---- */
  var verticals = Array.prototype.slice.call(document.querySelectorAll('.vertical'));
  verticals.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      verticals.forEach(function (other) {
        if (other !== item) other.open = false;
      });
      window.dispatchEvent(new Event('carousel:refit'));
    });
  });

  /* ---- 3. Carrossel das fases (rolagem nativa com encaixe) ---- */
  Array.prototype.slice.call(document.querySelectorAll('.carousel')).forEach(function (root) {
    var viewport = root.querySelector('.carousel__viewport');
    var slides = Array.prototype.slice.call(root.querySelectorAll('.carousel__slide'));
    var prev = root.querySelector('.carousel__btn--prev');
    var next = root.querySelector('.carousel__btn--next');
    var dotsBox = root.querySelector('.carousel__dots');
    if (!viewport || slides.length < 2) return;

    var index = 0;
    var dots = [];

    slides.forEach(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Ir para a fase ' + (i + 1) + ' de ' + slides.length);
      dot.addEventListener('click', function () { go(i); });
      dotsBox.appendChild(dot);
      dots.push(dot);
    });

    function go(i) {
      index = Math.max(0, Math.min(i, slides.length - 1));
      viewport.scrollTo({ left: index * viewport.clientWidth, behavior: 'smooth' });
      sync();
    }

    function sync() {
      dots.forEach(function (d, n) { d.setAttribute('aria-current', String(n === index)); });
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      fit();
    }

    function fit() {
      var h = slides[index].offsetHeight;
      if (h) viewport.style.height = h + 'px';
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    });

    /* acompanha a rolagem feita com o dedo ou trackpad */
    var settle;
    viewport.addEventListener('scroll', function () {
      window.clearTimeout(settle);
      settle = window.setTimeout(function () {
        var w = viewport.clientWidth;
        if (!w) return;
        var found = Math.round(viewport.scrollLeft / w);
        if (found !== index) { index = found; }
        sync();
      }, 120);
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        viewport.scrollLeft = index * viewport.clientWidth;
        fit();
      }, 150);
    });

    window.addEventListener('carousel:refit', function () {
      window.setTimeout(fit, 60);
    });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('load', fit);
    sync();
  });

  /* ---- 3b. Troca automática de imagens (1,5s) ---- */
  document.querySelectorAll('[data-troca]').forEach(function (caixa) {
    var fotos = Array.prototype.slice.call(caixa.querySelectorAll('img'));
    if (fotos.length < 2) return;
    var i = 0, timer = null;
    var parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function passo() {
      fotos[i].classList.remove('is-on');
      i = (i + 1) % fotos.length;
      fotos[i].classList.add('is-on');
    }
    function liga() { if (!parado && !timer) timer = window.setInterval(passo, 1500); }
    function desliga() { window.clearInterval(timer); timer = null; }

    caixa.addEventListener('mouseenter', desliga);
    caixa.addEventListener('mouseleave', liga);
    caixa.addEventListener('focusin', desliga);
    caixa.addEventListener('focusout', liga);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) desliga(); else liga();
    });
    liga();
  });

  /* ---- 3c. Barra da colagem com rolagem horizontal ---- */
  document.querySelectorAll('[data-rolagem]').forEach(function (area) {
    var barra = document.querySelector('[data-barra="' + area.getAttribute('data-rolagem') + '"]');
    if (!barra) return;
    var trilho = barra.querySelector('.rolagem__trilho') || barra;
    var polegar = trilho.querySelector('span');
    var ant = barra.querySelector('.ant');
    var prox = barra.querySelector('.prox');

    function pintar() {
      var max = area.scrollWidth - area.clientWidth;
      barra.style.visibility = max <= 1 ? 'hidden' : '';
      if (max <= 1) return;
      var prop = area.clientWidth / area.scrollWidth;
      var larg = Math.max(prop * trilho.clientWidth, 24);
      polegar.style.width = larg + 'px';
      polegar.style.left = (area.scrollLeft / max) * (trilho.clientWidth - larg) + 'px';
      if (ant) ant.disabled = area.scrollLeft < 4;
      if (prox) prox.disabled = area.scrollLeft > max - 4;
    }

    function passo(dir) {
      var um = area.firstElementChild;
      var larg = um ? um.getBoundingClientRect().width + 16 : area.clientWidth * 0.8;
      area.scrollBy({ left: dir * larg, behavior: 'smooth' });
    }
    if (ant) ant.addEventListener('click', function () { passo(-1); });
    if (prox) prox.addEventListener('click', function () { passo(1); });

    function irPara(clienteX) {
      var r = trilho.getBoundingClientRect();
      var prop = Math.min(Math.max((clienteX - r.left) / r.width, 0), 1);
      area.scrollLeft = prop * (area.scrollWidth - area.clientWidth);
    }

    var arrastando = false;
    trilho.addEventListener('pointerdown', function (e) {
      arrastando = true; trilho.setPointerCapture(e.pointerId); irPara(e.clientX);
    });
    trilho.addEventListener('pointermove', function (e) { if (arrastando) irPara(e.clientX); });
    trilho.addEventListener('pointerup', function () { arrastando = false; });
    trilho.addEventListener('pointercancel', function () { arrastando = false; });

    area.addEventListener('scroll', pintar, { passive: true });
    window.addEventListener('resize', pintar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pintar);
    pintar();
  });

  /* ---- 4. Avisos de protótipo ---- */
  document.querySelectorAll('[data-proto]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      toast(PROTO);
    });
  });

  document.querySelectorAll('form[data-proto-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-feedback');
      if (msg) {
        msg.hidden = false;
        msg.focus();
      }
      toast(PROTO);
    });
  });
})();
