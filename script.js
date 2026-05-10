/* ========================================
   La Maison Doree - Interactive JavaScript
   ======================================== */

(function () {
  'use strict';

  // --- Loading Screen ---
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 2200);
  });

  // --- Cursor Glow ---
  const cursorGlow = document.getElementById('cursor-glow');
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
      if (!cursorGlow.classList.contains('active')) {
        cursorGlow.classList.add('active');
      }
    });
    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('active');
    });
  }

  // --- Navbar Scroll ---
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('.section');

  function onScroll() {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top
    if (scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- Hero Particles ---
  const particlesContainer = document.getElementById('hero-particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
    particle.style.animationDelay = (Math.random() * 8) + 's';
    particlesContainer.appendChild(particle);
  }

  // --- Scroll Animations ---
  const scrollElements = document.querySelectorAll('.scroll-animate');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  scrollElements.forEach((el) => observer.observe(el));

  // --- Animated Counters ---
  const counters = document.querySelectorAll('.counter-number');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();

            function updateCounter(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * target);

              if (target >= 1000) {
                counter.textContent = current.toLocaleString() + '+';
              } else {
                counter.textContent = current;
              }

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              }
            }

            requestAnimationFrame(updateCounter);
          });
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const aboutCounters = document.querySelector('.about-counters');
  if (aboutCounters) {
    counterObserver.observe(aboutCounters);
  }

  // --- Menu Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      menuCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hide');
          card.classList.add('show');
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });

  // --- Countdown Timer ---
  const offerTimers = document.querySelectorAll('.offer-timer');

  offerTimers.forEach((timer) => {
    const hours = parseInt(timer.getAttribute('data-hours')) || 48;
    const endTime = Date.now() + hours * 60 * 60 * 1000;

    function updateTimer() {
      const remaining = endTime - Date.now();
      if (remaining <= 0) {
        timer.querySelector('.timer-hours').textContent = '00';
        timer.querySelector('.timer-mins').textContent = '00';
        timer.querySelector('.timer-secs').textContent = '00';
        return;
      }

      const h = Math.floor(remaining / (1000 * 60 * 60));
      const m = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((remaining % (1000 * 60)) / 1000);

      timer.querySelector('.timer-hours').textContent = String(h).padStart(2, '0');
      timer.querySelector('.timer-mins').textContent = String(m).padStart(2, '0');
      timer.querySelector('.timer-secs').textContent = String(s).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  });

  // --- Reservation Form ---
  const form = document.getElementById('reservation-form');
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');

  // Set min date to today
  const dateInput = document.getElementById('res-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  function validateField(input) {
    const group = input.closest('.form-group');
    const error = group.querySelector('.form-error');
    let message = '';

    if (input.required && !input.value.trim()) {
      message = 'This field is required';
    } else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        message = 'Please enter a valid email';
      }
    } else if (input.type === 'tel' && input.value) {
      const phoneRegex = /^[+]?[\d\s()-]{7,}$/;
      if (!phoneRegex.test(input.value)) {
        message = 'Please enter a valid phone number';
      }
    }

    if (message) {
      group.classList.add('error');
      error.textContent = message;
      return false;
    } else {
      group.classList.remove('error');
      error.textContent = '';
      return true;
    }
  }

  // Real-time validation
  form.querySelectorAll('input, select').forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll('input, select');
    let isValid = true;

    inputs.forEach((input) => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    if (isValid) {
      modal.classList.add('active');
      form.reset();
    }
  });

  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // --- Testimonial Slider ---
  const track = document.getElementById('testimonial-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;
  let autoplayInterval;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.testimonial-dot');

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % cards.length);
  }

  function prevSlide() {
    goToSlide((currentSlide - 1 + cards.length) % cards.length);
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  startAutoplay();

  // Touch support for slider
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
      resetAutoplay();
    }
  }, { passive: true });

  // --- Gallery Lightbox ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let lightboxIndex = 0;
  const galleryImages = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    galleryImages.push(img.src);

    item.addEventListener('click', () => {
      lightboxIndex = index;
      openLightbox();
    });
  });

  function openLightbox() {
    lightboxImg.src = galleryImages[lightboxIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
      closeLightbox();
    }
  });

  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[lightboxIndex];
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[lightboxIndex];
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
      lightboxImg.src = galleryImages[lightboxIndex];
    }
    if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
      lightboxImg.src = galleryImages[lightboxIndex];
    }
  });

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input.value.trim()) {
      input.value = '';
      input.placeholder = 'Subscribed!';
      setTimeout(() => {
        input.placeholder = 'Your email address';
      }, 2000);
    }
  });

  // --- Music Toggle ---
  const musicToggle = document.getElementById('music-toggle');
  let audioCtx = null;
  let isPlaying = false;
  let oscillators = [];

  function createAmbientMusic() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.03;
    masterGain.connect(audioCtx.destination);

    const notes = [261.63, 329.63, 392.0, 523.25];

    notes.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.25;
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      oscillators.push(osc);

      // Subtle frequency modulation
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.value = 0.1 + Math.random() * 0.2;
      lfoGain.gain.value = 2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();
      oscillators.push(lfo);
    });

    return masterGain;
  }

  musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
      createAmbientMusic();
      musicToggle.classList.add('playing');
      isPlaying = true;
    } else {
      if (audioCtx) {
        audioCtx.close();
        audioCtx = null;
        oscillators = [];
      }
      musicToggle.classList.remove('playing');
      isPlaying = false;
    }
  });

  // --- Parallax Effect ---
  const heroBg = document.querySelector('.hero-bg');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `scale(${1.05 + scrollY * 0.0001}) translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
