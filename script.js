/* ==========================================================================
   Distinct Dental Sitiawan — Multi-Page Interactivity & Bilingual Controller
   ========================================================================== */

(function () {
  'use strict';

  const CLINIC_WHATSAPP = '60133805850';

  /* 1. Universal Bilingual Engine (caches original EN text automatically) */
  const enCache = new WeakMap();
  const enPlaceholderCache = new WeakMap();

  document.querySelectorAll('[data-zh]').forEach((el) => {
    enCache.set(el, el.textContent);
  });
  document.querySelectorAll('[data-zh-placeholder]').forEach((el) => {
    enPlaceholderCache.set(el, el.getAttribute('placeholder') || '');
  });

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem('distinct_lang');
    if (saved === 'zh' || saved === 'en') currentLang = saved;
  } catch (e) { /* ignore */ }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';

    document.querySelectorAll('[data-zh]').forEach((el) => {
      el.textContent = lang === 'zh' ? el.getAttribute('data-zh') : (enCache.get(el) || el.textContent);
    });

    document.querySelectorAll('[data-zh-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', lang === 'zh' ? el.getAttribute('data-zh-placeholder') : (enPlaceholderCache.get(el) || ''));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('distinct_lang', lang);
    } catch (e) { /* ignore */ }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

  /* 2. Sticky Header & Floating Pill Visibility */
  const header = document.getElementById('site-header');
  const floatingPill = document.getElementById('floating-pill');
  const footerSection = document.querySelector('.site-footer');
  const bookFormEl = document.getElementById('booking-form');

  function updateScrollUI() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (floatingPill && 'IntersectionObserver' in window) {
    const hiddenTargets = new Set();
    const pillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) hiddenTargets.add(entry.target);
        else hiddenTargets.delete(entry.target);
      });
      floatingPill.classList.toggle('is-hidden', hiddenTargets.size > 0);
    }, { threshold: 0.1 });

    if (footerSection) pillObserver.observe(footerSection);
    if (bookFormEl) pillObserver.observe(bookFormEl);
  }

  /* 3. Desktop Dropdowns & 3-Column Mega-Menu */
  const dropdownItems = document.querySelectorAll('[data-dropdown-item]');
  let closeTimer = null;

  function closeAllDropdowns() {
    dropdownItems.forEach((item) => {
      item.classList.remove('is-open');
      const trigger = item.querySelector('.nav-trigger');
      trigger?.setAttribute('aria-expanded', 'false');
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-trigger');
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth < 1024) return;
      clearTimeout(closeTimer);
      closeAllDropdowns();
      item.classList.add('is-open');
      trigger?.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth < 1024) return;
      closeTimer = setTimeout(() => {
        item.classList.remove('is-open');
        trigger?.setAttribute('aria-expanded', 'false');
      }, 150);
    });

    if (trigger && trigger.tagName === 'BUTTON') {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains('is-open');
        closeAllDropdowns();
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown-item]')) closeAllDropdowns();
  });

  /* 4. Mobile / Tablet Drill-Down Navigation Drawer */
  const menuOverlay = document.getElementById('menu-overlay');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const drawerPanels = document.querySelectorAll('[data-drawer-panel]');

  function showDrawerPanel(name) {
    drawerPanels.forEach((p) => {
      p.hidden = p.getAttribute('data-drawer-panel') !== name;
    });
  }

  function setMenuOpen(open) {
    if (!menuOverlay) return;
    if (open) {
      showDrawerPanel('root');
      menuOverlay.hidden = false;
      requestAnimationFrame(() => menuOverlay.classList.add('is-open'));
      document.body.classList.add('modal-open');
      menuOpenBtn?.setAttribute('aria-expanded', 'true');
      menuCloseBtn?.focus();
    } else {
      menuOverlay.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      menuOpenBtn?.setAttribute('aria-expanded', 'false');
      setTimeout(() => {
        if (!menuOverlay.classList.contains('is-open')) menuOverlay.hidden = true;
      }, 360);
      menuOpenBtn?.focus();
    }
  }

  menuOpenBtn?.addEventListener('click', () => setMenuOpen(true));
  menuCloseBtn?.addEventListener('click', () => setMenuOpen(false));
  document.querySelectorAll('[data-drawer-target]').forEach((btn) => {
    btn.addEventListener('click', () => showDrawerPanel(btn.getAttribute('data-drawer-target')));
  });
  menuOverlay?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      if (menuOverlay && !menuOverlay.hidden) setMenuOpen(false);
    }
  });

  /* 5. Specialty Tab Switcher (Home Page) */
  const tabBtns = document.querySelectorAll('[role="tab"]');
  tabBtns.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      tabBtns.forEach((btn) => btn.setAttribute('aria-selected', btn === tab ? 'true' : 'false'));
      document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  /* 6. Verified Reviews Carousel (Home Page) */
  const reviewsTrack = document.getElementById('reviews-track');
  const revPrev = document.getElementById('rev-prev');
  const revNext = document.getElementById('rev-next');

  function updateCarouselButtons() {
    if (!reviewsTrack || !revPrev || !revNext) return;
    revPrev.disabled = reviewsTrack.scrollLeft <= 4;
    revNext.disabled = reviewsTrack.scrollLeft + reviewsTrack.clientWidth >= reviewsTrack.scrollWidth - 4;
  }

  if (reviewsTrack) {
    revPrev?.addEventListener('click', () => reviewsTrack.scrollBy({ left: -410, behavior: 'smooth' }));
    revNext?.addEventListener('click', () => reviewsTrack.scrollBy({ left: 410, behavior: 'smooth' }));
    reviewsTrack.addEventListener('scroll', updateCarouselButtons, { passive: true });
    window.addEventListener('resize', updateCarouselButtons);
    updateCarouselButtons();
  }

  /* 7. Accordions (Why Choose Us + FAQs across all pages) */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.classList.toggle('is-open', !expanded);
    });
  });

  /* 8. Treatments Directory Category Filter (treatments.html) */
  const filterPills = document.querySelectorAll('[data-filter-cat]');
  const dirCards = document.querySelectorAll('[data-card-cat]');

  if (filterPills.length && dirCards.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.getAttribute('data-filter-cat');
        filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        dirCards.forEach((card) => {
          const cardCat = card.getAttribute('data-card-cat');
          card.hidden = !(cat === 'all' || cardCat === cat);
        });
      });
    });
  }

  /* 9. 60-Second Aligner Suitability Check (aligners.html) */
  const quizCard = document.getElementById('aligner-quiz');
  if (quizCard) {
    const answers = { goal: null, style: null, timing: null };
    const resultBox = document.getElementById('quiz-result');
    const resultText = document.getElementById('quiz-result-text');
    const quizBookLink = document.getElementById('quiz-book-link');

    quizCard.querySelectorAll('.quiz-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        const step = opt.getAttribute('data-quiz-step');
        const val = opt.getAttribute('data-quiz-val');
        answers[step] = val;

        quizCard.querySelectorAll(`.quiz-opt[data-quiz-step="${step}"]`).forEach((btn) => {
          btn.classList.toggle('is-selected', btn === opt);
        });

        if (answers.goal && answers.style && answers.timing) {
          const summaryNote = `Aligner check — Goal: ${answers.goal}, Preference: ${answers.style}, Timeline: ${answers.timing}`;
          if (currentLang === 'zh') {
            resultText.textContent = `根据您的选择（目标：${answers.goal} · 偏好：${answers.style} · 时间：${answers.timing}），您非常适合先安排一次 3D 口内扫描与微笑模拟评估，医生将在现场为您对比适用方案与清晰费用。`;
          } else {
            resultText.textContent = `Based on your answers (${answers.goal} · ${answers.style} · ${answers.timing}), a 3D digital scan & smile simulation with Dr. Beh or our orthodontic team is the ideal first step to confirm exact suitability and timeline.`;
          }
          quizBookLink.href = `contact.html?treatment=${encodeURIComponent('Clear Aligners / Braces')}&note=${encodeURIComponent(summaryNote)}#book-form`;
          resultBox.hidden = false;
        }
      });
    });
  }

  /* 10. URL Query-Param Pre-fill & Consultation Form Submission */
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    const params = new URLSearchParams(window.location.search);
    const txParam = params.get('treatment');
    const docParam = params.get('doctor');
    const noteParam = params.get('note');

    const txSelect = document.getElementById('treatment-select');
    const docSelect = document.getElementById('doctor-select');
    const notesEl = document.getElementById('patient-notes');

    if (txParam && txSelect) {
      Array.from(txSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === txParam.toLowerCase()) txSelect.value = opt.value;
      });
    }
    if (docParam && docSelect) {
      Array.from(docSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === docParam.toLowerCase()) docSelect.value = opt.value;
      });
    }
    if (noteParam && notesEl) {
      notesEl.value = noteParam;
    }

    const formConf = document.getElementById('form-confirmation');
    const confSummary = document.getElementById('conf-summary');
    const waConfirmLink = document.getElementById('wa-confirm-link');
    const resetFormBtn = document.getElementById('reset-form-btn');

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('patient-name');
      const phoneEl = document.getElementById('patient-phone');
      const errName = document.getElementById('err-name');
      const errPhone = document.getElementById('err-phone');

      const nameVal = nameEl.value.trim();
      const phoneVal = phoneEl.value.trim();
      let valid = true;

      errName.textContent = '';
      errPhone.textContent = '';

      if (nameVal.length < 2) {
        errName.textContent = currentLang === 'zh' ? '请填写您的姓名。' : 'Please enter your name.';
        valid = false;
      }
      if (phoneVal.replace(/\D/g, '').length < 8) {
        errPhone.textContent = currentLang === 'zh' ? '请填写有效的联系电话或 WhatsApp 号码。' : 'Please enter a valid phone or WhatsApp number.';
        valid = false;
      }
      if (!valid) return;

      const txVal = txSelect ? txSelect.value : 'General Consultation';
      const docVal = docSelect ? docSelect.value : 'First Available Doctor';
      const dayVal = document.getElementById('day-select')?.value || 'Soonest Available Slot';
      const notesVal = notesEl ? notesEl.value.trim() : '';

      confSummary.textContent = currentLang === 'zh'
        ? `谢谢您，${nameVal}！您预约的项目为「${txVal}」（医生偏好：${docVal}，时段：${dayVal}）。点击下方按钮即可直接透过 WhatsApp 发送给实兆远前台安排确认。`
        : `Thank you, ${nameVal}. Your enquiry for ${txVal} (${docVal} · ${dayVal}) is ready. Tap below to send directly to our Sitiawan front desk on WhatsApp.`;

      const messageLines = [
        'Hello Distinct Dental Sitiawan, I would like to request an appointment:',
        `Name: ${nameVal}`,
        `Phone: ${phoneVal}`,
        `Treatment: ${txVal}`,
        `Preferred Clinician: ${docVal}`,
        `Preferred Window: ${dayVal}`
      ];
      if (notesVal) messageLines.push(`Notes: ${notesVal}`);

      waConfirmLink.href = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(messageLines.join('\n'))}`;
      bookingForm.hidden = true;
      formConf.hidden = false;
    });

    resetFormBtn?.addEventListener('click', () => {
      formConf.hidden = true;
      bookingForm.hidden = false;
    });
  }

  applyLanguage(currentLang);
})();
