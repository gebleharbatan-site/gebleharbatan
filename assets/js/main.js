/**
 * وب‌سایت رسمی ادبی، پژوهشی و آموزشی ابراهیم قبله آرباطان
 * اسکریپت اصلی ناوبری، فیلترها، گالری لایت‌باکس، پنجره‌های مودال و فرم‌های ایستا
 */
(function () {
  'use strict';

  // --- 1. منوی ناوبری موبایل ---
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1280) {
        closeMobileMenu();
      }
    });
  }

  // --- 2. دکمه بازگشت به بالا ---
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    const toggleBackToTop = function () {
      if (window.scrollY > 420) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 3. مدیریت مودال‌ها و کلید Escape ---
  let activeModal = null;
  let lastFocusedEl = null;

  function openModalEl(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    activeModal = modalEl;
    modalEl.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('[data-modal-close], button[aria-label]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModalEl(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    document.body.style.overflow = '';
    if (activeModal === modalEl) activeModal = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.querySelectorAll('[data-modal-backdrop]').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModalEl(modal);
      }
    });
  });

  // --- 4. فیلتر کتاب‌ها و مودال جزئیات کتاب (books.html) ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bookCards = document.querySelectorAll('.book-card');
  if (filterBtns.length && bookCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.remove('bg-light-primary', 'text-light-on-primary');
          b.classList.add('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest', 'text-light-on-surface');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('bg-light-primary', 'text-light-on-primary');
        btn.classList.remove('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest', 'text-light-on-surface');
        btn.setAttribute('aria-pressed', 'true');

        bookCards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  window.openBookModal = function (title, author, cat, meta, desc, imgSrc) {
    const modal = document.getElementById('book-modal');
    if (!modal) return;
    document.getElementById('modal-book-title').textContent = title;
    document.getElementById('modal-book-author').textContent = author;
    document.getElementById('modal-book-cat').textContent = cat;
    document.getElementById('modal-book-meta').textContent = meta;
    document.getElementById('modal-book-desc').textContent = desc;
    const imgWrap = document.getElementById('modal-book-img-wrap');
    const img = document.getElementById('modal-book-img');
    if (imgSrc) {
      img.src = imgSrc;
      img.alt = title;
      imgWrap.classList.remove('hidden');
    } else {
      img.removeAttribute('src');
      imgWrap.classList.add('hidden');
    }
    openModalEl(modal);
  };

  window.closeBookModal = function () {
    closeModalEl(document.getElementById('book-modal'));
  };

  // --- 5. فیلتر فعالیت‌ها و گالری لایت‌باکس (achievements.html) ---
  const achBtns = document.querySelectorAll('.ach-btn');
  const achItems = document.querySelectorAll('.ach-item');
  if (achBtns.length && achItems.length) {
    achBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-ach');
        achBtns.forEach(function (b) {
          b.classList.remove('bg-light-primary', 'text-light-on-primary');
          b.classList.add('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest', 'text-light-on-surface');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('bg-light-primary', 'text-light-on-primary');
        btn.classList.remove('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest', 'text-light-on-surface');
        btn.setAttribute('aria-pressed', 'true');

        achItems.forEach(function (item) {
          if (cat === 'all' || item.getAttribute('data-ach-cat') === cat) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-src]'));
  let currentGalleryIndex = -1;

  function toPersianDigits(num) {
    return String(num).replace(/\d/g, function (d) {
      return '۰۱۲۳۴۵۶۷۸۹'[Number(d)];
    });
  }

  function renderLightboxAt(index) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !galleryItems.length) return;
    if (index < 0) index = galleryItems.length - 1;
    if (index >= galleryItems.length) index = 0;
    currentGalleryIndex = index;
    const item = galleryItems[index];
    const src = item.getAttribute('data-gallery-src');
    const caption = item.getAttribute('data-gallery-caption') || '';
    const imgEl = document.getElementById('lightbox-img');
    const capEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = caption;
    }
    if (capEl) capEl.textContent = caption;
    if (counterEl) {
      counterEl.textContent = toPersianDigits(index + 1) + ' از ' + toPersianDigits(galleryItems.length);
    }
  }

  window.openLightbox = function (src, caption) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    const foundIdx = galleryItems.findIndex(function (el) {
      return el.getAttribute('data-gallery-src') === src;
    });
    if (foundIdx !== -1) {
      renderLightboxAt(foundIdx);
    } else {
      const imgEl = document.getElementById('lightbox-img');
      const capEl = document.getElementById('lightbox-caption');
      const counterEl = document.getElementById('lightbox-counter');
      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = caption;
      }
      if (capEl) capEl.textContent = caption;
      if (counterEl) counterEl.textContent = '';
    }
    openModalEl(lightbox);
  };

  window.closeLightbox = function () {
    closeModalEl(document.getElementById('lightbox'));
  };

  window.lightboxNext = function () {
    renderLightboxAt(currentGalleryIndex + 1);
  };

  window.lightboxPrev = function () {
    renderLightboxAt(currentGalleryIndex - 1);
  };

  // --- 6. مودال اخبار و رویدادها (news.html) ---
  window.openNewsModal = function (title, meta, body) {
    const modal = document.getElementById('news-modal');
    if (!modal) return;
    document.getElementById('news-modal-title').textContent = title;
    document.getElementById('news-modal-meta').textContent = meta;
    document.getElementById('news-modal-body').textContent = body;
    openModalEl(modal);
  };

  window.closeNewsModal = function () {
    closeModalEl(document.getElementById('news-modal'));
  };

  // --- 7. مودال شناسنامه و چکیده مقالات علمی (index.html و research.html) ---
  const RESEARCH_PAPERS = {
    'social-capital-2013': {
      badge: 'مقاله پژوهشی — ۲۰۱۳',
      titleFa: 'مطالعه سرمایه اجتماعی در اشعار نصیر پایه‌گذار، «سلطان جناس در ایران»',
      titleEn: 'Study the social capital in Nassir Payegozar’s poems, “Sultan of pun in Iran”',
      authors: 'Ibrahim Gebleh Arbatan, Kamran Pashaei Fakhri, Ibrahim Eghbali',
      journal: 'Journal of Applied Science and Agriculture, 8(5): 510–514, October 2013',
      affiliation: 'Department of Persian Language and Literature, Tabriz Branch, Islamic Azad University; Associate Professor, Tabriz University',
      keywords: 'نصیر پایه‌گذار، سرمایه اجتماعی، انسجام اجتماعی، مشارکت اجتماعی (Nassir Payegozar, social capital, social integration, social participation)',
      abstract: 'سرمایه اجتماعی مفهومی بنیادین است که ابعاد گوناگون حیات فردی و جمعی انسان را دربر می‌گیرد و پایبندی به اصول آن جوامع را در دستیابی به اهداف فرهنگی و اجتماعی یاری می‌رساند. این پژوهش به بررسی مؤلفه‌های سرمایه اجتماعی شامل اعتماد، مشارکت اجتماعی، انسجام اجتماعی، تعهد، مسئولیت‌پذیری، عدالت، صداقت، شایسته‌سالاری، خویشتن‌داری، پرهیز از حسادت و صبر در اشعار فارسی و ترکی نصیر پایه‌گذار (معروف به «سلطان جناس در ایران») می‌پردازد.',
      citation: 'Arbatan, I. G., Pashaei Fakhri, K., & Eghbali, I. (2013). Study the social capital in Nassir Payegozar’s poems, "Sultan of pun in Iran". Journal of Applied Science and Agriculture, 8(5), 510–514.'
    },
    'hydar-baba-2012': {
      badge: 'مقاله پژوهشی — ۲۰۱۲',
      titleFa: 'تجلی قرآن در منظومه «حیدربابایه سلام»',
      titleEn: 'Manifestation of Quran in “Hydar Baba ya Salam” (Greeting To Hydar Baba)',
      authors: 'Ibrahim Gebleh Arbatan, Dr. Ibrahim Egbali, Sakineh Faraji Shabiluei',
      journal: 'Journal of Basic and Applied Scientific Research, 2(12): 13044–13050, 2012 (ISSN 2090-4304)',
      affiliation: 'Islamic Azad University (Tabriz Branch); Tabriz University; Rodhen Islamic Azad University',
      keywords: 'شهریار، حیدربابا، قرآن، روایات (Shahriar, Hydar Baba, Quran, narratives)',
      abstract: 'منظومه «حیدربابایه سلام» اثر ملی و بین‌المللی سید محمدحسین بهجت تبریزی (شهریار) به زبان ترکی آذربایجانی در سال ۱۹۵۴ سروده شده است. این مقاله در مطالعه‌ای تطبیقی، پیوندهای معنایی، تلمیحات و بازتاب مفاهیم قرآنی و روایات ائمه معصومین(ع) را در بندهای برجسته منظومه «حیدربابایه سلام» بررسی می‌کند و جایگاه قرآن و آموزه‌های دینی را در جهان‌بینی شاعر تبیین می‌نماید.',
      citation: 'Arbatan, I. G., Egbali, I., & Faraji Shabiluei, S. (2012). Manifestation of Quran in "Hydar Baba ya Salam" (Greeting To Hydar Baba). Journal of Basic and Applied Scientific Research, 2(12), 13044–13050.'
    }
  };

  let currentCitationText = '';

  window.openPaperModal = function (paperId) {
    const modal = document.getElementById('paper-modal');
    const paper = RESEARCH_PAPERS[paperId];
    if (!modal || !paper) return;
    document.getElementById('paper-modal-badge').textContent = paper.badge;
    document.getElementById('paper-modal-title-fa').textContent = paper.titleFa;
    document.getElementById('paper-modal-title-en').textContent = paper.titleEn;
    document.getElementById('paper-modal-authors').textContent = paper.authors;
    document.getElementById('paper-modal-journal').textContent = paper.journal;
    document.getElementById('paper-modal-affiliation').textContent = paper.affiliation;
    document.getElementById('paper-modal-keywords').textContent = paper.keywords;
    document.getElementById('paper-modal-abstract').textContent = paper.abstract;
    document.getElementById('paper-modal-citation').textContent = paper.citation;
    currentCitationText = paper.citation;
    const copyFeedback = document.getElementById('paper-copy-status');
    if (copyFeedback) copyFeedback.textContent = 'کپی ارجاع علمی';
    openModalEl(modal);
  };

  window.closePaperModal = function () {
    closeModalEl(document.getElementById('paper-modal'));
  };

  const copyCitationBtn = document.getElementById('copy-citation-btn');
  if (copyCitationBtn) {
    copyCitationBtn.addEventListener('click', function () {
      if (!currentCitationText) return;
      const statusEl = document.getElementById('paper-copy-status');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentCitationText).then(function () {
          if (statusEl) statusEl.textContent = 'ارجاع علمی کپی شد';
        }).catch(function () {
          if (statusEl) statusEl.textContent = 'متن ارجاع در کادر زیر قابل کپی است';
        });
      } else {
        if (statusEl) statusEl.textContent = 'متن ارجاع در کادر زیر قابل کپی است';
      }
    });
  }

  // --- 8. پیش‌انتخاب دوره از دکمه کارت‌های دوره (courses.html) ---
  document.querySelectorAll('[data-select-course]').forEach(function (link) {
    link.addEventListener('click', function () {
      const courseValue = link.getAttribute('data-select-course');
      const selectEl = document.getElementById('reg-course');
      if (selectEl && courseValue) {
        selectEl.value = courseValue;
      }
    });
  });

  // --- 9. فرم پیش‌ثبت‌نام دوره (courses.html) — بدون ادعای ارسال به سرور ---
  const courseForm = document.getElementById('course-form');
  const courseMsg = document.getElementById('course-form-msg');
  if (courseForm && courseMsg) {
    courseForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const course = document.getElementById('reg-course').value.trim();
      const notes = document.getElementById('reg-notes').value.trim();

      courseMsg.classList.remove(
        'hidden',
        'bg-light-error-container',
        'text-light-on-error-container',
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );
      courseMsg.innerHTML = '';

      if (!name || !phone || !course) {
        courseMsg.classList.add('bg-light-error-container', 'text-light-on-error-container');
        courseMsg.textContent = 'لطفاً نام و نام خانوادگی، شماره تماس و عنوان دوره را تکمیل نمایید.';
        return;
      }

      const summaryText =
        'درخواست پیش‌ثبت‌نام دوره آموزشی\n' +
        'نام و نام خانوادگی: ' + name + '\n' +
        'شماره تماس: ' + phone + '\n' +
        (email ? 'ایمیل: ' + email + '\n' : '') +
        'دوره انتخابی: ' + course + '\n' +
        (notes ? 'توضیحات: ' + notes : '');

      courseMsg.classList.add('bg-light-secondary-container', 'text-light-on-secondary-container');

      const p = document.createElement('p');
      p.textContent =
        'اطلاعات فرم در مرورگر شما بررسی و آماده شد. این پایگاه کاملاً ایستا است و اطلاعات روی هیچ سروری ارسال یا ذخیره نمی‌شود؛ برای هماهنگی نهایی با شماره ۰۹۱۴۸۳۲۸۱۳۶ تماس بگیرید یا متن آماده زیر را کپی و ارسال کنید.';

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'mt-3 flex flex-wrap items-center gap-2';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change';
      copyBtn.textContent = 'کپی متن درخواست آماده';
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summaryText).then(function () {
            copyBtn.textContent = 'متن درخواست کپی شد';
          });
        }
      });

      actionsWrap.appendChild(copyBtn);
      courseMsg.appendChild(p);
      courseMsg.appendChild(actionsWrap);
      courseForm.reset();
    });
  }

  // --- 10. فرم تماس با من (contact.html) — بدون ادعای ارسال به سرور ---
  const contactForm = document.getElementById('contact-form');
  const contactMsg = document.getElementById('contact-msg');
  if (contactForm && contactMsg) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const subject = document.getElementById('c-subject').value.trim();
      const body = document.getElementById('c-body').value.trim();

      contactMsg.classList.remove(
        'hidden',
        'bg-light-error-container',
        'text-light-on-error-container',
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );
      contactMsg.innerHTML = '';

      if (!name || !email || !subject || !body) {
        contactMsg.classList.add('bg-light-error-container', 'text-light-on-error-container');
        contactMsg.textContent = 'لطفاً تمام فیلدهای ستاره‌دار را تکمیل فرمایید.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        contactMsg.classList.add('bg-light-error-container', 'text-light-on-error-container');
        contactMsg.textContent = 'لطفاً یک نشانی ایمیل معتبر وارد کنید.';
        return;
      }

      const formattedMsg =
        'پیام جدید از وب‌سایت\n' +
        'فرستنده: ' + name + '\n' +
        'ایمیل: ' + email + '\n' +
        'موضوع: ' + subject + '\n' +
        'متن پیام:\n' + body;

      contactMsg.classList.add('bg-light-secondary-container', 'text-light-on-secondary-container');

      const p = document.createElement('p');
      p.textContent =
        'پیام شما در مرورگر بررسی و آماده شد. در این نسخه ایستا ارسال خودکار به سرور انجام نمی‌شود؛ لطفاً برای ارتباط مستقیم با شماره ۰۹۱۴۸۳۲۸۱۳۶ یا دفتر ۰۴۱۳۳۳۹۳۱۹۰ تماس بگیرید یا متن آماده پیام را کپی کنید.';

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'mt-3 flex flex-wrap items-center gap-2';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change';
      copyBtn.textContent = 'کپی متن پیام آماده';
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(formattedMsg).then(function () {
            copyBtn.textContent = 'متن پیام کپی شد';
          });
        }
      });

      actionsWrap.appendChild(copyBtn);
      contactMsg.appendChild(p);
      contactMsg.appendChild(actionsWrap);
      contactForm.reset();
    });
  }

  // --- 11. کلیدهای صفحه‌کلید برای بستن مودال‌ها و حرکت در گالری ---
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (activeModal) {
        closeModalEl(activeModal);
      }
      closeMobileMenu();
    } else if (activeModal && activeModal.id === 'lightbox') {
      if (e.key === 'ArrowLeft') {
        window.lightboxNext();
      } else if (e.key === 'ArrowRight') {
        window.lightboxPrev();
      }
    }
  });
})();
