/* ============================================================
   TestPrep Pakistan — Shared Navigation + Utilities
   nav.js — included on every page
   ============================================================ */
(function () {
  'use strict';

  /* ── Header scroll state ── */
  const hdr = document.getElementById('siteHeader');
  if (hdr) {
    const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile nav drawer ── */
  const toggle  = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (toggle && navLinks) {

    /* ── Inject drawer header (logo + close btn) ── */
    const drawerHeader = document.createElement('div');
    drawerHeader.className = 'nav-drawer-header';
    drawerHeader.innerHTML =
      '<div class="nav-drawer-brand">' +
        '<img src="assets/logo-testprep.png" alt="TestPrep Pakistan">' +
        '<span>TestPrep Pakistan</span>' +
      '</div>' +
      '<button class="nav-close-btn" aria-label="Close menu">&#x2715;</button>';
    navLinks.insertBefore(drawerHeader, navLinks.firstChild);

    /* ── Inject Download CTA at bottom of drawer ── */
    const drawerCta = document.createElement('div');
    drawerCta.className = 'nav-drawer-cta';
    drawerCta.innerHTML =
      '<a href="https://play.google.com/store/apps/details?id=com.jbdigitallab.testprep_pakistan" target="_blank" rel="noopener">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 1.51C2.46 1.91 2 2.68 2 3.56v16.88c0 .88.46 1.65 1.18 2.05l.11.06 9.45-9.45v-.22L3.29 3.45l-.11.06zm12.9 12.9l-3.15-3.15-9.45 9.45c.38.21.84.23 1.26.01l11.34-6.31zm1.31-5.28L14.25 6.7 3.3 .51C2.87.29 2.4.31 2.03.52l9.97 9.97 3.15-3.15.24.19-.1-.4zm.58 1.04l-1.34.75.24.24 1.1-.61c.58-.32.58-1.26 0-1.58l-1.1-.62-.24.24 1.34.75c.19.11.19.72 0 .83z"/></svg>' +
        'Download Free on Google Play' +
      '</a>';
    navLinks.appendChild(drawerCta);

    /* ── Backdrop overlay ── */
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    /* ── Open / Close helpers ── */
    function openNav() {
      navLinks.classList.add('open');
      toggle.classList.add('active');
      backdrop.classList.add('show');
      document.body.style.overflow = 'hidden';   /* lock scroll */
    }
    function closeNav() {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      backdrop.classList.remove('show');
      document.body.style.overflow = '';
    }

    /* ── Toggle on hamburger click ── */
    toggle.addEventListener('click', function () {
      navLinks.classList.contains('open') ? closeNav() : openNav();
    });

    /* ── Close on backdrop click ── */
    backdrop.addEventListener('click', closeNav);

    /* ── Close on X button click ── */
    drawerHeader.querySelector('.nav-close-btn').addEventListener('click', closeNav);

    /* ── Close when a nav link is tapped ── */
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });

    /* ── Close on Escape key ── */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ── Scroll Reveal ── */
  const revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('in');
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObs.observe(el);
  });

  /* ── Footer year ── */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

})();