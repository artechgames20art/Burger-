/* ============================================================
   UNIQ BURGER — app
   Vanilla JS. One order for the whole site. One toy per screen.
   ============================================================ */
(function () {
  'use strict';
  const D = window.UNIQ_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const scroller = document.getElementById('scene'); // the real scroll container

  /* ---------------- shared order ---------------- */
  const order = { items: [], get weight() { return this.items.reduce((a, i) => a + i.w, 0); },
                  get price() { return this.items.reduce((a, i) => a + i.price, 0); } };
  function addItem(name, w, price) {
    order.items.push({ name, w, price });
    renderOrder(); toast(`Added ${name}`);
  }
  function renderOrder() {
    const g = Math.round(order.weight);
    $('#navWeight').textContent = g + ' g';
    $('#navPrice').textContent = '$' + order.price.toFixed(2);
    const lines = $('#orderLines');
    if (!order.items.length) {
      lines.innerHTML = '<li style="justify-content:center;opacity:.5;border:none">Empty — go build something tasty.</li>';
    } else {
      lines.innerHTML = order.items.map(i =>
        `<li><span>${i.name}</span><span>${i.w} g · $${i.price.toFixed(2)}</span></li>`).join('');
    }
    $('#orderWeight').textContent = g + ' g';
    $('#orderPrice').textContent = '$' + order.price.toFixed(2);
  }
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1600);
  }

  /* ---------------- nav rail ---------------- */
  const sections = $$('.panel');
  function buildNav() {
    const rail = $('#navRail');
    rail.innerHTML = sections.map(s =>
      `<a class="nav__ticket" href="#${s.id}" data-target="${s.id}">${s.dataset.name}</a>`).join('');
    $$('.nav__ticket', rail).forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); $(`#${a.dataset.target}`).scrollIntoView({ behavior: 'smooth' });
    }));
  }
  function syncNav() {
    const mid = window.innerHeight / 2;
    let active = sections[0].id;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= mid) active = s.id; });
    $$('.nav__ticket').forEach(a => a.classList.toggle('active', a.dataset.target === active));
  }
  $('#navOrder').addEventListener('click', () => $('#s-order').scrollIntoView({ behavior: 'smooth' }));
  $('#footerOrder').addEventListener('click', () => $('#s-order').scrollIntoView({ behavior: 'smooth' }));

  /* ---------------- preloader ---------------- */
  function preloader() {
    const el = $('#preloader');
    const logo = $('#preloaderLogo');
    const bun = $$('.preloader__bun');
    const letters = $$('.preloader__letter');
    const word = $('.preloader__word');
    setTimeout(() => bun.forEach(b => b.style.transform = 'scaleX(1)'), 200);
    setTimeout(() => letters.forEach((l, i) => { l.style.transition = 'transform .4s var(--ease),opacity .4s';
      setTimeout(() => { l.style.opacity = 1; l.style.transform = 'none'; }, i * 110); }), 700);
    setTimeout(() => { word.style.transition = 'transform .4s,opacity .4s'; word.style.opacity = 1; word.style.transform = 'none'; }, 1300);
    setTimeout(() => el.classList.add('logo-done'), 1900);
    setTimeout(() => { el.classList.add('fly'); $('#nav').classList.add('show'); }, 2500);
    setTimeout(() => { el.classList.add('hide'); }, 3000);
  }

  /* ---------------- 1. combos ---------------- */
  function combos() {
    const wrap = $('#combo'); const list = D.combos; let i = 0;
    const name = $('#comboName'), food = $('#comboFood'), weight = $('#comboWeight'),
          line = $('#comboLine'), price = $('#comboPrice'), bg = $('#comboBg'), dots = $('#comboDots');
    dots.innerHTML = list.map((_, k) => `<span class="combo__dot${k === 0 ? ' active' : ''}"></span>`).join('');
    function show(n) {
      i = (n + list.length) % list.length;
      wrap.classList.add('swap');
      setTimeout(() => {
        const c = list[i];
        document.documentElement.style.setProperty('--accent', c.color);
        bg.style.backgroundImage = `url(${c.bg})`;
        name.textContent = c.name; food.textContent = c.food;
        weight.textContent = c.weight + ' g'; line.textContent = c.line; price.textContent = '$' + c.price.toFixed(2);
        $$('.combo__dot').forEach((d, k) => d.classList.toggle('active', k === i));
        wrap.classList.remove('swap');
      }, 260);
    }
    $('#comboPrev').onclick = () => show(i - 1);
    $('#comboNext').onclick = () => show(i + 1);
    $('#comboAdd').onclick = () => { const c = list[i]; addItem(c.name + ' combo', c.weight, c.price); };
    // drag / swipe
    let sx = 0, dragging = false;
    wrap.addEventListener('pointerdown', e => { dragging = true; sx = e.clientX; });
    window.addEventListener('pointerup', e => {
      if (!dragging) return; dragging = false;
      const dx = e.clientX - sx; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    });
    show(0);
  }

  /* ---------------- 2. burger ---------------- */
  function burger() {
    const stack = $('#burgerStack'), listEl = $('#burgerList'); const layers = D.burgerLayers;
    stack.innerHTML = layers.map((l, k) =>
      `<div class="burger__layer${k === 0 || k === layers.length - 1 ? ' burger__layer--bun' : ''}${k === layers.length - 1 ? ' burger__layer--top' : ''}"
        style="--w:${60 + l.w * 0.6}px;--h:${l.h}px;--c:${l.c}" data-k="${k}"></div>`).join('');
    listEl.innerHTML = layers.map((l, k) =>
      `<div class="burger__item" data-k="${k}">${l.name}<b>${l.line}</b></div>`).join('');
    const layerEls = $$('.burger__layer', stack), itemEls = $$('.burger__item', listEl);
    let shown = 0;
    function update(p) {
      const target = Math.round(p * (layers.length - 1)) + 1;
      for (let k = 0; k < layers.length; k++) {
        const on = k < target;
        layerEls[k].classList.toggle('in', on);
        itemEls[k].classList.toggle('in', on);
      }
      const w = layers.slice(0, target).reduce((a, l) => a + l.w, 0);
      $('#burgerWeight').innerHTML = w + '<small>g</small>';
      shown = target;
      $('#burgerAdd').classList.toggle('show', shown === layers.length);
    }
    function progress() {
      const sec = $('#s-burger'); const r = sec.getBoundingClientRect();
      const scrollable = sec.offsetHeight - window.innerHeight;
      const sc = Math.min(Math.max(-r.top, 0), scrollable);
      update(scrollable > 0 ? sc / scrollable : 0);
    }
    $('#burgerAdd').onclick = () => {
      const w = layers.reduce((a, l) => a + l.w, 0);
      addItem('Uniq burger (11 layers)', w, 11.9);
    };
    scroller.addEventListener('scroll', progress, { passive: true });
    update(0);
  }

  /* ---------------- 3. menu book ---------------- */
  function menu() {
    const dishes = [
      { e: '🍔', n: 'Classic', p: 7.9 }, { e: '🍟', n: 'Fries', p: 3.9 },
      { e: '🍗', n: 'Crunch', p: 9.9 }, { e: '🍕', n: 'Pizza', p: 11.9 },
      { e: '🥗', n: 'Garden', p: 8.9 }, { e: '🍩', n: 'Donut', p: 2.4 }
    ];
    const left = $('#bookLeft'), right = $('#bookRight'), prog = $('#menuProgress');
    let p = 0, added = new Set();
    function paint() {
      const a = dishes[Math.floor(p * dishes.length) % dishes.length];
      const b = dishes[(Math.floor(p * dishes.length) + 1) % dishes.length];
      left.innerHTML = pageHTML(a); right.innerHTML = pageHTML(b);
      const ra = right; ra.style.transform = `rotateY(${-p * 160}deg)`;
      prog.style.setProperty('--p', (p * 100) + '%');
      $$('.book__dish', left).forEach(d => bindStamp(d, a));
      $$('.book__dish', right).forEach(d => bindStamp(d, b));
    }
    function pageHTML(d) {
      return `<div class="book__dish" data-name="${d.n}" data-w="${d.e === '🍔' ? 540 : 200}" data-p="${d.p}">${d.e}</div>
              <div class="book__dishname">${d.n}</div><div class="book__price">$${d.p.toFixed(2)}</div>
              <div class="book__stamp">ADDED</div>`;
    }
    function bindStamp(el, d) {
      el.onclick = () => {
        const st = el.parentElement.querySelector('.book__stamp');
        if (st.classList.contains('on')) return;
        st.classList.add('on'); addItem(d.n, Number(d.w) || 200, d.p);
      };
    }
    function progress() {
      const sec = $('#s-menu'); const r = sec.getBoundingClientRect();
      const scrollable = sec.offsetHeight - window.innerHeight;
      const sc = Math.min(Math.max(-r.top, 0), scrollable);
      p = scrollable > 0 ? sc / scrollable : 0; paint();
    }
    scroller.addEventListener('scroll', progress, { passive: true });
    paint();
  }

  /* ---------------- 4. range ---------------- */
  function range() {
    const tabs = $('#rangeTabs'), wall = $('#rangeWall'), cards = $('#rangeCards');
    const kinds = Object.keys(D.range);
    function show(kind) {
      const data = D.range[kind];
      document.documentElement.style.setProperty('--accent', data.color);
      wall.style.backgroundColor = data.color;
      tabs.innerHTML = kinds.map(k => `<button class="range__tab${k === kind ? ' active' : ''}" data-k="${k}">${k}</button>`).join('');
      $$('.range__tab', tabs).forEach(b => b.onclick = () => show(b.dataset.k));
      const items = data.items;
      cards.innerHTML = items.map((it, k) =>
        `<div class="range__card${it.big ? ' big' : ''}" data-name="${it.name}" data-w="${it.w}" data-p="${it.price}" style="transition-delay:${k * 60}ms">
           <h4>${it.name}</h4><div class="meta"><span>${it.w} g</span><span>$${it.price.toFixed(2)}</span></div></div>`).join('');
      requestAnimationFrame(() => $$('.range__card', cards).forEach(c => c.classList.add('in')));
      $$('.range__card', cards).forEach(c => c.onclick = () => {
        c.classList.add('fly'); setTimeout(() => c.classList.remove('fly'), 600);
        addItem(c.dataset.name, Number(c.dataset.w), Number(c.dataset.p));
      });
    }
    show(kinds[0]);
  }

  /* ---------------- 5. scale ---------------- */
  function scale() {
    const tray = $('#scaleTray'), pile = $('#scalePile'), needle = $('#scaleNeedle'),
          wEl = $('#scaleWeight'), pEl = $('#scalePrice'), comboEl = $('#scaleCombo');
    tray.innerHTML = D.scaleItems.map(it =>
      `<button class="scale__food" data-id="${it.id}"><span class="e">${it.emoji}</span><small>${it.name}</small></button>`).join('');
    let pileArr = [];
    function render() {
      const w = pileArr.reduce((a, i) => a + i.w, 0);
      const pr = pileArr.reduce((a, i) => a + i.price, 0);
      wEl.textContent = w + ' g'; pEl.textContent = '$' + pr.toFixed(2);
      needle.style.transform = `rotate(${-90 + Math.min(w / 2000, 1) * 180}deg)`;
      pile.innerHTML = pileArr.map(i => `<span>${i.emoji}</span>`).join('');
      // combo detection
      const ids = pileArr.map(i => i.id).sort();
      const found = D.scaleCombos.find(c => {
        const m = [...c.match].sort();
        return m.length === ids.length && m.every((x, k) => x === ids[k]);
      });
      comboEl.textContent = found ? `🎉 That's ${found.name}! Saved $${(pr - found.price).toFixed(2)}` : '';
    }
    $$('.scale__food', tray).forEach(b => b.onclick = () => {
      const it = D.scaleItems.find(x => x.id === b.dataset.id);
      pileArr.push({ ...it }); render();
    });
    $('#scaleClear').onclick = () => { pileArr = []; render(); };
    $('#scaleAdd').onclick = () => {
      if (!pileArr.length) return;
      pileArr.forEach(i => addItem(i.name, i.w, i.price));
      pileArr = []; render();
    };
    render();
  }

  /* ---------------- 6. pizza ---------------- */
  function pizza() {
    const wheel = $('#pizzaWheel'), base = $('#pizzaBase'), slice = $('#pizzaSlice'),
          cheese = $('#pizzaCheese'), topsWrap = $('#pizzaToppings'), lenEl = $('#cheeseLen');
    let rot = 0, dragging = false, lastX = 0, topping = D.pizzaToppings[0];
    function scatter() {
      $$('.pizza__topping', base).forEach(e => e.remove());
      const N = 10;
      for (let k = 0; k < N; k++) {
        const ang = (k / N) * Math.PI * 2;
        const rad = 18 + Math.random() * 22; // % from center
        const x = 50 + Math.cos(ang) * rad, y = 50 + Math.sin(ang) * rad;
        const t = document.createElement('div');
        t.className = 'pizza__topping'; t.style.setProperty('--tc', topping.dots);
        t.style.left = x + '%'; t.style.top = y + '%'; base.appendChild(t);
      }
    }
    topsWrap.innerHTML = D.pizzaToppings.map((t, k) =>
      `<button class="pizza__top${k === 0 ? ' active' : ''}" data-id="${t.id}">${t.name}</button>`).join('');
    $$('.pizza__top', topsWrap).forEach(b => b.onclick = () => {
      topping = D.pizzaToppings.find(t => t.id === b.dataset.id);
      $$('.pizza__top').forEach(x => x.classList.toggle('active', x === b));
      scatter();
    });
    // spin
    wheel.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; wheel.setPointerCapture(e.pointerId); });
    wheel.addEventListener('pointermove', e => {
      if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; rot += dx * 0.8; wheel.style.transform = `rotate(${rot}deg)`;
    });
    wheel.addEventListener('pointerup', () => dragging = false);
    wheel.addEventListener('pointercancel', () => dragging = false);
    // scroll pulls slice + stretches cheese
    function progress() {
      const sec = $('#s-pizza'); const r = sec.getBoundingClientRect();
      const scrollable = sec.offsetHeight - window.innerHeight;
      const sc = Math.min(Math.max(-r.top, 0), scrollable);
      const p = scrollable > 0 ? sc / scrollable : 0;
      const deg = p * 60; // -0..60
      slice.style.transform = `rotate(${-deg}deg) translateY(${p * 60}px)`;
      cheese.style.width = (p * 180) + 'px';
      cheese.style.transform = `translateY(-50%) rotate(${deg}deg)`;
      lenEl.textContent = Math.round(p * 42);
    }
    scroller.addEventListener('scroll', progress, { passive: true });
    scatter(); progress();
  }

  /* ---------------- 7. offers ---------------- */
  function offers() {
    const stack = $('#offerStack'), dots = $('#offerDots'); const list = D.offers;
    stack.innerHTML = list.map((o, k) =>
      `<div class="offer${k === 0 ? ' show' : ''}" data-k="${k}" style="background-image:url(${o.bg})">
         <div class="offer__half offer__half--l" style="background-image:url(${o.bg})"></div>
         <div class="offer__half offer__half--r" style="background-image:url(${o.bg})"></div>
         <div class="offer__inner" style="color:${o.color === '#1f6feb' || o.color === '#2fae4e' ? '#fff' : '#fff'}">
           <div class="offer__title" style="color:${o.color}">${o.title}</div>
           <div class="offer__sub">${o.sub}</div>
           <div class="offer__price">${o.price}</div>
         </div></div>`).join('');
    dots.innerHTML = list.map((_, k) => `<span class="offers__dot${k === 0 ? ' active' : ''}" data-k="${k}"></span>`).join('');
    const els = $$('.offer', stack);
    let i = 0, timer;
    function show(n) {
      const prev = i; i = (n + list.length) % list.length;
      // tear the current one
      els[prev].classList.add('tear');
      setTimeout(() => {
        els.forEach((e, k) => e.style.opacity = k === i ? 1 : (k < i ? 0 : 0));
        els[prev].classList.remove('tear');
        els.forEach((e, k) => e.style.display = k === i ? 'flex' : 'none');
        $$('.offers__dot').forEach((d, k) => d.classList.toggle('active', k === i));
      }, 500);
    }
    function auto() { timer = setInterval(() => show(i + 1), 3500); }
    function restart() { clearInterval(timer); auto(); }
    $('#offerPrev').onclick = () => { show(i - 1); restart(); };
    $('#offerNext').onclick = () => { show(i + 1); restart(); };
    $$('.offers__dot', dots).forEach(d => d.onclick = () => { show(Number(d.dataset.k)); restart(); });
    // swipe
    let sx = 0, drag = false;
    stack.addEventListener('pointerdown', e => { drag = true; sx = e.clientX; });
    window.addEventListener('pointerup', e => {
      if (!drag) return; drag = false; const dx = e.clientX - sx;
      if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); restart(); }
    });
    els.forEach(e => e.style.display = 'none'); els[0].style.display = 'flex';
    auto();
  }

  /* ---------------- 8. photo blocks ---------------- */
  function photoBlocks() {
    const grid = $('#blocksGrid'), caption = $('#blocksCaption'), thumbs = $('#blocksThumbs');
    const N = 8 * 6;
    function paint(photo) {
      grid.innerHTML = '';
      for (let k = 0; k < N; k++) {
        const col = k % 8, row = Math.floor(k / 8);
        const x = (col / 7) * 100, y = (row / 5) * 100;
        const cell = document.createElement('div');
        cell.className = 'blocks__cell';
        cell.style.backgroundImage = `url(${photo.img})`;
        cell.style.setProperty('--x', x + '%');
        cell.style.setProperty('--y', y + '%');
        cell.onclick = () => {
          cell.classList.remove('flip'); void cell.offsetWidth; cell.classList.add('flip');
          // tapping a block switches the whole wall to the next photo
          const idx = (D.photos.indexOf(photo) + 1) % D.photos.length;
          paint(D.photos[idx]);
        };
        grid.appendChild(cell);
      }
      caption.innerHTML = `<b>${photo.dish}</b> — ${photo.caption}`;
      thumbs.innerHTML = D.photos.map(p =>
        `<div class="blocks__thumb${p === photo ? ' active' : ''}" style="background-image:url(${p.img})" data-id="${p.id}"></div>`).join('');
      $$('.blocks__thumb', thumbs).forEach(t => t.onclick = () =>
        paint(D.photos.find(p => p.id === t.dataset.id)));
    }
    paint(D.photos[0]);
  }

  /* ---------------- 9. order + packing ---------------- */
  function orderSection() {
    const form = $('#orderForm'), packing = $('#packing');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#fName').value || 'Friend';
      const num = 'UQ-' + Math.floor(1000 + Math.random() * 9000);
      packing.classList.add('on');
      $('#packSticker').textContent = num;
      const slip = $('#packSlip');
      const lines = order.items.length
        ? order.items.map(i => `${i.name} · ${i.w}g`).join('<br>')
        : 'Just a smile today.';
      slip.innerHTML = `<b>ORDER ${num}</b><br>${name}<br>${lines}<br><b>$${order.price.toFixed(2)}</b>`;
      // tick the slip lines
      $$('#orderLines li').forEach(li => { if (!li.style.justifyContent) li.classList.add('tick'); });
      toast('Packed & sealed — ' + num);
    });
    // dismiss packing on click
    packing.addEventListener('click', () => packing.classList.remove('on'));
  }

  /* ---------------- 10. footer playground ---------------- */
  function footer() {
    const cv = $('#footerCanvas'); const ctx = cv.getContext('2d');
    let W, H, bits = [];
    function resize() { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; }
    function spawn() {
      bits = D.footerFood.map(f => ({
        f, x: Math.random() * W, y: -40 - Math.random() * H, vx: (Math.random() - .5) * 2,
        vy: 0, r: 26 + Math.random() * 18, rot: Math.random() * 6, vr: (Math.random() - .5) * .2
      }));
    }
    const mouse = { x: -999, y: -999 };
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.addEventListener('pointerleave', () => { mouse.x = -999; mouse.y = -999; });
    function step() {
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      bits.forEach(b => {
        b.vy += 0.35; b.y += b.vy; b.x += b.vx; b.rot += b.vr;
        const floor = H - b.r - 14;
        if (b.y > floor) { b.y = floor; b.vy *= -0.55; b.vx *= 0.96; }
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.7; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.7; }
        // knock about
        const dx = b.x - mouse.x, dy = b.y - mouse.y, dist = Math.hypot(dx, dy);
        if (dist < b.r + 30) { const f = (b.r + 30 - dist) / (b.r + 30) * 4;
          b.vx += (dx / (dist || 1)) * f; b.vy += (dy / (dist || 1)) * f; }
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        ctx.font = b.r + 'px serif'; ctx.fillText(b.f, 0, 0); ctx.restore();
      });
      requestAnimationFrame(step);
    }
    const ro = new ResizeObserver(resize); ro.observe(cv);
    resize(); spawn(); step();
    window.addEventListener('resize', () => { resize(); });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    buildNav(); renderOrder();
    // each section initialises independently so one failure can't block the rest
    [combos, burger, menu, range, scale, pizza, offers, photoBlocks, orderSection, footer]
      .forEach(fn => { try { fn(); } catch (e) { console.error('[uniq] ' + fn.name, e); } });
    scroller.addEventListener('scroll', syncNav, { passive: true });
    syncNav();
    preloader();
  }
  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
