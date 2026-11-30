/* =====================================================================
   DIVINE CONSTRUCTION & SERVICES – shared header, footer and scripts.
   Content (phone numbers, projects, government works, blog, team,
   reviews, packages, home slides) lives in the /content/*.json files
   and is edited from the admin panel at /admin.
   ===================================================================== */
const DEFAULTS = {
  whatsapp: "918575357671",
  phone1: "+917005941195", phone2: "+918575357671",
  email: "divineconstructionservice@gmail.com",
  address: "Briddhanagar, Agartala, Tripura – 799035",
  hours: "Mon – Sat · 10:00 AM – 8:00 PM",
  facebook: "https://facebook.com/", instagram: "https://instagram.com/", youtube: "https://youtube.com/",
  founder_name: "Bishal Roy",founder_title: "Founder & CEO", founder_photo: "assets/founder.jpg",
  director_name: "Mistu Das", director_title: "Director", director_photo: "assets/director.jpg"
};
let SITE = { ...DEFAULTS };
const waUrl = t => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const prettyPhone = p => { const d = String(p).replace(/\D/g, '').slice(-10); return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : p; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const loadJSON = async name => { try { const r = await fetch(`content/${name}.json`, { cache: 'no-cache' }); return r.ok ? await r.json() : null; } catch { return null; } };

const PAGES = [
  ["services.html", "Services", "সেবা"],
  ["earthwork.html", "Earthwork & roads", "মাটি ও রাস্তা"],
  ["projects.html", "Projects", "প্রকল্প"],
  ["govt-projects.html", "Govt. projects", "সরকারি কাজ"],
  ["about.html", "About", "আমাদের কথা"],
  ["blog.html", "Blog", "ব্লগ"],
  ["contact.html", "Contact", "যোগাযোগ"]
];
const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

/* ---------------- header ---------------- */
function renderHeader() {
  const H = document.getElementById('site-header');
  if (!H) return;
  H.outerHTML = `
<header id="top">
  <div class="wrap nav">
    <a href="index.html" class="logo-img"><img src="assets/logo-hd-light-bg.png" alt="Divine Construction &amp; Services"></a>
    <nav class="menu" id="menu">
      ${PAGES.map(([u, en, bn]) => `<a href="${u}" class="${u === here ? 'active' : ''}" data-en="${en}" data-bn="${bn}">${en}</a>`).join('')}
    </nav>
    <div class="nav-cta">
      <button class="lang" id="lang" aria-label="Switch language">বাংলা</button>
      <div class="consult">
        <button class="btn dark consult-btn" id="consultBtn" aria-expanded="false" aria-haspopup="true"><span class="lbl-long" data-en="Free consultation" data-bn="ফ্রি পরামর্শ">Free consultation</span><span class="lbl-short" data-en="Consult" data-bn="পরামর্শ">Consult</span> <span class="caret">▾</span></button>
        <div class="consult-menu" id="consultMenu">
          <a href="tel:${esc(SITE.phone1)}"><b data-en="Call an expert" data-bn="এক্সপার্টকে ফোন করুন">Call an expert</b><small>${prettyPhone(SITE.phone1)}</small></a>
          <a href="${waUrl("Hello Divine Construction, I'd like a free consultation for my project.")}" target="_blank" rel="noopener"><b data-en="Chat on WhatsApp" data-bn="হোয়াটসঅ্যাপে কথা বলুন">Chat on WhatsApp</b><small data-en="Send photos and location" data-bn="ছবি ও লোকেশন পাঠান">Send photos and location</small></a>
          <a href="contact.html#form"><b data-en="Book a site visit" data-bn="সাইট ভিজিট বুক করুন">Book a site visit</b><small data-en="Free within Agartala" data-bn="আগরতলায় ফ্রি">Free within Agartala</small></a>
          <a href="services.html#packages"><b data-en="See packages and rates" data-bn="প্যাকেজ ও রেট দেখুন">See packages and rates</b><small data-en="Per sq.ft house packages" data-bn="প্রতি বর্গফুট প্যাকেজ">Per sq.ft house packages</small></a>
        </div>
      </div>
      <button class="burger" id="burger" aria-label="Open menu">☰</button>
    </div>
  </div>
</header>`;
}

/* ---------------- CTA band + footer + floating buttons ---------------- */
function renderFooter() {
  const F = document.getElementById('site-footer');
  if (!F) return;
  const showCta = document.body.dataset.cta !== 'no';
  F.outerHTML = `
${showCta ? `<section class="cta-band"><div class="wrap">
  <div><h2 data-en="Planning a project? Let's talk." data-bn="কাজের পরিকল্পনা করছেন? কথা বলুন।">Planning a project? Let's talk.</h2>
  <p data-en="Free site visit and quotation within 48 hours." data-bn="ফ্রি সাইট ভিজিট ও ৪৮ ঘণ্টার মধ্যে কোটেশন।">Free site visit and quotation within 48 hours.</p></div>
  <div class="acts"><a class="btn solid" href="tel:${esc(SITE.phone1)}">Call ${prettyPhone(SITE.phone1)}</a><a class="btn" href="${waUrl("Hello Divine Construction, I'd like a free site visit.")}" target="_blank" rel="noopener">WhatsApp us →</a></div>
</div></section>` : ''}
<footer>
  <div class="wrap foot-top">
    <div>
      <img class="foot-logo" src="assets/logo-hd-dark-bg.png" alt="Divine Construction &amp; Services" style="margin-bottom:18px">
      <p>Construction, earthwork, roads, piling, interiors and building material supply across Tripura. Enlisted government contractor.</p>
      <div class="leaders">${['founder', 'director'].map(k => SITE[k + '_photo'] ? `<div class="founder">
        <img src="${esc(SITE[k + '_photo'])}" alt="${esc(SITE[k + '_name'] || SITE[k + '_title'])}, ${esc(SITE[k + '_title'])}" loading="lazy">
        <div>${SITE[k + '_name'] ? `<b>${esc(SITE[k + '_name'])}</b>` : ''}<small>${esc(SITE[k + '_title'])}</small><span>Divine Construction &amp; Services</span></div>
      </div>` : '').join('')}</div>
    </div>
    <div><h5>Quick links</h5><ul>
      <li><a href="index.html">Home</a></li>
      ${PAGES.map(([u, en]) => `<li><a href="${u}">${en}</a></li>`).join('')}
    </ul></div>
    <div><h5>Services</h5><ul>
      <li><a href="services.html#turnkey">House construction</a></li>
      <li><a href="services.html#interior">Interior design</a></li>
      <li><a href="earthwork.html#filling">Earth cutting and filling</a></li>
      <li><a href="earthwork.html#pond">Pond excavation</a></li>
      <li><a href="earthwork.html#piling">Piling</a></li>
      <li><a href="earthwork.html#road">Road and paver block</a></li>
      <li><a href="earthwork.html#supply">Sand, stone, cement</a></li>
    </ul></div>
    <div><h5>Contact</h5><ul>
      <li><a href="tel:${esc(SITE.phone1)}">${prettyPhone(SITE.phone1)}</a></li>
      <li><a href="tel:${esc(SITE.phone2)}">${prettyPhone(SITE.phone2)}</a> (WhatsApp)</li>
      <li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>
      <li>${esc(SITE.address)}</li>
      <li>${esc(SITE.hours)}</li>
    </ul></div>
  </div>
  <div class="foot-bottom"><div class="wrap" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px">
    <span>© ${new Date().getFullYear()} Divine Construction &amp; Services. All rights reserved.</span>
    <span><a href="${esc(SITE.facebook)}" target="_blank" rel="noopener">Facebook</a> · <a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a> · <a href="${esc(SITE.youtube)}" target="_blank" rel="noopener">YouTube</a></span>
  </div></div>
</footer>
<div class="float">
  <a class="call" href="tel:${esc(SITE.phone1)}" aria-label="Call us"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>
  <a class="wa" href="${waUrl("Hello, I'd like to know more about your services.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5v-.5c-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg></a>
</div>`;
}

/* ---------------- content renderers (data-render="...") ---------------- */
const LAYOUT = ['wide', 'narrow', 'third', 'third', 'third', 'narrow', 'wide'];
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700&q=75';
const limitOf = el => +(el.dataset.limit || 0) || Infinity;
const isDone = s => /complete/i.test(s || '');

const RENDER = {
  slides(el, d) {
    const slides = d?.slides || [];
    if (!slides.length) return;
    el.querySelectorAll('.slide').forEach(s => s.remove());
    const overlay = el.querySelector('.hs-overlay');
    slides.forEach((s, i) => {
      const div = document.createElement('div');
      div.className = 'slide' + (i ? '' : ' on');
      div.style.backgroundImage = `url('${s.image}')`;
      div.dataset.cap = s.caption || '';
      el.insertBefore(div, overlay);
    });
    const dots = document.getElementById('hsDots');
    if (dots) dots.innerHTML = slides.map((_, i) => `<button class="${i ? '' : 'on'}" aria-label="Slide ${i + 1}"></button>`).join('');
    const cap = document.getElementById('hsCap'); if (cap) cap.textContent = slides[0].caption || '';
  },
  projects(el, d) {
    const lb = el.dataset.lightbox !== 'no';
    el.innerHTML = (d?.projects || []).slice(0, limitOf(el)).map((p, i) => `
      <a class="proj ${LAYOUT[i % 7]} rv" data-cat="${esc(p.category)}" ${lb ? `data-lb="${esc(p.description)}" data-type="${esc(p.type)}" data-meta="${esc(p.meta)}"` : 'href="projects.html"'}>
        <div class="img"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></div>
        <div class="meta"><h3>${esc(p.title)}</h3><span>${esc(p.subtitle)}</span></div>
      </a>`).join('');
  },
  'govt-stats'(el, d) {
    el.innerHTML = (d?.stats || []).map(s => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('');
  },
  'govt-cards'(el, d) {
    el.innerHTML = (d?.works || []).filter(w => w.featured).slice(0, limitOf(el)).map(w => {
      const st = isDone(w.status) ? 'done' : 'run';
      return `<div class="gcard rv" data-st="${st}"><div class="img"><img src="${esc(w.image || FALLBACK_IMG)}" alt="${esc(w.name)}" loading="lazy"><span class="pill ${st}">${st === 'done' ? 'Completed' : 'Ongoing'}</span></div><div class="body"><div class="dept">${esc(w.department)}</div><h3>${esc(w.name)}</h3><div class="gmeta"><span>${esc(w.location)}</span><b>${esc(w.value)}</b></div></div></div>`;
    }).join('');
  },
  'govt-table'(el, d) {
    el.innerHTML = (d?.works || []).map((w, i) => {
      const st = isDone(w.status) ? 'done' : 'run';
      return `<tr data-st="${st}"><td>${i + 1}</td><td>${esc(w.name)}</td><td>${esc(w.department)}</td><td>${esc(w.location)}</td><td>${esc(w.value)}</td><td>${esc(w.year)}</td><td><span class="st ${st}">● ${st === 'done' ? 'Completed' : 'Ongoing'}</span></td></tr>`;
    }).join('');
  },
  testimonials(el, d) {
    el.innerHTML = (d?.items || []).slice(0, limitOf(el)).map(t => `<div class="quote rv"><div class="stars">★★★★★</div><p>“${esc(t.quote)}”</p><div class="who">${esc(t.name)}<small>${esc(t.detail)}</small></div></div>`).join('');
  },
  rating(el, d) {
    if (d?.rating) el.innerHTML = `<b>${esc(d.rating)}</b><div>★★★★★<br>${esc(d.rating_note || '')}</div>`;
  },
  team(el, d) {
    el.innerHTML = (d?.members || []).map(m => `<div class="member rv"><div class="avatar">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" style="border-radius:50%">` : esc((m.name || '?').trim()[0])}</div><h4>${esc(m.name)}</h4><span>${esc(m.role)}</span></div>`).join('');
  },
  posts(el, d) {
    el.innerHTML = (d?.posts || []).slice(0, limitOf(el)).map(p => `<a class="post rv" href="blog.html#${esc(p.id)}"><div class="img"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></div><div class="eyebrow">${esc(p.category)} · ${esc(p.read_time)}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`).join('');
  },
  articles(el, d) {
    const md = window.marked ? s => window.marked.parse(s || '') : s => `<p>${esc(s).replace(/\n\n/g, '</p><p>')}</p>`;
    el.innerHTML = (d?.posts || []).map(p => `
      <article class="article" id="${esc(p.id)}">
        <div class="a-img"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></div>
        <div><div class="eyebrow">${esc(p.category)} · ${esc(p.read_time)} read</div><h2>${esc(p.title)}</h2>${md(p.body)}
        <a class="btn dark" data-wa="Question about: ${esc(p.title)}">Ask us about this →</a></div>
      </article>`).join('');
  },
  packages(el, d) {
    el.innerHTML = (d?.packages || []).map(p => `
      <div class="pack ${p.popular ? 'pop' : ''} rv">
        <div class="eyebrow">${esc(p.tier)}</div><h3>${esc(p.name)}</h3>
        <div class="rate">${esc(p.rate)}<small> / sq.ft</small></div>
        <ul>${(p.features || []).map(f => { const [k, ...v] = String(f).split(':'); return v.length ? `<li><b>${esc(k)}:</b>${esc(v.join(':'))}</li>` : `<li>${esc(f)}</li>`; }).join('')}</ul>
        <a class="btn ${p.popular ? 'dark' : ''}" data-wa="${esc(p.tier)} house construction package">Choose ${esc(p.tier)} →</a>
      </div>`).join('');
  },
  'packages-note'(el, d) { if (d?.note) el.textContent = d.note; }
};
const SOURCE = { slides: 'slides', projects: 'projects', 'govt-stats': 'govt', 'govt-cards': 'govt', 'govt-table': 'govt', testimonials: 'testimonials', rating: 'testimonials', team: 'team', posts: 'posts', articles: 'posts', packages: 'packages', 'packages-note': 'packages' };

/* ---------------- behaviours ---------------- */
function initBehaviours() {
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waUrl('Hello Divine Construction, I need: ' + a.dataset.wa + '. Please share details.');
    a.target = '_blank'; a.rel = 'noopener';
  });

  const hdr = document.querySelector('header');
  addEventListener('scroll', () => hdr && hdr.classList.toggle('scrolled', scrollY > 10));
  const menu = document.getElementById('menu'), burger = document.getElementById('burger');
  if (burger) burger.onclick = () => menu.classList.toggle('open');

  const cBtn = document.getElementById('consultBtn');
  if (cBtn) {
    const box = cBtn.parentElement;
    cBtn.onclick = e => { e.stopPropagation(); cBtn.setAttribute('aria-expanded', box.classList.toggle('open')); };
    document.addEventListener('click', e => { if (!box.contains(e.target)) { box.classList.remove('open'); cBtn.setAttribute('aria-expanded', false); } });
    addEventListener('keydown', e => e.key === 'Escape' && box.classList.remove('open'));
  }

  /* hero slider */
  const slides = [...document.querySelectorAll('.slide')];
  if (slides.length) {
    const dots = [...document.querySelectorAll('#hsDots button')], cap = document.getElementById('hsCap');
    let i = 0, timer;
    const go = n => {
      slides[i].classList.remove('on'); dots[i]?.classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on'); dots[i]?.classList.add('on'); if (cap) cap.textContent = slides[i].dataset.cap;
    };
    const start = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); };
    dots.forEach((d, n) => d.onclick = () => { go(n); start(); });
    if (slides.length > 1) start();
  }

  /* reveal on scroll + counters */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(el => {
      const end = +el.dataset.count, dec = +(el.dataset.dec || 0); let t0;
      const tick = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1);
        el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec) + (p === 1 && !dec ? '+' : '');
        if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.unobserve(e.target);
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* filters: <div class="filters" data-target=".item" data-attr="cat"> */
  document.querySelectorAll('.filters[data-target]').forEach(box => {
    box.addEventListener('click', e => {
      const f = e.target.dataset.f; if (!f) return;
      box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === e.target));
      document.querySelectorAll(box.dataset.target).forEach(el =>
        el.classList.toggle('hide', f !== 'all' && !(el.dataset[box.dataset.attr] || '').split(' ').includes(f)));
    });
  });

  /* project lightbox */
  const cards = document.querySelectorAll('[data-lb]');
  if (cards.length) {
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.innerHTML = `<button class="lb-close" aria-label="Close">×</button><div class="lb-box"><div class="img"><img alt=""></div><div class="body"><div class="eyebrow"></div><h3></h3><p class="lb-desc"></p><p class="lb-meta" style="color:var(--ink)"></p><a class="btn dark" target="_blank" rel="noopener">Want something similar? →</a></div></div>`;
    document.body.appendChild(lb);
    const close = () => lb.classList.remove('open');
    lb.onclick = e => { if (e.target === lb || e.target.classList.contains('lb-close')) close(); };
    addEventListener('keydown', e => e.key === 'Escape' && close());
    cards.forEach(c => c.addEventListener('click', () => {
      const d = c.dataset, title = c.querySelector('h3').textContent;
      lb.querySelector('img').src = c.querySelector('img').src.replace(/w=\d+/, 'w=1400');
      lb.querySelector('.eyebrow').textContent = d.type || '';
      lb.querySelector('h3').textContent = title;
      lb.querySelector('.lb-desc').textContent = d.lb;
      lb.querySelector('.lb-meta').textContent = d.meta || '';
      lb.querySelector('.btn').href = waUrl(`Hello Divine Construction, I saw your project "${title}" and want something similar.`);
      lb.classList.add('open');
    }));
  }

  /* language toggle EN / বাংলা (remembered across pages) */
  const lang = document.getElementById('lang');
  if (lang) {
    const apply = bn => {
      lang.textContent = bn ? 'English' : 'বাংলা';
      document.querySelectorAll('[data-en]').forEach(el => el.textContent = bn ? el.dataset.bn : el.dataset.en);
    };
    let bn = localStorage.getItem('lang') === 'bn';
    if (bn) apply(true);
    lang.onclick = () => { bn = !bn; localStorage.setItem('lang', bn ? 'bn' : 'en'); apply(bn); };
  }

  /* contact info blocks filled from settings */
  document.querySelectorAll('[data-site]').forEach(el => {
    const k = el.dataset.site, v = SITE[k]; if (!v) return;
    if (k.startsWith('phone')) { el.href = 'tel:' + v; el.textContent = prettyPhone(v); }
    else if (k === 'email') { el.href = 'mailto:' + v; el.textContent = v; }
    else if (k === 'whatsapp') { el.href = 'https://wa.me/' + v; el.textContent = prettyPhone(v); }
    else el.textContent = v;
  });

  /* enquiry form -> WhatsApp */
  const form = document.getElementById('form');
  if (form) {
    const err = document.getElementById('err');
    form.querySelectorAll('input').forEach(i => i.oninput = () => err.textContent = '');
    form.onsubmit = e => {
      e.preventDefault();
      const v = id => document.getElementById(id).value.trim();
      if (!v('n')) return err.textContent = 'Please enter your name.';
      if (!/^[6-9]\d{9}$/.test(v('p'))) return err.textContent = 'Please enter a valid 10-digit mobile number.';
      const msg = `New enquiry\nName: ${v('n')}\nPhone: ${v('p')}\nService: ${v('s')}\nBudget: ${v('b')}\nLocation: ${v('l')}\nDetails: ${v('m')}`;
      window.open(waUrl(msg), '_blank');
    };
  }

  /* jump to #hash after dynamic content is in place */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

/* ---------------- start ---------------- */
(async () => {
  const settings = await loadJSON('settings');
  if (settings) SITE = { ...DEFAULTS, ...settings };
  renderHeader();
  renderFooter();

  const targets = [...document.querySelectorAll('[data-render]')];
  if (targets.some(t => t.dataset.render === 'articles') && !window.marked) {
    await new Promise(res => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/marked@12/marked.min.js'; s.onload = s.onerror = res; document.head.appendChild(s); });
  }
  const cache = {};
  for (const el of targets) {
    const kind = el.dataset.render, src = SOURCE[kind];
    if (!RENDER[kind]) continue;
    if (!(src in cache)) cache[src] = await loadJSON(src);
    if (cache[src]) RENDER[kind](el, cache[src]);
  }
  initBehaviours();
})();
