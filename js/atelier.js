/**
 * THOF WOMAN — Editorial Interactions
 * 1. Scroll-triggered manifesto slow-reveal observer (prefers-reduced-motion safe)
 * 2. Atelier film motion / pause-play toggle
 * 3. Collection Atelier Note "View" drawer toggles
 * 4. Process Copy-to-Clipboard fitting specification button
 * 5. Book a Fitting form validation, confirmation & WhatsApp click-to-chat builder
 */
(() => {
  // [PLACEHOLDER: WhatsApp Business number]
  const WHATSAPP_NUMBER_RAW = '2348000000000';

  const MEASUREMENT_CHECKLIST = [
    'THOF WOMAN — 22-Point Measurement & Fitting Spec',
    '1. Neck base · 2. Across shoulder · 3. Shoulder slope',
    '4. Upper bust / Bust / Under-bust · 5. Natural waist · 6. High & full hip',
    '7. Front waist length · 8. Back waist length · 9. Sleeve pitch & bicep',
    '10. Trouser rise, thigh, knee & finished outseam',
    'Delivery: 10–14 working days from confirmation (Jos & Nationwide)',
  ].join('\n');

  function initManifestoReveal() {
    const nodes = document.querySelectorAll('.manifesto-reveal');
    if (!nodes.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.setAttribute('data-reveal', 'visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function initFilmControl() {
    const filmImg = document.getElementById('atelier-film-image');
    const filmVideo = document.getElementById('atelier-film-video');
    const toggleBtn = document.getElementById('film-toggle-btn');
    if (!filmImg || !toggleBtn) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isPlaying = !mq.matches;

    function syncState() {
      const active = isPlaying && !mq.matches;
      filmImg.setAttribute('data-playing', active ? 'true' : 'false');
      toggleBtn.textContent = active ? 'Pause Atelier Film' : 'Play Atelier Film';
      if (filmVideo) {
        if (active) {
          filmVideo.play().catch(() => {});
        } else {
          filmVideo.pause();
        }
      }
    }

    toggleBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      syncState();
    });

    mq.addEventListener('change', () => {
      if (mq.matches) isPlaying = false;
      syncState();
    });

    syncState();
  }

  function initCollectionDrawers() {
    const toggles = document.querySelectorAll('[data-note-toggle]');
    if (!toggles.length) return;

    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-note-toggle');
        const drawer = document.getElementById(targetId);
        if (!drawer) return;
        const isHidden = drawer.hasAttribute('hidden');
        if (isHidden) {
          drawer.removeAttribute('hidden');
          btn.setAttribute('aria-expanded', 'true');
          btn.textContent = 'Close Spec';
        } else {
          drawer.setAttribute('hidden', '');
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = 'View';
        }
      });
    });
  }

  function initCopySpecButton() {
    const copyBtn = document.getElementById('copy-fitting-spec-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(MEASUREMENT_CHECKLIST);
      } catch {
        // Fallback still updates button feedback for restricted clipboard contexts
      }
      copyBtn.textContent = 'COPIED SPEC ✓';
      window.setTimeout(() => {
        copyBtn.textContent = 'COPY FITTING SPEC';
      }, 2400);
    });
  }

  function initBookingForm() {
    const form = document.getElementById('fitting-form');
    if (!form) return;

    const scrollTrigger = document.getElementById('begin-piece-btn');
    const nameInput = document.getElementById('field-name');
    const whatsappInput = document.getElementById('field-whatsapp');
    const cityInput = document.getElementById('field-city');
    const occasionSelect = document.getElementById('field-occasion');
    const dateInput = document.getElementById('field-date');
    const garmentSelect = document.getElementById('field-garment');
    const notesInput = document.getElementById('field-notes');
    const errorEl = document.getElementById('booking-error');
    const confirmBox = document.getElementById('booking-confirmation');
    const confirmSummary = document.getElementById('confirmation-summary');
    const confirmWaLink = document.getElementById('confirmation-whatsapp-link');
    const directWaLink = document.getElementById('direct-whatsapp-link');
    const editBtn = document.getElementById('edit-booking-btn');

    // Prefill from ?piece= query string if linked from Collection
    const params = new URLSearchParams(window.location.search);
    const pieceParam = params.get('piece');
    if (pieceParam && notesInput && !notesInput.value) {
      notesInput.value = `Interested in: ${pieceParam}`;
    }

    function buildWhatsappUrl() {
      const lines = [
        'Hello THOF WOMAN Atelier,',
        `Name: ${(nameInput?.value || '').trim() || '[Not specified]'}`,
        `WhatsApp: ${(whatsappInput?.value || '').trim() || '[Not specified]'}`,
        `City: ${(cityInput?.value || '').trim() || '[Not specified]'}`,
        `Occasion: ${occasionSelect?.value || ''}`,
        `Milestone Date: ${dateInput?.value || 'Flexible'}`,
        `Piece: ${garmentSelect?.value || ''}`,
        notesInput?.value.trim() ? `Notes: ${notesInput.value.trim()}` : null,
      ].filter(Boolean);

      return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(lines.join('\n'))}`;
    }

    function syncDirectWhatsapp() {
      if (directWaLink) {
        directWaLink.href = buildWhatsappUrl();
      }
    }

    [nameInput, whatsappInput, cityInput, occasionSelect, dateInput, garmentSelect, notesInput].forEach(
      (field) => {
        field?.addEventListener('input', () => {
          if (errorEl) errorEl.textContent = '';
          syncDirectWhatsapp();
        });
        field?.addEventListener('change', syncDirectWhatsapp);
      }
    );

    syncDirectWhatsapp();

    if (scrollTrigger) {
      scrollTrigger.addEventListener('click', () => {
        const target = document.getElementById('booking-form-section');
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => nameInput?.focus({ preventScroll: true }), 350);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = (nameInput?.value || '').trim();
      const waVal = (whatsappInput?.value || '').trim();
      const cityVal = (cityInput?.value || '').trim();

      if (!nameVal || !waVal || !cityVal) {
        if (errorEl) {
          errorEl.textContent =
            'Please enter your full name, phone/WhatsApp number, and city to book a fitting.';
        }
        return;
      }

      if (errorEl) errorEl.textContent = '';

      if (confirmSummary) {
        confirmSummary.textContent = `Thank you, ${nameVal}. We have logged your ${garmentSelect.value} enquiry for ${occasionSelect.value} (${cityVal}). Your atelier consultation note is ready below if you wish to open it directly in WhatsApp.`;
      }

      if (confirmWaLink) {
        confirmWaLink.href = buildWhatsappUrl();
      }

      form.setAttribute('hidden', '');
      confirmBox?.removeAttribute('hidden');
    });

    editBtn?.addEventListener('click', () => {
      confirmBox?.setAttribute('hidden', '');
      form.removeAttribute('hidden');
      nameInput?.focus();
    });
  }

  function init() {
    initManifestoReveal();
    initFilmControl();
    initCollectionDrawers();
    initCopySpecButton();
    initBookingForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
