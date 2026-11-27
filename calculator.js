/* ==========================================================================
   HUGO (@PRODYUG) — MONOCHROME BLACKOUT ROUTER, 3-SLOT CAROUSEL & QUOTE TABLE
   ========================================================================== */

// CONFIGURE SEU NÚMERO DE WHATSAPP AQUI (DDD + Número, apenas dígitos)
const HUGO_WHATSAPP_NUMBER = '5583991942230';

const pcServices = [
  {
    id: 'formatacao-simples',
    code: '01 · 1h30',
    name: 'Formatação Limpa Express',
    nameEn: 'Clean OS Reinstall Express',
    detail: 'Windows 10/11 limpo + Drivers + Navegadores',
    detailEn: 'Clean Windows 10/11 + Drivers + Browsers',
    price: 60
  },
  {
    id: 'formatacao-backup',
    code: '02 · 2h30',
    name: 'Formatação + Backup Seguro',
    nameEn: 'Reinstall + Safe Backup',
    detail: 'Salvamento completo de arquivos até 100GB',
    detailEn: 'Full file preservation up to 100GB',
    price: 85
  },
  {
    id: 'suporte-anydesk',
    code: '03 · 45min',
    name: 'Suporte Remoto via AnyDesk',
    nameEn: 'Remote Support via AnyDesk',
    detail: 'Remoção de vírus, erros e lentidão pela internet',
    detailEn: 'Malware removal, fixes & speedup online',
    price: 45
  },
  {
    id: 'pacote-office',
    code: '04 · 30min',
    name: 'Pacote Office Completo',
    nameEn: 'Complete Office Suite Setup',
    detail: 'Word, Excel e PowerPoint prontos para uso',
    detailEn: 'Word, Excel & PowerPoint ready to use',
    price: 40
  },
  {
    id: 'otimizacao-gamer',
    code: '05 · 1h',
    name: 'Otimização Gamer & FPS',
    nameEn: 'Gaming & FPS Optimization',
    detail: 'Ajuste de latência, energia e remoção de bloatware',
    detailEn: 'Latency tuning, power plan & debloating',
    price: 50
  },
  {
    id: 'limpeza-desktop',
    code: '06 · 1h30',
    name: 'Limpeza Física + Pasta Térmica (PC)',
    nameEn: 'Deep Cleaning + Thermal Paste (PC)',
    detail: 'Limpeza completa de coolers e troca de pasta térmica',
    detailEn: 'Full fan cleaning & thermal compound swap',
    price: 75
  },
  {
    id: 'limpeza-notebook',
    code: '07 · 2h',
    name: 'Limpeza Preventiva Notebook',
    nameEn: 'Laptop Preventive Cleaning',
    detail: 'Desmontagem cuidadosa e troca de pasta térmica',
    detailEn: 'Careful disassembly & thermal paste refresh',
    price: 90
  },
  {
    id: 'upgrade-ssd-ram',
    code: '08 · 45min',
    name: 'Instalação / Upgrade SSD ou RAM',
    nameEn: 'SSD or RAM Upgrade Install',
    detail: 'Mão de obra de instalação e testes de velocidade',
    detailEn: 'Hardware install & benchmark check',
    price: 50
  }
];

const pcCombos = [
  {
    id: 'combo-turbo',
    name: 'Combo PC Novo de Novo',
    nameEn: 'Fresh PC Turbo Combo',
    description: 'Formatação + Backup + Office + Otimização Gamer',
    descriptionEn: 'Reinstall + Backup + Office + Gaming Boost',
    serviceIds: ['formatacao-backup', 'pacote-office', 'otimizacao-gamer'],
    originalPrice: 175,
    comboPrice: 130,
    style: 'is-white'
  },
  {
    id: 'combo-ressuscita',
    name: 'Combo Ressuscita PC',
    nameEn: 'PC Revival Combo',
    description: 'Limpeza Física + Pasta Térmica + Formatação + Otimização',
    descriptionEn: 'Deep Clean + Thermal Paste + Reinstall + Boost',
    serviceIds: ['limpeza-desktop', 'formatacao-simples', 'otimizacao-gamer'],
    originalPrice: 185,
    comboPrice: 150,
    style: 'is-dark'
  }
];

let currentLang = localStorage.getItem('prodyug_lang') === 'en' ? 'en' : 'pt';
const svcName = (s) => (currentLang === 'en' && s.nameEn ? s.nameEn : s.name);
const svcDetail = (s) => (currentLang === 'en' && s.detailEn ? s.detailEn : s.detail);
const comboName = (c) => (currentLang === 'en' && c.nameEn ? c.nameEn : c.name);
const comboDesc = (c) => (currentLang === 'en' && c.descriptionEn ? c.descriptionEn : c.description);

