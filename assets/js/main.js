/* =========================================================
   CEFEB Cursos Barreira — Polo CEICB
   Interações da landing page
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- Configuração do formulário ----------------
     O formulário NÃO simula envio. Para ativar:
     1. Crie um endpoint que receba POST JSON
        { nome, telefone, curso, consentimento, origem, enviadoEm }
     2. Defina abaixo a URL e (se necessário) o tipo de integração.
     Enquanto formEndpoint for null, a página orienta o visitante
     a falar com a equipe pelo Instagram oficial.
     ----------------------------------------------------------- */
  var FORM_CONFIG = {
    formEndpoint: null,
    formMethod: 'POST',
    menuBreakpoint: 760
  };

  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('main-nav');
  var form = document.getElementById('lead-form');
  var status = document.getElementById('form-status');
  var yearEl = document.getElementById('ano');

  /* ---------------- Ano do rodapé ---------------- */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Cabeçalho ao rolar ---------------- */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Menu mobile ---------------- */
  function setMenu(open) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    var use = menuToggle.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || menuToggle.contains(e.target)) return;
      setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= FORM_CONFIG.menuBreakpoint && nav.classList.contains('is-open')) {
        setMenu(false);
      }
    });
  }

  /* ---------------- Rola suave respeitando o cabeçalho ---------------- */
  function scrollToTarget(target) {
    if (!target) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var offset = header ? header.offsetHeight + 8 : 8;
    var top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href');
    if (!id || id === '#') return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
    if (history.replaceState) history.replaceState(null, '', id);
  });

  /* ---------------- Pré-seleção do curso de interesse ---------------- */
  var cursoSelect = document.getElementById('curso');

  function preselectCourse(name) {
    if (!cursoSelect || !name) return;
    var found = false;
    Array.prototype.forEach.call(cursoSelect.options, function (opt) {
      if (opt.value && opt.value.toLowerCase().trim() === name.toLowerCase().trim()) {
        cursoSelect.value = opt.value;
        found = true;
      }
    });
    if (!found) {
      Array.prototype.forEach.call(cursoSelect.options, function (opt) {
        if (opt.value && opt.value.toLowerCase().trim() === 'outro curso') {
          cursoSelect.value = opt.value;
        }
      });
    }
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-curso]');
    if (!trigger) return;
    preselectCourse(trigger.getAttribute('data-curso'));
  });

  /* ---------------- Navegação ativa conforme a seção ---------------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('main section[id]')
  );
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.main-nav a[href^="#"]')
  );

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------------- Revelação suave ---------------- */
  var revealTargets = document.querySelectorAll(
    '.course-card, .benefit, .video-card, .about-list li, .contact-card'
  );
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { el.classList.add('is-in'); });
        });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(revealTargets, function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  /* ---------------- Vídeos: um por vez ---------------- */
  var videos = Array.prototype.slice.call(document.querySelectorAll('.video-el'));

  videos.forEach(function (video) {
    video.addEventListener('play', function () {
      videos.forEach(function (other) {
        if (other !== video && !other.paused) other.pause();
      });
    });
    /* erro de carregamento: avisa no próprio cartão, sem quebrar o layout */
    video.addEventListener('error', function () {
      var card = video.closest('.video-card');
      if (!card || card.querySelector('.video-erro')) return;
      var msg = document.createElement('p');
      msg.className = 'video-erro';
      msg.innerHTML = 'Não foi possível carregar este vídeo. ' +
        '<a href="https://www.instagram.com/cefebcursosbarreira/" target="_blank" rel="noopener">Veja no Instagram</a>.';
      card.appendChild(msg);
    });
  });

  /* ---------------- Formulário ---------------- */
  if (!form) return;

  var fields = {
    nome: document.getElementById('nome'),
    telefone: document.getElementById('telefone'),
    curso: document.getElementById('curso'),
    consentimento: document.getElementById('consentimento')
  };

  function setError(name, hasError) {
    var el = fields[name];
    var msg = form.querySelector('[data-error-for="' + name + '"]');
    if (el) el.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    if (msg) msg.hidden = !hasError;
    if (el && !hasError) el.removeAttribute('aria-invalid');
  }

  function digitsOnly(v) { return (v || '').replace(/\D+/g, ''); }

  function validate() {
    var ok = true;
    var firstInvalid = null;

    if (!fields.nome || fields.nome.value.trim().length < 3) {
      setError('nome', true); ok = false; firstInvalid = firstInvalid || fields.nome;
    } else { setError('nome', false); }

    if (!fields.telefone || digitsOnly(fields.telefone.value).length < 10) {
      setError('telefone', true); ok = false; firstInvalid = firstInvalid || fields.telefone;
    } else { setError('telefone', false); }

    if (!fields.curso || !fields.curso.value) {
      setError('curso', true); ok = false; firstInvalid = firstInvalid || fields.curso;
    } else { setError('curso', false); }

    if (!fields.consentimento || !fields.consentimento.checked) {
      setError('consentimento', true); ok = false; firstInvalid = firstInvalid || fields.consentimento;
    } else { setError('consentimento', false); }

    if (firstInvalid) firstInvalid.focus({ preventScroll: false });
    return ok;
  }

  /* Máscara simples de telefone brasileiro */
  if (fields.telefone) {
    fields.telefone.addEventListener('input', function () {
      var d = digitsOnly(this.value).slice(0, 11);
      var out = '';
      if (d.length) {
        out = '(' + d.slice(0, 2);
        if (d.length >= 3) {
          var rest = d.slice(2);
          out += ') ' + (rest.length > 8 ? rest.slice(0, 5) : rest.slice(0, 4));
          if (rest.length > (rest.length > 8 ? 5 : 4)) {
            out += '-' + rest.slice(rest.length > 8 ? 5 : 4);
          }
        }
      }
      this.value = out;
    });
  }

  function showStatus(type, html) {
    if (!status) return;
    status.hidden = false;
    status.setAttribute('data-type', type);
    status.innerHTML = html;
  }

  function instagramFallback() {
    return (
      '<strong>Envio automático ainda não configurado.</strong>' +
      'Para não deixar você sem resposta, fale agora com a equipe pelo Instagram oficial ' +
      '<a href="https://www.instagram.com/cefebcursosbarreira/" target="_blank" rel="noopener">@cefebcursosbarreira</a> ' +
      'ou pelo WhatsApp <a href="https://wa.me/5585992723331" target="_blank" rel="noopener">(85) 99272-3331</a>. ' +
      'Seus dados não foram enviados nem armazenados.'
    );
  }

  ['input', 'change'].forEach(function (evt) {
    form.addEventListener(evt, function (e) {
      var name = e.target && e.target.name;
      if (name && fields[name]) setError(name, false);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validate()) {
      showStatus('error', '<strong>Faltou um detalhe.</strong>Confira os campos destacados acima.');
      return;
    }

    if (!FORM_CONFIG.formEndpoint) {
      showStatus('info', instagramFallback());
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalHTML = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }

    var payload = {
      nome: fields.nome.value.trim(),
      telefone: fields.telefone.value.trim(),
      curso: fields.curso.value,
      consentimento: true,
      origem: window.location.href,
      enviadoEm: new Date().toISOString()
    };

    fetch(FORM_CONFIG.formEndpoint, {
      method: FORM_CONFIG.formMethod,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res;
      })
      .then(function () {
        form.reset();
        showStatus(
          'success',
          '<strong>Pedido registrado!</strong>' +
          'A equipe do CEFEB Barreira vai entrar em contato pelos dados informados. ' +
          'Se preferir falar agora, chame no Instagram ' +
          '<a href="https://www.instagram.com/cefebcursosbarreira/" target="_blank" rel="noopener">@cefebcursosbarreira</a>.'
        );
      })
      .catch(function () {
        showStatus('error', '<strong>Não foi possível enviar agora.</strong>' +
          'Tente novamente em instantes ou fale com a equipe pelo Instagram ' +
          '<a href="https://www.instagram.com/cefebcursosbarreira/" target="_blank" rel="noopener">@cefebcursosbarreira</a>.');
      })
      .then(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
        }
      });
  });
})();
