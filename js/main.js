/* Parque Vila de Setiba — LP interactivity */
(function () {
  'use strict';

  const CFG = {
    groupLink: 'https://chat.whatsapp.com/IIsUUWMvQCV1AMUmCqEzeL', // temporário — trocar pelo grupo VIP do PVS
    whatsapp: '5527998905368',
    webhookUrl: 'https://n8n.rosenoimoveis.com.br/webhook/pvs-lead',
    pixelId: 'PIXEL_ID_PENDENTE', // criar pixel no Meta Events Manager e atualizar aqui
  };

  // ---------- Sticky nav ----------
  const hero = document.querySelector('.hero');
  const snav = document.querySelector('.snav');
  if (hero && snav && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        snav.classList.toggle('show', !e.isIntersecting);
      });
    }, { rootMargin: '-80px 0px 0px 0px', threshold: 0 });
    io.observe(hero);
  }

  // ---------- Reveal on scroll ----------
  const reveals = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    const rio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          rio.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -80px 0px', threshold: .12 });
    reveals.forEach(el => rio.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  // ---------- Animated counter ----------
  function animateNumber(el) {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const dur = 1800;
    const start = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      el.querySelector('.num').textContent = Math.round(ease(t) * target).toLocaleString('pt-BR');
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const stats = document.querySelectorAll('.stat__n[data-count]');
  if ('IntersectionObserver' in window) {
    const sio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateNumber(e.target);
          sio.unobserve(e.target);
        }
      });
    }, { threshold: .5 });
    stats.forEach(el => sio.observe(el));
  } else {
    stats.forEach(el => { el.querySelector('.num').textContent = el.dataset.count; });
  }

  // ---------- Phone mask ----------
  const phone = document.querySelector('input[name="whatsapp"]');
  if (phone) {
    phone.addEventListener('input', () => {
      let v = phone.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
      else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4,5})(\d{0,4}).*/, '($1) $2-$3');
      else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
      else if (v.length > 0) v = v.replace(/^(\d{0,2}).*/, '($1');
      phone.value = v.trim();
    });
  }

  // ---------- Form submit ----------
  const form = document.querySelector('#cpa-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll('input[required]');
      let ok = true;
      inputs.forEach(i => {
        if (!i.value.trim()) { i.classList.add('err'); ok = false; }
        else i.classList.remove('err');
      });
      if (!ok) return;

      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.classList.add('is-loading');
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.2-8.5"/></svg> Abrindo grupo...';
      btn.disabled = true;

      const eventID = 'lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
      const payload = {
        produto: 'parque-vila-de-setiba',
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        whatsapp: form.whatsapp.value.trim(),
        ts: new Date().toISOString(),
        event_id: eventID,
      };

      // Meta Pixel
      if (window.fbq) {
        try { window.fbq('track', 'Lead', { content_name: payload.produto }, { eventID }); } catch (_) {}
      }
      // Webhook (fire-and-forget)
      try {
        fetch(CFG.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      } catch (_) {}

      setTimeout(() => {
        // For demo we just show success state. Real LP would redirect.
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg> Pronto! Redirecionando...';
        window.location.href = CFG.groupLink;
      }, 800);
    });
  }

  // ---------- Smooth scroll for tipo CTAs ----------
  document.querySelectorAll('[data-scroll-to]').forEach(el => {
    el.addEventListener('click', e => {
      const target = document.querySelector(el.dataset.scrollTo);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const firstInput = target.querySelector('input');
        if (firstInput) setTimeout(() => firstInput.focus({ preventScroll: true }), 600);
      }
    });
  });

  // ---------- WhatsApp links ----------
  document.querySelectorAll('[data-wa]').forEach(el => {
    const msg = encodeURIComponent('Olá! Tenho interesse no Parque Vila de Setiba. Pode me passar mais informações?');
    el.href = `https://wa.me/${CFG.whatsapp}?text=${msg}`;
    el.target = '_blank';
    el.rel = 'noopener';
  });
})();