const selectedServiceIds = new Set();
let activeComboId = null;
let deviceType = 'Desktop';
let modalityType = 'AnyDesk';

function formatBRL(value) {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

/* ==========================================================================
   VIEW ROUTER (Choice -> Portfólio Dev | Orçamentos PC)
   ========================================================================== */
let isTransitioningView = false;

function syncDockLabels() {
  const dockSwitch = document.querySelector('#dock-switch-btn');
  const view = document.body.dataset.view || 'choice';
  if (!dockSwitch) return;
  if (currentLang === 'en') {
    dockSwitch.textContent = view === 'portfolio' ? '⇄ PC Quotes' : '⇄ Portfolio';
  } else {
    dockSwitch.textContent = view === 'portfolio' ? '⇄ Orçamentos' : '⇄ Portfólio';
  }
  dockSwitch.dataset.targetView = view === 'portfolio' ? 'orcamento' : 'portfolio';
}

function applyViewState(target, updateHash) {
  document.body.dataset.view = target;

  document.querySelectorAll('.app-view').forEach((sec) => {
    sec.classList.toggle('is-active', sec.id === `screen-${target}`);
  });

  document.querySelectorAll('[data-env-tab]').forEach((tab) => {
    tab.classList.toggle('is-current', tab.dataset.envTab === target);
  });

  syncDockLabels();

  window.scrollTo({ top: 0, behavior: 'instant' });
  refreshScrollReveal();
  updateScrollProgress();

  if (updateHash) {
    if (target === 'choice') {
      history.pushState({ view: 'choice' }, '', window.location.pathname);
    } else {
      history.pushState({ view: target }, '', `#${target}`);
    }
  }
}

function setActiveView(viewName, updateHash = true) {
  const valid = ['choice', 'orcamento', 'portfolio'];
  const target = valid.includes(viewName) ? viewName : 'choice';

  if (!updateHash || document.body.dataset.view === target) {
    applyViewState(target, updateHash);
    return;
  }

  const curtain = document.querySelector('#view-curtain');
  const label = document.querySelector('#view-curtain-label');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!curtain || reduced || isTransitioningView) {
    applyViewState(target, updateHash);
    return;
  }

  isTransitioningView = true;
  const labels = {
    choice: '// INÍCIO',
    portfolio: '// PORTFÓLIO DEV',
    orcamento: '// PC LAB & ORÇAMENTOS'
  };
  if (label) label.textContent = labels[target] || '// CARREGANDO';

  curtain.classList.remove('is-leaving');
  curtain.classList.add('is-entering');

  setTimeout(() => {
    applyViewState(target, updateHash);
    curtain.classList.remove('is-entering');
    curtain.classList.add('is-leaving');
    setTimeout(() => {
      curtain.classList.remove('is-leaving');
      isTransitioningView = false;
    }, 380);
  }, 290);
}

function initViewRouter() {
  document.querySelectorAll('[data-enter-view]').forEach((trigger) => {
    const go = () => setActiveView(trigger.dataset.enterView, true);
    trigger.addEventListener('click', go);
    if (trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          go();
        }
      });
    }
  });

  document.querySelectorAll('[data-env-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setActiveView(tab.dataset.envTab, true));
  });

  document.querySelectorAll('[data-back-choice]').forEach((btn) => {
    btn.addEventListener('click', () => setActiveView('choice', true));
  });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash === 'orcamento' || hash === 'portfolio') {
      setActiveView(hash, false);
    } else {
      setActiveView('choice', false);
    }
  });

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash === 'orcamento' || initialHash === 'orcamentos') {
    setActiveView('orcamento', false);
  } else if (initialHash === 'portfolio' || initialHash === 'projetos') {
    setActiveView('portfolio', false);
  } else {
    setActiveView('choice', false);
  }
}

/* ==========================================================================
   3-SLOT INTERACTIVE CAROUSEL & LIGHTBOX (PORTFÓLIO)
   ========================================================================== */
