/**
 * Griya Karya Renovasi — Interaktivitas Utama
 * Demo #2 Fastwork.id: Company Profile Jasa Lokal
 */

(function () {
  'use strict';

  /**
   * KONFIGURASI BISNIS (Mudah diubah untuk kustomisasi klien Fastwork.id)
   * Gunakan format nomor WhatsApp internasional tanpa tanda '+' (contoh: 6281234567890)
   */
  const BUSINESS_CONFIG = {
    brandName: 'Griya Karya Renovasi',
    whatsappNumber: '6281234567890',
    displayPhone: '0812-3456-7890'
  };

  /* ---------- Helper: Build WhatsApp URL ---------- */
  function buildWhatsAppUrl(message) {
    const cleanPhone = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  /* ---------- 1. Header Scroll Shadow & Dynamic Year ---------- */
  const header = document.getElementById('site-header');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function handleScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Buka menu navigasi');
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
      }
    });
  }

  /* ---------- 3. Active Section Highlight in Desktop Navbar ---------- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- 4. Pre-fill Service to WhatsApp Form ---------- */
  const formCard = document.getElementById('contact-form-card');
  const inputNama = document.getElementById('input-nama');
  const inputLayanan = document.getElementById('input-layanan');
  const inputCatatan = document.getElementById('input-catatan');

  function focusFormWithService(serviceName, presetNote) {
    if (inputLayanan && serviceName) {
      const hasOption = Array.from(inputLayanan.options).some(function (opt) {
        return opt.value === serviceName;
      });
      if (hasOption) {
        inputLayanan.value = serviceName;
        clearFieldError(inputLayanan, 'error-layanan');
      }
    }

    if (inputCatatan && presetNote && !inputCatatan.value.trim()) {
      inputCatatan.value = presetNote;
    }

    const kontakSection = document.getElementById('kontak');
    if (kontakSection) {
      kontakSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (formCard) {
      formCard.classList.add('is-highlighted');
      window.setTimeout(function () {
        formCard.classList.remove('is-highlighted');
      }, 1800);
    }

    if (inputNama) {
      window.setTimeout(function () {
        inputNama.focus({ preventScroll: true });
      }, 450);
    }
  }

  document.querySelectorAll('.js-select-service').forEach(function (button) {
    button.addEventListener('click', function () {
      const selectedService = button.getAttribute('data-service') || '';
      focusFormWithService(selectedService, '');
    });
  });

  /* ---------- 5. Portfolio Category Filtering ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const category = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });

      projectCards.forEach(function (card) {
        const cardCat = card.getAttribute('data-category');
        const shouldShow = category === 'all' || cardCat === category;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  /* ---------- 6. Portfolio Project Lightbox Modal ---------- */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalLocation = document.getElementById('modal-location');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDuration = document.getElementById('modal-duration');
  const modalArea = document.getElementById('modal-area');
  const modalService = document.getElementById('modal-service');
  const modalCtaBtn = document.getElementById('modal-cta-btn');

  let activeProject = null;

  function openProjectModal(card) {
    if (!modal) return;
    activeProject = {
      title: card.getAttribute('data-title') || '',
      location: card.getAttribute('data-location') || '',
      duration: card.getAttribute('data-duration') || '',
      area: card.getAttribute('data-area') || '',
      service: card.getAttribute('data-service') || '',
      image: card.getAttribute('data-image') || '',
      summary: card.getAttribute('data-summary') || ''
    };

    if (modalImage) {
      modalImage.src = activeProject.image;
      modalImage.alt = activeProject.title;
    }
    if (modalLocation) modalLocation.textContent = activeProject.location;
    if (modalTitle) modalTitle.textContent = activeProject.title;
    if (modalSummary) modalSummary.textContent = activeProject.summary;
    if (modalDuration) modalDuration.textContent = activeProject.duration;
    if (modalArea) modalArea.textContent = activeProject.area;
    if (modalService) modalService.textContent = activeProject.service;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectCards.forEach(function (card) {
    card.addEventListener('click', function () {
      openProjectModal(card);
    });

    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProjectModal(card);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeProjectModal();
    }
  });

  if (modalCtaBtn) {
    modalCtaBtn.addEventListener('click', function () {
      const projectRef = activeProject;
      closeProjectModal();
      if (projectRef) {
        focusFormWithService(
          projectRef.service,
          `Saya tertarik dengan hasil serupa proyek "${projectRef.title}". Mohon info estimasi & jadwal survei.`
        );
      }
    });
  }

  /* ---------- 7. WhatsApp Contact Form Validation & Submission ---------- */
  const waForm = document.getElementById('wa-contact-form');
  const inputPhone = document.getElementById('input-phone');
  const inputLokasi = document.getElementById('input-lokasi');
  const inputBudget = document.getElementById('input-budget');

  const previewBox = document.getElementById('wa-preview-box');
  const previewText = document.getElementById('wa-preview-text');
  const waOpenLink = document.getElementById('wa-open-link');
  const waCopyBtn = document.getElementById('wa-copy-btn');

  function showFieldError(field, errorId) {
    if (field) field.classList.add('is-invalid');
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.classList.add('is-visible');
  }

  function clearFieldError(field, errorId) {
    if (field) field.classList.remove('is-invalid');
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.classList.remove('is-visible');
  }

  if (inputNama) {
    inputNama.addEventListener('input', function () {
      if (inputNama.value.trim().length >= 2) clearFieldError(inputNama, 'error-nama');
    });
  }

  if (inputPhone) {
    inputPhone.addEventListener('input', function () {
      const digits = inputPhone.value.replace(/\D/g, '');
      if (digits.length >= 9) clearFieldError(inputPhone, 'error-phone');
    });
  }

  if (inputLokasi) {
    inputLokasi.addEventListener('input', function () {
      if (inputLokasi.value.trim().length >= 2) clearFieldError(inputLokasi, 'error-lokasi');
    });
  }

  if (inputLayanan) {
    inputLayanan.addEventListener('change', function () {
      if (inputLayanan.value) clearFieldError(inputLayanan, 'error-layanan');
    });
  }

  let latestFormattedMessage = '';

  if (waForm) {
    waForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nama = inputNama ? inputNama.value.trim() : '';
      const phone = inputPhone ? inputPhone.value.trim() : '';
      const phoneDigits = phone.replace(/\D/g, '');
      const lokasi = inputLokasi ? inputLokasi.value.trim() : '';
      const layanan = inputLayanan ? inputLayanan.value : '';
      const budget = inputBudget ? inputBudget.value : '';
      const catatan = inputCatatan ? inputCatatan.value.trim() : '';

      let isValid = true;
      let firstInvalid = null;

      if (nama.length < 2) {
        showFieldError(inputNama, 'error-nama');
        isValid = false;
        firstInvalid = firstInvalid || inputNama;
      } else {
        clearFieldError(inputNama, 'error-nama');
      }

      if (phoneDigits.length < 9 || phoneDigits.length > 15) {
        showFieldError(inputPhone, 'error-phone');
        isValid = false;
        firstInvalid = firstInvalid || inputPhone;
      } else {
        clearFieldError(inputPhone, 'error-phone');
      }

      if (lokasi.length < 2) {
        showFieldError(inputLokasi, 'error-lokasi');
        isValid = false;
        firstInvalid = firstInvalid || inputLokasi;
      } else {
        clearFieldError(inputLokasi, 'error-lokasi');
      }

      if (!layanan) {
        showFieldError(inputLayanan, 'error-layanan');
        isValid = false;
        firstInvalid = firstInvalid || inputLayanan;
      } else {
        clearFieldError(inputLayanan, 'error-layanan');
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const lines = [
        `Halo *${BUSINESS_CONFIG.brandName}*, saya ingin konsultasi renovasi:`,
        '',
        `*Nama:* ${nama}`,
        `*No. WA:* ${phone}`,
        `*Lokasi Proyek:* ${lokasi}`,
        `*Layanan:* ${layanan}`,
        `*Perkiraan Budget:* ${budget}`
      ];

      if (catatan) {
        lines.push(`*Detail Kebutuhan:* ${catatan}`);
      }

      lines.push('', 'Mohon info jadwal survei & estimasi RAB. Terima kasih.');

      latestFormattedMessage = lines.join('\n');
      const waUrl = buildWhatsAppUrl(latestFormattedMessage);

      if (previewText) previewText.textContent = latestFormattedMessage;
      if (waOpenLink) waOpenLink.href = waUrl;
      if (previewBox) {
        previewBox.classList.add('is-visible');
        previewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Buka tab WhatsApp secara langsung
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (waCopyBtn) {
    waCopyBtn.addEventListener('click', function () {
      if (!latestFormattedMessage) return;

      const originalText = waCopyBtn.textContent;

      function markCopied() {
        waCopyBtn.textContent = 'Pesan Berhasil Disalin!';
        window.setTimeout(function () {
          waCopyBtn.textContent = originalText;
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(latestFormattedMessage).then(markCopied).catch(function () {
          fallbackCopy(latestFormattedMessage, markCopied);
        });
      } else {
        fallbackCopy(latestFormattedMessage, markCopied);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    const tempTextarea = document.createElement('textarea');
    tempTextarea.value = text;
    tempTextarea.style.position = 'fixed';
    tempTextarea.style.opacity = '0';
    document.body.appendChild(tempTextarea);
    tempTextarea.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (_err) {
      // Abaikan jika browser memblokir
    }
    document.body.removeChild(tempTextarea);
  }

  /* ---------- 8. Subtle Scroll Reveal ---------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }
})();
