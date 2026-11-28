/* ===== Igreja Cristã Semente de Abraão Renovada ===== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var WHATSAPP = '5511997997482';
  var EMAIL = 'ccsementedeabraao2014@gmail.com';
  var ENDERECO = 'Rua Flávio de Carvalho, 147, Colinas da Anhanguera, Santana de Parnaíba - SP, 06537-050';
  var IGREJA = 'Igreja Cristã Semente de Abraão Renovada';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Logo real (topo, hero e rodapé) com fallback automático =====
     O site procura, nesta ordem: logo.png, logo.jpg, logo.jpeg, logo.webp.
     Se nenhum existir, mostra o emblema vetorial embutido no HTML.      */
  function initLogos() {
    var candidates = ['logo.png', 'logo.jpg', 'logo.jpeg', 'logo.webp'];
    document.querySelectorAll('[data-logo]').forEach(function (slot) {
      var img = slot.querySelector('img');
      if (!img) return;
      var i = 0;
      function fail() {
        i++;
        if (i < candidates.length) { img.src = candidates[i]; }
        else { slot.classList.add('sem-img'); }
      }
      img.addEventListener('error', fail);
      img.addEventListener('load', function () { slot.classList.add('tem-img'); });
      if (img.complete) {
        if (img.naturalWidth > 0) slot.classList.add('tem-img');
        else fail();
      }
    });
  }
  initLogos();

  /* ===== Ano atual no rodapé ===== */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===== Menu mobile ===== */
  var menuToggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle('aberto', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('aberto'));
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('aberto')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!menu.classList.contains('aberto')) return;
      if (!menu.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
    });
  }

  /* ===== Cabeçalho, link ativo, parallax e voltar ao topo ===== */
  var header = document.querySelector('.site-header');
  var toTop = document.getElementById('to-top');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  var navSections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;

    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 600);

    if (navSections.length) {
      var probe = y + 150;
      var currentId = navSections[0].id;
      for (var i = 0; i < navSections.length; i++) {
        if (navSections[i].offsetTop <= probe) currentId = navSections[i].id;
      }
      if (window.innerHeight + y >= document.body.offsetHeight - 4) {
        currentId = navSections[navSections.length - 1].id;
      }
      navLinks.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    if (!reduceMotion && y < window.innerHeight * 1.4) {
      parallaxEls.forEach(function (el) {
        var f = parseFloat(el.getAttribute('data-parallax')) || 0;
        el.style.transform = 'translateY(' + (y * f).toFixed(1) + 'px)';
      });
    }
  }

  function requestScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScrollFrame); }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ===== Próximo culto + contagem regressiva + calendário ===== */
  var services = [
    { name: 'Domingo', day: 0, hour: 8, minute: 0, desc: 'Culto de celebração e ensino da Palavra.' },
    { name: 'Quarta-feira', day: 3, hour: 19, minute: 30, desc: 'Oração, louvor e a Palavra de Deus.' },
    { name: 'Sexta-feira', day: 5, hour: 19, minute: 30, desc: 'Oração e fortalecimento espiritual.' }
  ];

  function getNextService(now) {
    now = now || new Date();
    var best = null;
    for (var offset = 0; offset <= 7; offset++) {
      var base = new Date(now);
      base.setHours(0, 0, 0, 0);
      base.setDate(base.getDate() + offset);
      for (var i = 0; i < services.length; i++) {
        var s = services[i];
        if (base.getDay() !== s.day) continue;
        var date = new Date(base);
        date.setHours(s.hour, s.minute, 0, 0);
        if (date <= now) continue;
        if (!best || date < best.date) best = { name: s.name, hour: s.hour, minute: s.minute, desc: s.desc, date: date };
      }
    }
    return best;
  }

  var nextName = document.getElementById('next-service-name');
  var nextTime = document.getElementById('next-service-time');
  var nextDate = document.getElementById('next-service-date');
  var cdD = document.getElementById('cd-d');
  var cdH = document.getElementById('cd-h');
  var cdM = document.getElementById('cd-m');
  var cdS = document.getElementById('cd-s');
  var currentNext = null;

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateNextService() {
    var next = getNextService();
    if (!next) return;
    currentNext = next;
    var now = new Date();
    var tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    var sameDay = next.date.toDateString() === now.toDateString();
    var isTomorrow = next.date.toDateString() === tomorrow.toDateString();
    var formatted = next.date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    if (nextName) nextName.textContent = next.name;
    if (nextTime) nextTime.textContent = pad(next.hour) + ':' + pad(next.minute) + 'h';
    if (nextDate) {
      nextDate.textContent = sameDay ? 'Hoje · ' + formatted
        : isTomorrow ? 'Amanhã · ' + formatted
        : next.name + ' · ' + formatted;
    }
  }

  function updateCountdown() {
    if (!currentNext) updateNextService();
    if (!currentNext) return;
    var diff = currentNext.date.getTime() - Date.now();
    if (diff <= 0) { updateNextService(); diff = currentNext ? currentNext.date.getTime() - Date.now() : 0; }
    if (diff < 0) diff = 0;
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff / 3600000) % 24;
    var m = Math.floor(diff / 60000) % 60;
    var s = Math.floor(diff / 1000) % 60;
    if (cdD) cdD.textContent = d;
    if (cdH) cdH.textContent = pad(h);
    if (cdM) cdM.textContent = pad(m);
    if (cdS) cdS.textContent = pad(s);
  }

  updateNextService();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  setInterval(updateNextService, 60000);

  /* ===== Adicionar ao calendário (.ics) ===== */
  var addCalendar = document.getElementById('add-calendar');
  var calendarStatus = document.getElementById('calendar-status');

  function icsDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
      'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
  }

  if (addCalendar) {
    addCalendar.addEventListener('click', function () {
      if (!currentNext) updateNextService();
      if (!currentNext) return;
      var start = currentNext.date;
      var end = new Date(start.getTime() + 2 * 3600000);
      var lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//' + IGREJA + '//PT-BR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:culto-' + icsDate(start) + '@ccsementedeabraao',
        'DTSTAMP:' + icsDate(new Date()),
        'DTSTART:' + icsDate(start),
        'DTEND:' + icsDate(end),
        'SUMMARY:Culto de ' + currentNext.name + ' — ' + IGREJA,
        'LOCATION:' + ENDERECO.replace(/,/g, '\\,'),
        'DESCRIPTION:' + currentNext.desc.replace(/,/g, '\\,'),
        'END:VEVENT',
        'END:VCALENDAR'
      ];
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'culto-' + currentNext.name.toLowerCase().replace(/[^a-z]+/g, '-') + '.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      if (calendarStatus) {
        calendarStatus.textContent = 'Evento baixado — abra o arquivo para salvar na sua agenda.';
        setTimeout(function () { calendarStatus.textContent = ''; }, 6000);
      }
    });
  }

  /* ===== Próxima Santa Ceia (1º domingo do mês) ===== */
  function firstSunday(year, month) {
    var first = new Date(year, month, 1);
    var add = (7 - first.getDay()) % 7;
    return new Date(year, month, 1 + add, 8, 0, 0, 0);
  }
  var communionEl = document.getElementById('communion-date');
  if (communionEl) {
    var nowC = new Date();
    var ceia = firstSunday(nowC.getFullYear(), nowC.getMonth());
    if (ceia <= nowC) {
      var nm = new Date(nowC.getFullYear(), nowC.getMonth() + 1, 1);
      ceia = firstSunday(nm.getFullYear(), nm.getMonth());
    }
    communionEl.textContent = ceia.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' });
  }

  /* ===== Dia atual na faixa da semana ===== */
  var todayDay = new Date().getDay();
  document.querySelectorAll('.week-day').forEach(function (el) {
    el.classList.toggle('today', Number(el.getAttribute('data-day')) === todayDay);
  });

  /* ===== Versículo do dia ===== */
  var verses = [
    { t: '“A fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem.”', r: 'Hebreus 11:1' },
    { t: '“Os que semeiam em lágrimas segarão com alegria.”', r: 'Salmos 126:5' },
    { t: '“Mas o que foi semeado em boa terra é o que ouve e compreende a palavra; e dá fruto.”', r: 'Mateus 13:23' },
    { t: '“E não nos cansemos de fazer o bem, porque a seu tempo ceifaremos, se não houvermos desfalecido.”', r: 'Gálatas 6:9' },
    { t: '“Sê forte e corajoso; não temas, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.”', r: 'Josué 1:9' },
    { t: '“Mas os que esperam no Senhor renovarão as suas forças e subirão com asas como águias.”', r: 'Isaías 40:31' },
    { t: '“Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.”', r: 'Salmos 119:105' }
  ];
  var verseText = document.getElementById('verse-text');
  var verseRef = document.getElementById('verse-ref');
  var verseNext = document.getElementById('verse-next');
  var verseBody = document.querySelector('.verse-body');
  var startOfYear = new Date(new Date().getFullYear(), 0, 0);
  var dayOfYear = Math.floor((Date.now() - startOfYear.getTime()) / 86400000);
  var verseIndex = dayOfYear % verses.length;

  function showVerse(i) {
    if (!verseText || !verseRef) return;
    var apply = function () {
      verseText.textContent = verses[i].t;
      verseRef.textContent = verses[i].r;
      if (verseBody) verseBody.classList.remove('trocando');
    };
    if (verseBody && !reduceMotion) {
      verseBody.classList.add('trocando');
      setTimeout(apply, 280);
    } else { apply(); }
  }
  showVerse(verseIndex);
  if (verseNext) {
    verseNext.addEventListener('click', function () {
      verseIndex = (verseIndex + 1) % verses.length;
      showVerse(verseIndex);
    });
  }

  /* ===== FAQ ===== */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var ob = other.querySelector('.faq-q');
        var op = other.querySelector('.faq-a');
        if (ob) ob.setAttribute('aria-expanded', 'false');
        if (op) op.style.maxHeight = '0px';
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
  window.addEventListener('resize', function () {
    faqItems.forEach(function (item) {
      if (!item.classList.contains('open')) return;
      var panel = item.querySelector('.faq-a');
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });

  /* ===== Formulário de contato ===== */
  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  var whatsappButton = document.getElementById('enviar-whatsapp');
  var assuntoEl = document.getElementById('assunto');
  var msgEl = document.getElementById('mensagem');
  var msgCount = document.getElementById('msg-count');

  if (msgEl && msgCount) {
    var updateCount = function () { msgCount.textContent = msgEl.value.length + ' / 1200'; };
    msgEl.addEventListener('input', updateCount);
    updateCount();
  }

  var campos = [
    { id: 'nome', erro: 'erro-nome', mensagem: 'Por favor, informe seu nome.', valido: function (v) { return v.trim().length >= 2; } },
    { id: 'email', erro: 'erro-email', mensagem: 'Informe um e-mail válido.', valido: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
    { id: 'mensagem', erro: 'erro-mensagem', mensagem: 'Escreva sua mensagem.', valido: function (v) { return v.trim().length >= 3; } }
  ];

  function validarFormulario() {
    var valido = true;
    var primeiroInvalido = null;
    campos.forEach(function (campo) {
      var input = document.getElementById(campo.id);
      var erro = document.getElementById(campo.erro);
      if (!input || !erro) return;
      if (!campo.valido(input.value)) {
        erro.textContent = campo.mensagem;
        input.classList.add('invalido');
        input.setAttribute('aria-invalid', 'true');
        if (!primeiroInvalido) primeiroInvalido = input;
        valido = false;
      } else {
        erro.textContent = '';
        input.classList.remove('invalido');
        input.removeAttribute('aria-invalid');
      }
    });
    if (primeiroInvalido) primeiroInvalido.focus();
    return valido;
  }

  function limparStatus() {
    if (!formStatus) return;
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  }

  function dadosDoFormulario() {
    return {
      nome: document.getElementById('nome').value.trim(),
      email: document.getElementById('email').value.trim(),
      assunto: assuntoEl ? assuntoEl.value : 'Informações gerais',
      mensagem: msgEl ? msgEl.value.trim() : ''
    };
  }

  campos.forEach(function (campo) {
    var input = document.getElementById(campo.id);
    if (!input) return;
    input.addEventListener('input', function () {
      if (input.classList.contains('invalido') && campo.valido(input.value)) {
        var erro = document.getElementById(campo.erro);
        if (erro) erro.textContent = '';
        input.classList.remove('invalido');
        input.removeAttribute('aria-invalid');
      }
    });
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      limparStatus();
      if (!validarFormulario()) {
        formStatus.textContent = 'Confira os campos destacados.';
        formStatus.classList.add('erro');
        return;
      }
      var d = dadosDoFormulario();
      var assunto = d.assunto + ' — ' + d.nome + ' (site)';
      var corpo = 'Nome: ' + d.nome + '\nE-mail: ' + d.email + '\nAssunto: ' + d.assunto + '\n\n' + d.mensagem;
      var link = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
      formStatus.textContent = 'Abrindo seu aplicativo de e-mail...';
      formStatus.classList.add('ok');
      window.location.href = link;
      setTimeout(function () {
        if (formStatus.classList.contains('ok')) {
          formStatus.textContent = 'Se o e-mail não abrir, use o botão “Enviar pelo WhatsApp”.';
        }
      }, 2600);
    });
  }

  if (whatsappButton) {
    whatsappButton.addEventListener('click', function () {
      limparStatus();
      if (!validarFormulario()) {
        formStatus.textContent = 'Confira os campos destacados.';
        formStatus.classList.add('erro');
        return;
      }
      var d = dadosDoFormulario();
      var texto = 'Olá! Meu nome é ' + d.nome + ' (' + d.email + ').\nAssunto: ' + d.assunto + '\n\n' + d.mensagem;
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }

  /* ===== Animações de entrada ===== */
  var revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(function (el) { observer.observe(el); });
  } else {
    revealElements.forEach(function (el) { el.classList.add('visible'); });
  }
  setTimeout(function () {
    revealElements.forEach(function (el) { el.classList.add('visible'); });
  }, 2500);
})();