(() => {
  const people = window.FAMILY_GIFTS || [];
  const $ = (sel, root = document) => root.querySelector(sel);
  const views = [...document.querySelectorAll('.view')];
  const familyGrid = $('#family-grid');
  let audioContext = null, ambience = false, audioSourceStarted = false, toastTimer;

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const placeholder = (name, emoji) => `<div class="gift-placeholder"><span class="placeholder-star">✧</span><span class="placeholder-box"><i></i><b></b></span><span class="placeholder-name">${escapeHtml(name)}</span><small>${emoji} · UN DESEO</small></div>`;

  function showView(id) {
    views.forEach(view => {
      const active = view.id === id;
      view.hidden = !active;
      view.classList.toggle('active', active);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderFamily() {
    familyGrid.innerHTML = people.map((p, index) => `<button class="family-card ${escapeHtml(p.color)}" data-person="${escapeHtml(p.id)}" type="button" style="--i:${index}">
      <span class="card-index">0${index + 1} <i>✳</i></span><span class="avatar-orbit"><span class="avatar">${p.emoji}</span><i class="orbit-star">✦</i></span>
      <span class="family-name">${escapeHtml(p.name)}</span><span class="family-role">${escapeHtml(p.role)}</span>
      <span class="family-card-bottom"><span>VER MIS REGALOS</span><b>↗</b></span>
    </button>`).join('');
    familyGrid.querySelectorAll('[data-person]').forEach(card => card.addEventListener('click', () => openPerson(card.dataset.person)));
  }

  function openPerson(id) {
    const person = people.find(p => p.id === id);
    if (!person) return;
    $('#person-badge').textContent = person.emoji;
    $('#gifts-title').textContent = `Los deseos de ${person.name}.`;
    $('#gifts-subtitle').textContent = person.gifts.length ? `${person.gifts.length} ${person.gifts.length === 1 ? 'deseo esperando' : 'deseos esperando'} bajo el árbol.` : 'Los Reyes Magos están preparando algo…';
    const grid = $('#gift-grid');
    if (!person.gifts.length) {
      grid.innerHTML = `<div class="empty-letter"><div class="empty-art"><span class="empty-star">✦</span><div class="tiny-tree"><i></i><i></i><i></i><b>✦</b></div><div class="tiny-gift"></div></div><div class="empty-copy"><span class="empty-kicker">PAPELITO PLEGADO · DESEO SECRETO</span><h3>La magia está<br>en camino.</h3><p>Los duendes del taller están preparando algo muy especial para ${escapeHtml(person.name)}. Vuelve pronto para descubrirlo.</p><span class="empty-signoff">Con cariño, los Reyes Magos <b>✦</b></span></div><div class="empty-number">01 <span>— UN DESEO</span></div></div>`;
    } else {
      grid.innerHTML = person.gifts.map((gift, i) => {
        const href = safeUrl(gift.url);
        const media = gift.image ? `<img src="${escapeHtml(gift.image)}" alt="${escapeHtml(gift.name)}" loading="lazy">` : placeholder(gift.name, person.emoji);
        const content = `<div class="gift-image">${media}<span class="gift-link-icon">↗</span></div><div class="gift-info"><div class="gift-info-top"><h3>${escapeHtml(gift.name)}</h3>${gift.price ? `<span class="gift-price">${escapeHtml(gift.price)}</span>` : ''}</div>${gift.description ? `<p>${escapeHtml(gift.description)}</p>` : ''}<span class="gift-link-label">DESCUBRIR REGALO <b>↗</b></span></div>`;
        return href ? `<a class="gift-item" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="--i:${i}" aria-label="Ver ${escapeHtml(gift.name)} en una pestaña nueva">${content}</a>` : `<article class="gift-item gift-no-link" style="--i:${i}">${content}</article>`;
      }).join('');
      grid.querySelectorAll('.gift-image img').forEach(image => image.addEventListener('error', () => {
        image.outerHTML = placeholder(image.alt, person.emoji);
      }, { once: true }));
    }
    showView('regalos');
  }

  function safeUrl(raw) {
    try { const url = new URL(raw, window.location.href); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; }
    catch { return ''; }
  }

  function setCountdown() {
    const now = new Date(), year = now.getFullYear();
    let christmas = new Date(year, 11, 25); if (now >= christmas) christmas = new Date(year + 1, 11, 25);
    const days = Math.ceil((christmas - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    $('#countdown').textContent = days === 0 ? '¡Hoy es Navidad!' : days === 1 ? 'Mañana llega la Navidad' : `Faltan ${days} días para Navidad`;
  }

  function makeSnow() {
    const snow = $('#snow');
    for (let i = 0; i < 32; i++) {
      const flake = document.createElement('i'); flake.className = 'snowflake';
      flake.textContent = i % 4 === 0 ? '✦' : '•';
      flake.style.setProperty('--left', `${Math.random() * 100}%`);
      flake.style.setProperty('--duration', `${11 + Math.random() * 17}s`);
      flake.style.setProperty('--delay', `${-Math.random() * 25}s`);
      flake.style.setProperty('--size', `${5 + Math.random() * 9}px`);
      flake.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
      snow.append(flake);
    }
  }

  $('#open-letter').addEventListener('click', () => showView('familiares'));
  $('#back-family').addEventListener('click', () => showView('familiares'));
  $('#snow-toggle').addEventListener('click', event => {
    const button = event.currentTarget, enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled)); button.setAttribute('aria-label', `${enabled ? 'Desactivar' : 'Activar'} nieve`);
    document.body.classList.toggle('snow-off', !enabled);
  });
  $('#sound-toggle').addEventListener('click', event => {
    const button = event.currentTarget;
    ambience = !ambience; button.setAttribute('aria-pressed', String(ambience));
    button.setAttribute('aria-label', `${ambience ? 'Desactivar' : 'Activar'} sonido ambiente`);
    if (!ambience) { if (audioContext) audioContext.suspend(); return; }
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioSourceStarted) { audioContext.resume(); return; }
      const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
      const data = noiseBuffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.012;
      const source = audioContext.createBufferSource(), filter = audioContext.createBiquadFilter(), gain = audioContext.createGain();
      source.buffer = noiseBuffer; source.loop = true; filter.type = 'lowpass'; filter.frequency.value = 250;
      gain.gain.value = 0.23; source.connect(filter).connect(gain).connect(audioContext.destination); source.start();
      audioSourceStarted = true;
    } catch { showToast('El sonido ambiente no está disponible en este navegador.'); }
  });
  function showToast(message) { const t = $('#toast'); t.textContent = message; t.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('visible'), 3200); }
  renderFamily(); makeSnow(); setCountdown();
})();