function initMonoCarousel() {
  if (!Array.isArray(projects) || !projects.length) return;

  const sidePrev = document.querySelector('#carousel-side-prev');
  const sideNext = document.querySelector('#carousel-side-next');
  const prevTitle = document.querySelector('#side-prev-title');
  const prevDesc = document.querySelector('#side-prev-desc');
  const nextTitle = document.querySelector('#side-next-title');
  const nextDesc = document.querySelector('#side-next-desc');

  const centerCard = document.querySelector('#carousel-center-card');
  const centerImg = document.querySelector('#carousel-center-img');
  const centerVisual = document.querySelector('#carousel-center-visual');
  const centerTitle = document.querySelector('#carousel-center-title');
  const centerDesc = document.querySelector('#carousel-center-desc');
  const centerLive = document.querySelector('#carousel-center-live');
  const centerInspect = document.querySelector('#carousel-center-inspect');

  const modal = document.querySelector('#lightbox-modal');
  const modalTitle = document.querySelector('#lightbox-title');
  const modalImg = document.querySelector('#lightbox-img');
  const modalCount = document.querySelector('#lightbox-count');
  const lbPrev = document.querySelector('#lightbox-prev');
  const lbNext = document.querySelector('#lightbox-next');
  const lbClose = document.querySelector('#lightbox-close');

  let currentIndex = 0;
  let galleryImages = [];
  let galleryIndex = 0;
  const preloadedProjectImages = new Map();

  function preloadProjectImage(index) {
    const project = projects[index];
    const imagePath = (project.images && project.images[0]) || project.image || '';
    if (!imagePath || preloadedProjectImages.has(imagePath)) return;

    const image = new Image();
    image.decoding = 'async';
    image.src = imagePath;
    preloadedProjectImages.set(imagePath, image);
    if (typeof image.decode === 'function') image.decode().catch(() => {});
  }

  function updateLightbox() {
    if (!galleryImages.length) return;
    modalImg.src = galleryImages[galleryIndex];
    modalCount.textContent = `${galleryIndex + 1} / ${galleryImages.length} telas`;
  }

  function openLightbox(project) {
    galleryImages = (project.images && project.images.length) ? project.images : [project.image];
    galleryIndex = 0;
    modalTitle.textContent = `${project.title} — ${project.type}`;
    updateLightbox();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (lbPrev) lbPrev.addEventListener('click', () => {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
  });
  if (lbNext) lbNext.addEventListener('click', () => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    updateLightbox();
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  });

  const dotsHost = document.querySelector('#carousel-dots-row');
  if (dotsHost) {
    dotsHost.innerHTML = projects.map((p, i) => `
      <button type="button" class="carousel-dot ${i === 0 ? 'is-active' : ''}" data-dot-idx="${i}" aria-label="Projeto ${i + 1}: ${p.title}"></button>
    `).join('');
    dotsHost.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.dotIdx);
        renderSlide(idx, idx >= currentIndex ? 'next' : 'prev');
      });
    });
  }

  const stageWrap = document.querySelector('.carousel-stage-wrap');
  const progressFill = document.querySelector('#carousel-progress-fill');
  let autoTimer = null;
  let isHoveringCarousel = false;

  function restartAutoPlay() {
    clearTimeout(autoTimer);
    if (progressFill) {
      progressFill.classList.remove('is-running');
      void progressFill.offsetWidth;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (progressFill && !isHoveringCarousel) {
      progressFill.classList.add('is-running');
    }
    autoTimer = setTimeout(() => {
      const modalOpen = modal && modal.classList.contains('is-open');
      const onPortfolio = document.body.dataset.view === 'portfolio';
      if (!isHoveringCarousel && !document.hidden && !modalOpen && onPortfolio) {
        renderSlide(currentIndex + 1, 'next');
      } else {
        restartAutoPlay();
      }
    }, 5500);
  }

  function renderSlide(idx, direction = null) {
    currentIndex = (idx + projects.length) % projects.length;
    const prevIdx = (currentIndex - 1 + projects.length) % projects.length;
    const nextIdx = (currentIndex + 1) % projects.length;

    const curr = projects[currentIndex];
    const prev = projects[prevIdx];
    const next = projects[nextIdx];

    if (centerCard && direction) {
      centerCard.classList.remove('anim-next', 'anim-prev');
      void centerCard.offsetWidth;
      centerCard.classList.add(direction === 'next' ? 'anim-next' : 'anim-prev');
    }

    if (dotsHost) {
      dotsHost.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('is-active', i === currentIndex);
      });
    }

    if (prevTitle) prevTitle.textContent = prev.title;
    if (prevDesc) prevDesc.textContent = prev.description;
    if (nextTitle) nextTitle.textContent = next.title;
    if (nextDesc) nextDesc.textContent = next.description;

    const thumb = (curr.images && curr.images[0]) || curr.image || '';
    if (centerImg) {
      centerImg.src = thumb;
      centerImg.alt = `Tela do projeto ${curr.title}`;
    }
    preloadProjectImage((currentIndex + 1) % projects.length);
    if (centerTitle) centerTitle.textContent = curr.title;
    if (centerDesc) centerDesc.textContent = curr.description;
    if (centerLive) {
      centerLive.hidden = !curr.url;
      if (curr.url) centerLive.href = curr.url;
    }

    restartAutoPlay();
  }

  if (stageWrap) {
    stageWrap.addEventListener('mouseenter', () => {
      isHoveringCarousel = true;
      clearTimeout(autoTimer);
    });
    stageWrap.addEventListener('mouseleave', () => {
      isHoveringCarousel = false;
      restartAutoPlay();
    });
  }

  if (sidePrev) sidePrev.addEventListener('click', () => renderSlide(currentIndex - 1, 'prev'));
  if (sideNext) sideNext.addEventListener('click', () => renderSlide(currentIndex + 1, 'next'));
  if (centerVisual) centerVisual.addEventListener('click', () => openLightbox(projects[currentIndex]));
  if (centerInspect) centerInspect.addEventListener('click', () => openLightbox(projects[currentIndex]));

  if (centerCard) {
    let touchStartX = null;
    centerCard.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    centerCard.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1, dx < 0 ? 'next' : 'prev');
      }
      touchStartX = null;
    }, { passive: true });
  }

  // Render full projects showcase grid + filters
  const visualGrid = document.querySelector('#projects-visual-grid');
  if (visualGrid) {
    const getCat = (p) => {
      const v = `${p.type || ''} ${p.title || ''}`.toLowerCase();
      if (/e-commerce|ecommerce|loja/.test(v)) return 'commerce';
      if (/educa|estudo|ia|agente/.test(v)) return 'learning';
      return 'system';
    };

    visualGrid.innerHTML = '';
    const cards = projects.map((project) => {
      const thumb = (project.images && project.images[0]) || project.image || '';
      const count = (project.images && project.images.length) || 1;
      const card = document.createElement('article');
      card.className = 'proj-visual-card';
      card.dataset.category = getCat(project);

      card.innerHTML = `
        <div class="proj-visual-thumb" role="button" tabindex="0" aria-label="Ver telas de ${project.title}">
          ${thumb ? `<img src="${thumb}" alt="Preview ${project.title}" loading="lazy">` : ''}
          <span class="proj-screens-pill">${count} ${count > 1 ? 'telas' : 'tela'} ↗</span>
        </div>
        <div class="proj-visual-body">
          <div class="proj-visual-meta">
            <span>${project.type}</span>
            <span>${project.year}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="proj-tech-row">
            ${(project.technologies || []).map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="proj-links-row">
            ${project.url ? `<a href="${project.url}" target="_blank" rel="noreferrer">Abrir projeto ↗</a>` : ''}
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noreferrer" style="color:var(--ink-2)">GitHub ↗</a>` : ''}
          </div>
        </div>
      `;

      const thumbEl = card.querySelector('.proj-visual-thumb');
      thumbEl.addEventListener('click', () => openLightbox(project));
      thumbEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(project);
        }
      });

      visualGrid.appendChild(card);
      return card;
    });

    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        const filter = chip.dataset.filter;
        cards.forEach((c) => {
          c.hidden = filter !== 'all' && c.dataset.category !== filter;
        });
      });
    });
  }

  renderSlide(0);
}

/* ==========================================================================
   ORÇAMENTOS: COMBOS + INVERTED MONOCHROME TABLE + CHECKOUT
   ========================================================================== */
function renderCombos() {
  const host = document.querySelector('#combos-strip');
  if (!host) return;

  host.innerHTML = pcCombos.map((combo) => {
    const isApplied = activeComboId === combo.id;
    return `
      <div class="combo-mono-card ${combo.style} ${isApplied ? 'is-applied' : ''}" data-combo-id="${combo.id}" role="button" tabindex="0">
        <div>
          <h3>${comboName(combo)}</h3>
          <p>${comboDesc(combo)}</p>
        </div>
        <div class="combo-mono-price">
          <s>${formatBRL(combo.originalPrice)}</s>
          <strong>${formatBRL(combo.comboPrice)}</strong>
        </div>
      </div>
    `;
  }).join('');

  host.querySelectorAll('[data-combo-id]').forEach((card) => {
    const apply = () => {
      const combo = pcCombos.find((c) => c.id === card.dataset.comboId);
      if (!combo) return;
      selectedServiceIds.clear();
      combo.serviceIds.forEach((id) => selectedServiceIds.add(id));
      activeComboId = combo.id;
      renderServices();
      renderCombos();
      updateCheckout();
    };
    card.addEventListener('click', apply);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        apply();
      }
    });
  });
}

function renderServices() {
  const table = document.querySelector('#services-mono-table');
  if (!table) return;

  table.innerHTML = pcServices.map((service) => {
    const selected = selectedServiceIds.has(service.id);
    const selectedLabel = currentLang === 'en' ? 'Selected' : 'Selecionado';
    const availLabel = currentLang === 'en' ? 'Available' : 'Disponível';
    return `
      <div class="mono-row ${selected ? 'is-selected' : ''}" data-service-id="${service.id}" role="checkbox" aria-checked="${selected}" tabindex="0">
        <div class="mono-row-col1">
          ${service.code}
          <small>${selected ? selectedLabel : availLabel}</small>
        </div>
        <div class="mono-row-col2">${svcName(service)}</div>
        <div class="mono-row-col3">${svcDetail(service)}</div>
        <div class="mono-row-col4">${formatBRL(service.price)}</div>
      </div>
    `;
  }).join('');

  table.querySelectorAll('.mono-row').forEach((row) => {
    const toggle = () => {
      const id = row.dataset.serviceId;
      activeComboId = null;
      if (selectedServiceIds.has(id)) {
        selectedServiceIds.delete(id);
      } else {
        selectedServiceIds.add(id);
      }
      renderServices();
      renderCombos();
      updateCheckout();
    };
    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

function updateCheckout() {
  const listEl = document.querySelector('#checkout-items');
  const emptyEl = document.querySelector('#checkout-empty');
  const countEl = document.querySelector('#checkout-count');
  const discountRow = document.querySelector('#discount-line');
  const discountVal = document.querySelector('#discount-val');
  const totalEl = document.querySelector('#checkout-total');
  const waBtn = document.querySelector('#btn-checkout-wa');

  const selected = pcServices.filter((s) => selectedServiceIds.has(s.id));
  if (countEl) {
    const itemWord = currentLang === 'en'
      ? (selected.length === 1 ? 'item' : 'items')
      : (selected.length === 1 ? 'item' : 'itens');
    countEl.textContent = `${selected.length} ${itemWord}`;
  }

  if (selected.length === 0) {
    if (listEl) listEl.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    if (discountRow) discountRow.hidden = true;
    if (totalEl) totalEl.textContent = 'R$ 0,00';
    if (waBtn) {
      waBtn.classList.add('is-disabled');
      waBtn.setAttribute('href', '#');
    }
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  if (waBtn) waBtn.classList.remove('is-disabled');

  if (listEl) {
    listEl.innerHTML = selected.map((item) => `
      <div class="checkout-row">
        <span>${svcName(item)}</span>
        <div class="checkout-row-right">
          <span>${formatBRL(item.price)}</span>
          <button type="button" class="checkout-remove" data-remove-id="${item.id}" aria-label="Remover ${svcName(item)}">×</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedServiceIds.delete(btn.dataset.removeId);
        activeComboId = null;
        renderServices();
        renderCombos();
        updateCheckout();
      });
    });
  }

  const rawTotal = selected.reduce((sum, item) => sum + item.price, 0);
  let discount = 0;

  if (activeComboId) {
    const combo = pcCombos.find((c) => c.id === activeComboId);
    if (combo) discount = Math.max(rawTotal - combo.comboPrice, 0);
  } else if (selected.length >= 3) {
    discount = Math.round(rawTotal * 0.15);
  } else if (selected.length === 2) {
    discount = 10;
  }

  const finalTotal = Math.max(rawTotal - discount, 0);

  if (discountRow && discountVal) {
    discountRow.hidden = discount <= 0;
    discountVal.textContent = `- ${formatBRL(discount)}`;
  }

  if (totalEl) {
    const formatted = formatBRL(finalTotal);
    if (totalEl.textContent !== formatted) {
      totalEl.textContent = formatted;
      totalEl.classList.remove('is-flashing');
      void totalEl.offsetWidth;
      totalEl.classList.add('is-flashing');
    }
  }

  const lines = selected.map((s) => `• ${svcName(s)} (${formatBRL(s.price)})`).join('\n');
  const message = currentLang === 'en'
    ? `Hi Hugo! I built a PC quote on your website:\n\nDevice: ${deviceType}\nMode: ${modalityType}\n\nServices:\n${lines}${discount > 0 ? `\nCombo discount: -${formatBRL(discount)}` : ''}\nEstimated total: ${formatBRL(finalTotal)}\n\nCan we schedule it?`
    : `Olá Hugo! Montei um orçamento no seu site:\n\nEquipamento: ${deviceType}\nAtendimento: ${modalityType}\n\nServiços:\n${lines}${discount > 0 ? `\nDesconto aplicado: -${formatBRL(discount)}` : ''}\nTotal estimado: ${formatBRL(finalTotal)}\n\nPodemos agendar?`;

  if (waBtn) {
    waBtn.setAttribute('href', `https://wa.me/${HUGO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  }
}

function initCheckoutToggles() {
  document.querySelectorAll('[data-device]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-device]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      deviceType = btn.dataset.device;
      updateCheckout();
    });
  });

  document.querySelectorAll('[data-modality]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-modality]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      modalityType = btn.dataset.modality;
      updateCheckout();
    });
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });
}

function syncGenericWhatsApp() {
  const greeting = currentLang === 'en'
    ? 'Hi Hugo! I saw your website and would like to get in touch.'
    : 'Olá Hugo! Vi seu site e gostaria de falar com você.';
  const url = `https://wa.me/${HUGO_WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
  document.querySelectorAll('[data-wa-direct]').forEach((link) => {
    link.setAttribute('href', url);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noreferrer');
  });
}

/* ==========================================================================
   SCROLL PROGRESS, REVEAL OBSERVER, SMOOTH SECTION ANCHORS & FLOATING DOCK
   ========================================================================== */
let revealObserver = null;

function refreshScrollReveal() {
  const activeView = document.querySelector('.app-view.is-active');
  if (!activeView) return;
  const targets = activeView.querySelectorAll('.reveal-block');

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  targets.forEach((el) => el.classList.remove('is-revealed'));

  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach((el) => revealObserver.observe(el));
}

function updateScrollProgress() {
  const bar = document.querySelector('#scroll-progress');
  const dock = document.querySelector('#floating-nav-dock');
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (bar) {
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  }

  if (dock) {
    const isSubView = document.body.dataset.view !== 'choice';
    dock.classList.toggle('is-visible', isSubView && scrollTop > 220);
  }
}

function initExperienceUX() {
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Smooth anchor jumping with target highlight pulse
  document.querySelectorAll('[data-smooth-anchor]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash || !hash.startsWith('#')) return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetEl.classList.remove('section-flash');
      void targetEl.offsetWidth;
      targetEl.classList.add('section-flash');
    });
  });

  // Floating quick dock controls
  const dockSwitch = document.querySelector('#dock-switch-btn');
  const dockTop = document.querySelector('#dock-top-btn');
  if (dockSwitch) {
    dockSwitch.addEventListener('click', () => {
      const nextView = dockSwitch.dataset.targetView || 'orcamento';
      setActiveView(nextView, true);
    });
  }
  if (dockTop) {
    dockTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Subtle monochrome mouse spotlight on dark cards
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.choice-card-dark, .skill-card-dark, .combo-mono-card.is-dark, .checkout-mono-panel');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

const typewriterTimers = new Map();

function startTypewriter(selector, phrases) {
  const el = document.querySelector(selector);
  if (!el || !phrases.length) return;

  if (typewriterTimers.has(selector)) {
    clearTimeout(typewriterTimers.get(selector));
    typewriterTimers.delete(selector);
  }

  el.textContent = phrases[0];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let isDeleting = true;

  function step() {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      charIdx = Math.max(0, charIdx - 1);
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typewriterTimers.set(selector, setTimeout(step, 140));
        return;
      }
      typewriterTimers.set(selector, setTimeout(step, 20));
    } else {
      charIdx = Math.min(current.length, charIdx + 1);
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        typewriterTimers.set(selector, setTimeout(step, 2400));
        return;
      }
      typewriterTimers.set(selector, setTimeout(step, 36 + Math.random() * 22));
    }
  }

  typewriterTimers.set(selector, setTimeout(step, 2000));
}

