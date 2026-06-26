/* ============================================================
   ALMIGHTY GYM — MAIN SCRIPT
   Interactive, Responsive & Ultra Fast
   Author: Dhruv | dhruvdeveloper.me
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== DYNAMIC CONTACT SETTINGS OVERRIDE ====================
  // Load settings from localStorage or fallback to defaults
  const defaults = {
    phone: '+91 99999 99999',
    whatsapp: '919999999999',
    email: 'info@almightygym.in',
    address: '123 Power Street, Fitness Nagar, New Delhi — 110001'
  };

  const settings = JSON.parse(localStorage.getItem('gym_settings')) || defaults;

  // Apply settings to index.html dynamically
  applyDynamicSettings(settings);

  function applyDynamicSettings(set) {
    // 1. Phone Numbers
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
      link.href = `tel:${set.phone}`;
      link.textContent = set.phone;
    });
    // Footer or other static phone paragraphs
    const phoneParagraphs = document.querySelectorAll('.f-contact p, .ci p');
    phoneParagraphs.forEach(p => {
      if (p.innerHTML.includes('fa-phone')) {
        p.innerHTML = `<i class="fas fa-phone"></i> ${set.phone}`;
      }
    });

    // 2. Email Addresses
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
      link.href = `mailto:${set.email}`;
      link.textContent = set.email;
    });
    const emailParagraphs = document.querySelectorAll('.f-contact p, .ci p');
    emailParagraphs.forEach(p => {
      if (p.innerHTML.includes('fa-envelope')) {
        p.innerHTML = `<i class="fas fa-envelope"></i> ${set.email}`;
      }
    });

    // 3. Addresses
    // Change address in footer contact, welcome details, or contacts block
    const addressElements = document.querySelectorAll('.ci h4 + p, .f-contact p');
    addressElements.forEach(el => {
      if (el.parentElement.innerHTML.includes('fa-map-marker-alt') || el.previousElementSibling?.textContent.toLowerCase() === 'address') {
        if (el.parentElement.innerHTML.includes('fa-map-marker-alt')) {
          el.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${set.address}`;
        } else {
          el.textContent = set.address;
        }
      }
    });

    // 4. WhatsApp Links
    const waLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
    waLinks.forEach(link => {
      // Retain custom preset text if any, but replace the phone number part
      const url = new URL(link.href);
      const textParam = url.searchParams.get('text') || "Hi Almighty Gym, I want to join!";
      link.href = `https://wa.me/${set.whatsapp}?text=${encodeURIComponent(textParam)}`;
    });
  }

  // ==================== LOADER ====================
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hide');
      }, 400);
    });
    if (document.readyState === 'complete') {
      setTimeout(() => {
        loader.classList.add('hide');
      }, 400);
    }
  }

  // ==================== AUTO SLIDE-IN POPUP FORM ON LOAD ====================
  const welcomeModal = document.getElementById('welcomeModal');
  const welcomeClose = document.getElementById('welcomeModalClose');
  const welcomeSkip = document.getElementById('welcomeSkip');

  if (welcomeModal) {
    setTimeout(() => {
      welcomeModal.classList.add('show');
      document.body.style.overflow = 'hidden'; // Disable scroll
    }, 1200);

    const closeWelcome = (e) => {
      if (e) e.preventDefault();
      welcomeModal.classList.remove('show');
      document.body.style.overflow = ''; // Restore scroll
    };

    welcomeClose.addEventListener('click', closeWelcome);
    if (welcomeSkip) welcomeSkip.addEventListener('click', closeWelcome);
    welcomeModal.addEventListener('click', (e) => {
      if (e.target === welcomeModal) closeWelcome();
    });
  }

  // ==================== FLOATING FORM MODAL (CLICK TRIGGER) ====================
  const formModal = document.getElementById('formModal');
  const formFloatBtn = document.getElementById('formFloat');
  const fmodalClose = document.getElementById('fmodalClose');
  const openModalBtns = document.querySelectorAll('.open-modal-btn, #aboutJoinBtn');

  if (formModal) {
    const openFModal = (e) => {
      if (e) e.preventDefault();
      formModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };

    const closeFModal = (e) => {
      if (e) e.preventDefault();
      formModal.classList.remove('show');
      document.body.style.overflow = '';
    };

    if (formFloatBtn) formFloatBtn.addEventListener('click', openFModal);
    if (fmodalClose) fmodalClose.addEventListener('click', closeFModal);
    
    openModalBtns.forEach(btn => {
      btn.addEventListener('click', openFModal);
    });

    formModal.addEventListener('click', (e) => {
      if (e.target === formModal) closeFModal();
    });
  }

  // ==================== NAVBAR SCROLL EFFECT ====================
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // ==================== HAMBURGER MENU ====================
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinksContainer.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // ==================== DARK / LIGHT THEME TOGGLE ====================
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'fas fa-sun';
      themeIcon.style.color = '#c9a84c';
    } else {
      themeIcon.className = 'fas fa-moon';
      themeIcon.style.color = '';
    }
  }

  // ==================== ACTIVE LINK ON SCROLL ====================
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.clientHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ==================== COUNTER ANIMATION ====================
  const stats = document.querySelectorAll('.stat-n');
  const startCounters = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const speed = 1500 / target;
      let count = 0;

      const update = () => {
        count += Math.ceil(target / 100);
        if (count >= target) {
          stat.innerText = target;
        } else {
          stat.innerText = count;
          setTimeout(update, speed * 5);
        }
      };
      update();
    });
  };

  setTimeout(() => {
    startCounters();
  }, 800);

  // ==================== GALLERY FILTERING ====================
  const tabs = document.querySelectorAll('.tab');
  const gitems = document.querySelectorAll('.gitem');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      gitems.forEach(item => {
        item.style.transform = 'scale(0.85)';
        item.style.opacity = '0';

        setTimeout(() => {
          if (filter === 'all' || item.getAttribute('data-cat') === filter) {
            item.classList.remove('hidden');
            setTimeout(() => {
              item.style.transform = 'scale(1)';
              item.style.opacity = '1';
            }, 50);
          } else {
            item.classList.add('hidden');
          }
        }, 300);
      });
    });
  });

  // ==================== REVIEWS CAROUSEL ====================
  const track = document.getElementById('reviewsTrack');
  const rcards = document.querySelectorAll('.r-card');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');

  if (track && rcards.length > 0) {
    let currentIndex = 0;
    const gap = 22;

    const getItemsPerView = () => {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    const maxIndex = () => Math.max(0, rcards.length - getItemsPerView());

    const updateCarousel = () => {
      const cardWidth = rcards[0].offsetWidth;
      const offset = currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      const dots = document.querySelectorAll('.car-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    };

    // Create Dots
    const dotsCount = rcards.length - getItemsPerView() + 1;
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < Math.max(1, dotsCount); i++) {
        const dot = document.createElement('button');
        dot.className = `car-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateCarousel();
        });
        dotsContainer.appendChild(dot);
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex()) currentIndex++;
        else currentIndex = 0;
        updateCarousel();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) currentIndex--;
        else currentIndex = maxIndex();
        updateCarousel();
      });
    }

    // Auto Play
    let auto = setInterval(() => {
      if (currentIndex < maxIndex()) currentIndex++;
      else currentIndex = 0;
      updateCarousel();
    }, 4000);

    const carousel = document.getElementById('reviewsCarousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(auto));
      carousel.addEventListener('mouseleave', () => {
        auto = setInterval(() => {
          if (currentIndex < maxIndex()) currentIndex++;
          else currentIndex = 0;
          updateCarousel();
        }, 4000);
      });
    }

    window.addEventListener('resize', () => {
      currentIndex = Math.min(currentIndex, maxIndex());
      updateCarousel();
    });
  }

  // ==================== BACK TO TOP ====================
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btt.classList.add('show');
      else btt.classList.remove('show');
    });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================== PERSIST SUBMISSIONS TO LOCAL STORAGE ====================
  // KEY must match almightyadmin.html → const K_LEADS = 'almighty_leads'
  const saveSubmission = (data) => {
    const existing = JSON.parse(localStorage.getItem('almighty_leads')) || [];
    existing.push({
      id: Date.now(),
      timestamp: new Date().toLocaleString('en-IN'),
      ...data
    });
    localStorage.setItem('almighty_leads', JSON.stringify(existing));
    // Dispatch storage event so admin panel on same tab also refreshes
    window.dispatchEvent(new StorageEvent('storage', { key: 'almighty_leads' }));
  };

  // ==================== FORM SUBMISSIONS HANDLER ====================
  const initForm = (formId, successId, isWelcome = false) => {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);

    if (form && success) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const inputs = form.querySelectorAll('input[required]');

        inputs.forEach(input => {
          if (!input.value.trim()) {
            valid = false;
            input.style.borderColor = 'var(--red)';
          } else {
            input.style.borderColor = 'var(--bdr)';
          }
        });

        if (valid) {
          const btn = form.querySelector('button[type="submit"]');
          const original = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
          btn.disabled = true;

          // Capture form data
          let formData = {};
          if (formId === 'welcomeForm') {
            formData = {
              name: document.getElementById('wfName').value.trim(),
              phone: document.getElementById('wfPhone').value.trim(),
              email: 'N/A',
              plan: document.getElementById('wfPlan').value || 'Free Trial Booking',
              goal: 'Welcome Auto Popup Free Trial Lead'
            };
          } else if (formId === 'contactForm') {
            formData = {
              name: document.getElementById('fname').value.trim(),
              phone: document.getElementById('fphone').value.trim(),
              email: document.getElementById('femail').value.trim(),
              plan: document.getElementById('fplan').value || 'General Enquiry',
              goal: document.getElementById('fmsg').value.trim() || 'No message provided'
            };
          } else if (formId === 'modalContactForm') {
            formData = {
              name: document.getElementById('mfname').value.trim(),
              phone: document.getElementById('mfphone').value.trim(),
              email: document.getElementById('mfemail').value.trim(),
              plan: document.getElementById('mfplan').value || 'General Enquiry',
              goal: document.getElementById('mfgoal').value.trim() || 'No message provided'
            };
          }

          // Save to static database (localStorage)
          saveSubmission(formData);

          setTimeout(() => {
            form.reset();
            btn.innerHTML = original;
            btn.disabled = false;
            success.style.display = 'flex';

            setTimeout(() => {
              success.style.display = 'none';
              // If welcome modal or slide modal, close it smoothly
              if (isWelcome) {
                const wm = document.getElementById('welcomeModal');
                if (wm) {
                  wm.classList.remove('show');
                  document.body.style.overflow = '';
                }
              } else if (formId === 'modalContactForm') {
                const fm = document.getElementById('formModal');
                if (fm) {
                  fm.classList.remove('show');
                  document.body.style.overflow = '';
                }
              }
            }, 3000);
          }, 1200);
        }
      });
    }
  };

  initForm('welcomeForm', 'wfSuccess', true);
  initForm('contactForm', 'formSuccess');
  initForm('modalContactForm', 'modalFormSuccess');

  // ==================== ON-SCROLL REVEAL ====================
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealOnScroll = () => {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
