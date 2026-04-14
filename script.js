/* =====================================================
   FACE LINE ESTÉTICA AVANÇADA — script.js
   Vanilla JS — sem dependências
   ===================================================== */

'use strict';

/* ===================== NAVBAR — scroll shadow ===================== */
(function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ===================== HAMBURGER / MENU MOBILE ===================== */
(function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const toggle = (open) => {
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    toggle(!isOpen);
  });

  // Fechar ao clicar em link do menu mobile
  mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__cta').forEach(link => {
    link.addEventListener('click', () => toggle(false));
  });

  // Fechar ao clicar fora
  document.addEventListener('click', (e) => {
    if (hamburger.getAttribute('aria-expanded') === 'true'
        && !hamburger.contains(e.target)
        && !mobileMenu.contains(e.target)) {
      toggle(false);
    }
  });

  // Fechar ao pressionar Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      toggle(false);
      hamburger.focus();
    }
  });
})();

/* ===================== SMOOTH SCROLL COM OFFSET DA NAVBAR ===================== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbar = document.getElementById('navbar');
      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 12;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
})();

/* ===================== ANIMAÇÕES FADE-UP (IntersectionObserver) ===================== */
(function initFadeUp() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  // Stagger para elementos em grade
  document.querySelectorAll(
    '.beneficios__grid .fade-up, .servicos__grid .fade-up, ' +
    '.resultados__grid .fade-up, .depoimentos__grid .fade-up, ' +
    '.diferenciais__grid .fade-up'
  ).forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = i * 80;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -32px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

/* ===================== FAQ — ACCORDION ===================== */
(function initFaq() {
  const questions = document.querySelectorAll('.faq-item__pergunta');
  if (!questions.length) return;

  questions.forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Fechar todos
      questions.forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const answer = b.nextElementSibling;
        if (answer) answer.hidden = true;
      });

      // Abrir o clicado (se estava fechado)
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        const answer = btn.nextElementSibling;
        if (answer) answer.hidden = false;
      }
    });
  });
})();