function initAllTypewriters() {
  const phrasesByLang = currentLang === 'en'
    ? {
        choice: [
          'My focus is writing clean code and functional interfaces.',
          'And keeping your PC fast with fair technical support.',
          'Choose the environment you want to explore below.'
        ],
        portfolio: [
          'My goal is to write sustainable, clean, and readable code.',
          'Turning ideas into web systems, stores, and real APIs.',
          'Growing Full-stack: React, TypeScript, Node.js, and Supabase.'
        ],
        orcamento: [
          'Fair pricing for clean OS reinstalls, optimization, and AnyDesk help.',
          'Transparent service from home or in-person.',
          'Build your quote below and send it straight on WhatsApp.'
        ]
      }
    : {
        choice: [
          'Meu foco é criar código limpo e interfaces funcionais.',
          'E também manter seu PC rápido com suporte técnico justo.',
          'Escolha abaixo o ambiente que você deseja acessar.'
        ],
        portfolio: [
          'Meu objetivo é escrever código sustentável, limpo e fácil de entender.',
          'Transformando ideias em sistemas web, e-commerces e APIs reais.',
          'Full-stack em evolução: React, TypeScript, Node.js e Supabase.'
        ],
        orcamento: [
          'Preços justos para formatação limpa, otimização e suporte via AnyDesk.',
          'Atendimento transparente sem sair de casa ou presencial.',
          'Monte seu orçamento abaixo e envie direto no WhatsApp.'
        ]
      };

  startTypewriter('#choice-typewriter', phrasesByLang.choice);
  startTypewriter('#portfolio-typewriter', phrasesByLang.portfolio);
  startTypewriter('#orcamento-typewriter', phrasesByLang.orcamento);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.querySelector('#site-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => false);
  }
  try {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

function initEmailCopy() {
  document.querySelectorAll('[data-copy-only]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const email = el.dataset.copyOnly;
      if (!email) return;
      copyTextToClipboard(email).then(() => {
        const msg = currentLang === 'en'
          ? `Email copied: ${email} ✓`
          : `E-mail copiado: ${email} ✓`;
        showToast(msg);
      });
    });
  });
}

