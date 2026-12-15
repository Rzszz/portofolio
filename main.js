(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Data proyek untuk modal (edit sesuai proyek Anda)
  const projects = [
    { title: 'AI Chat Bot', desc: 'Chatbot sederhana yang dibuat menggunakan Python. Dapat menerima pertanyaan pengguna dan memberi jawaban secara otomatis.', tech: 'Teknologi: Python', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=75' },
    { title: 'Sistem Manajemen Data', desc: 'Aplikasi web dengan fitur tambah, ubah, hapus data serta login pengguna. Ganti deskripsi ini dengan proyek Anda.', tech: 'Teknologi: PHP, Laravel', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=75' },
    { title: 'Landing Page Interaktif', desc: 'Halaman promosi responsif dengan animasi scroll dan antarmuka modern. Ganti deskripsi ini dengan proyek Anda.', tech: 'Teknologi: HTML, CSS, JavaScript', img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=75' }
  ];

  // Tahun footer
  $('#year').textContent = new Date().getFullYear();

  // Progress scroll
  const bar = $('#progress');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu hamburger
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  // Hitung angka statistik
  const counters = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count;
      let n = 0;
      const step = () => {
        n += 1;
        el.textContent = n;
        if (n < end) setTimeout(step, 120);
      };
      step();
      counters.unobserve(el);
    });
  });
  $$('[data-count]').forEach(el => counters.observe(el));

  // Cursor kustom
  if (fine && !reduce) {
    const c = $('#cursor');
    let x = 0, y = 0, tx = 0, ty = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; c.classList.add('on'); });
    document.addEventListener('mouseleave', () => c.classList.remove('on'));
    (function loop() {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      c.style.transform = `translate(${x}px,${y}px)`;
      requestAnimationFrame(loop);
    })();
    $$('a,button,.project').forEach(el => {
      el.addEventListener('mouseenter', () => c.classList.add('big'));
      el.addEventListener('mouseleave', () => c.classList.remove('big'));
    });
  }

  // Tombol magnetik
  if (fine && !reduce) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  // Tilt 3D + spotlight pada kartu proyek
  $$('.project').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      if (fine && !reduce) {
        card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 8}deg)`;
      }
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // Filter proyek
  $$('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      $$('.project').forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
    });
  });

  // Modal proyek
  const modal = $('#modal');
  let lastFocus = null;
  const openModal = id => {
    const p = projects[id];
    if (!p) return;
    lastFocus = document.activeElement;
    $('#mImg').src = p.img;
    $('#mImg').alt = p.title;
    $('#mTitle').textContent = p.title;
    $('#mDesc').textContent = p.desc;
    $('#mTech').textContent = p.tech;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#close').focus();
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  $$('.project').forEach(card => {
    card.addEventListener('click', () => openModal(+card.dataset.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(+card.dataset.id); }
    });
  });
  $('#close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  // Validasi form kontak
  const form = $('#form');
  const rules = {
    name: v => v.trim().length >= 2 || 'Isi nama minimal 2 karakter.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Masukkan alamat email yang valid.',
    msg: v => v.trim().length >= 10 || 'Tulis pesan minimal 10 karakter.'
  };
  const check = id => {
    const input = $('#' + id), label = input.closest('label');
    const res = rules[id](input.value);
    label.classList.toggle('bad', res !== true);
    $('.err', label).textContent = res === true ? '' : res;
    return res === true;
  };
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => check(id)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const valid = Object.keys(rules).map(check).every(Boolean);
    const ok = $('#ok');
    if (!valid) { ok.textContent = ''; return; }
    // Ganti bagian ini dengan layanan pengiriman asli (Formspree, EmailJS, dsb.)
    ok.textContent = 'Pesan terkirim. Terima kasih, saya akan segera membalas.';
    form.reset();
  });
})();