const translationsEn = {
  'nav.portfolio': 'Portfolio',
  'nav.quotes': 'PC Quotes',
  'nav.contact': 'Contact',
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.services': 'Services',
  'nav.faq': 'FAQ',
  'nav.summary': 'Summary',
  'choice.kicker1': '01 / DEVELOPMENT',
  'choice.title1': 'Dev Portfolio',
  'choice.desc1': 'Full-stack projects, management apps, e-commerce, React + Supabase mini SaaS, and AI study agent.',
  'choice.meta1': '4 featured projects',
  'choice.go1': 'Explore →',
  'choice.kicker2': '02 / PC SUPPORT',
  'choice.title2': 'Quotes & Support',
  'choice.desc2': 'Clean OS reinstall, backup, Office setup, gaming boost, and remote support via AnyDesk.',
  'choice.mini1': 'Clean OS Reinstall Express',
  'choice.mini2': 'Remote Support AnyDesk',
  'choice.meta2': 'Starting at R$ 40,00',
  'choice.go2': 'View prices →',
  'choice.banner': 'Two worlds in one address: pick <strong>Dev Portfolio</strong> to browse apps & code, or <strong>Quotes & Support</strong> to keep your computer fast at fair prices.',
  'carousel.prev': 'Previous',
  'carousel.inspect': 'View screens',
  'carousel.open': 'Open ↗',
  'carousel.next': 'Next',
  'about.intro': "Hi! I'm Hugo, a <em>web developer</em> and Computer Tech student at <em>Grau Técnico</em>. I turn ideas into clear, working products.",
  'about.degree': 'IT TECH DEGREE',
  'skills.stylesTitle': 'Styles & UI',
  'skills.stylesList': 'Responsive Grid / CSS Animations / Glassmorphism / Clean UI',
  'skills.backTitle': 'Back-end & Data',
  'skills.backList': 'Node.js / C# / .NET / Supabase / REST APIs / localStorage',
  'skills.deployTitle': 'Deploy & Tools',
  'skills.deployList': 'Git / GitHub / Vercel / Requirements Engineering / Godot',
  'skills.repos': 'Repositories ↗',
  'build.intro': 'Every project starts from a real need — pairing <em>minimalist dark aesthetics</em> with <em>solid architecture</em>.',
  'build.p1Title': 'Precision & Code',
  'build.p1Desc': 'Fast interfaces without bloat, built with clean components and close attention to visual craft.',
  'build.p2Title': 'Distinct Identity',
  'build.p2Desc': 'Skipping generic templates — every web system and storefront is tailored to its purpose.',
  'build.p3Title': 'Systems & AI',
  'build.p3Desc': 'Admin dashboards with persistent databases, authentication, and AI-guided workflows.',
  'proj.all': 'All (4)',
  'proj.system': 'Systems (2)',
  'proj.learning': 'Education / AI (1)',
  'proj.hint': 'Click a screen to inspect',
  'work.internCol1': 'Internship · 3 mo<small>Tech Support</small>',
  'work.internCol3': 'PC maintenance, networking, workstation setup & Ethernet cable crimping',
  'work.internCol4': 'On-site IT',
  'work.totalLabel': 'Experience & Projects',
  'work.totalValue': '4 live builds · IT Internship (3 mo)',
  'cta.devTitle': "Let's build something together?",
  'cta.devDesc': 'Open to freelance projects, websites, web apps, and tech opportunities.',
  'cta.sendEmail': 'Send Email',
  'cta.copyEmail': 'Copy email',
  'footer.devTag': '... /Dev Portfolio ...',
  'footer.toQuotes': 'Go to PC Quotes →',
  'pclab.p1Title': 'Sharp System',
  'pclab.p1Desc': 'Clean reinstall with zero bloatware, updated drivers, and speed-focused tuning.',
  'pclab.p2Title': 'Remote via AnyDesk',
  'pclab.p2Desc': 'While you grab coffee, I fix slowdowns, errors, and malware right over the internet.',
  'pclab.p2Tag': '02 / FROM HOME',
  'pclab.p3Title': 'Fair Price & Warranty',
  'pclab.p3Desc': 'Accessible pricing, safe file backup, and 30-day post-service warranty.',
  'pclab.p3Tag': '03 / TRUST',
  'pclab.combosKicker': '... /Value combos ...',
  'pclab.combosIntro': 'Click a bundle to apply the discount directly to the quote table.',
  'pclab.servicesKicker': '... /Pick services from the table ...',
  'checkout.title': 'Your Quote',
  'checkout.machine': 'Device',
  'checkout.laptop': 'Laptop',
  'checkout.modality': 'Mode',
  'checkout.local': 'In-person',
  'checkout.empty': 'Click any row in the table to select.',
  'checkout.discount': 'Combo discount',
  'checkout.total': 'Estimated total',
  'checkout.sendWa': 'Send on WhatsApp',
  'checkout.note': 'Pay via Pix or cash after completion · 30-day warranty',
  'faq.title': '... /FAQ & AnyDesk ...',
  'faq.q1': 'How does remote support via AnyDesk work?',
  'faq.a1': 'Download the official AnyDesk app (under 5MB), share your 9-digit code on WhatsApp, and watch every step live on your screen safely.',
  'faq.q2': 'Will I lose my files during reinstall?',
  'faq.a2': 'No — by choosing <strong>Reinstall + Safe Backup</strong>, I back up your important photos and folders first and restore everything organized.',
  'faq.q3': 'When do I pay?',
  'faq.a3': 'Only after the service is completed and tested with you, via Pix or cash.',
  'cta.pcTitle': 'Ready to make your PC feel new?',
  'cta.pcDesc': 'Any questions about your machine issue? Message me on WhatsApp for a quick check.',
  'cta.talkWa': 'Chat on WhatsApp',
  'cta.seeDev': 'View Dev Portfolio ↗',
  'footer.toDev': 'Go to Dev Portfolio →',
  'dock.top': '↑ Top'
};

function cachePortugueseDefaults() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!el.dataset.ptText) el.dataset.ptText = el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    if (!el.dataset.ptHtml) el.dataset.ptHtml = el.innerHTML;
  });
}

function applyLanguage(lang, announce = false) {
  currentLang = lang === 'en' ? 'en' : 'pt';
  localStorage.setItem('prodyug_lang', currentLang);
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.setLang === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = currentLang === 'en' && translationsEn[key]
      ? translationsEn[key]
      : (el.dataset.ptText || el.textContent);
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    el.innerHTML = currentLang === 'en' && translationsEn[key]
      ? translationsEn[key]
      : (el.dataset.ptHtml || el.innerHTML);
  });

  renderCombos();
  renderServices();
  updateCheckout();
  syncGenericWhatsApp();
  syncDockLabels();
  initAllTypewriters();

  if (announce) {
    showToast(currentLang === 'en' ? 'Language: English (EN)' : 'Idioma: Português (PT-BR)');
  }
}

function initLanguageSwitcher() {
  cachePortugueseDefaults();
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.setLang !== currentLang) {
        applyLanguage(btn.dataset.setLang, true);
      }
    });
  });
  applyLanguage(currentLang, false);
}

function initMeta() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initViewRouter();
  initMonoCarousel();
  initCheckoutToggles();
  initFaqAccordion();
  initEmailCopy();
  initExperienceUX();
  initLanguageSwitcher();
  refreshScrollReveal();
  initMeta();
});
