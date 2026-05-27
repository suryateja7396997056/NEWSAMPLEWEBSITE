/**
 * ============================================
 * ASTER RAMESH HOSPITAL
 * Main JavaScript - Vanilla JS (Production Ready)
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initBackToTop();
  initThemeToggle();
  initCounters();
  initTestimonialCarousel();
  initSmoothScroll();
  initScrollAnimations();
  initFormValidation();
  initActiveNavLink();
  initFAQAccordion();
  initServiceFilters();       // For services.html
  initDoctorFilters();        // For doctors.html
  initAppointmentModal();
});

/* ============================================
   1. LOADING SCREEN
   ============================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Simulate premium loading experience
  setTimeout(() => {
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    
    // Trigger entrance animations after load
    document.body.classList.add('loaded');
  }, 1100);
}

/* ============================================
   2. STICKY NAVBAR + SCROLL BEHAVIOR
   ============================================ */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
  });
}

/* ============================================
   3. MOBILE HAMBURGER MENU
   ============================================ */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking links
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close button
  const closeBtn = mobileMenu.querySelector('.close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ============================================
   4. SCROLL PROGRESS BAR
   ============================================ */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${scrollPercent}%`;
  });
}

/* ============================================
   5. BACK TO TOP BUTTON
   ============================================ */
function initBackToTop() {
  const backToTop = document.getElementById('back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   6. DARK / LIGHT THEME TOGGLE
   ============================================ */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(toggle, savedTheme);

  toggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(toggle, newTheme);
  });
}

function updateThemeIcon(toggle, theme) {
  toggle.innerHTML = theme === 'dark' 
    ? '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10l1.4 1.4M3 12h2m14 0h2M5.6 18.4l1.4-1.4m10-10l1.4-1.4M12 19a7 7 0 110-14 7 7 0 010 14z"/></svg>'
    : '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';
}

/* ============================================
   7. ANIMATED COUNTERS
   ============================================ */
function initCounters() {
  const counters = document.querySelectorAll('.counter-number');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => {
          animateCounter(counter);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.6 });

  const counterSection = document.querySelector('.counter-grid');
  if (counterSection) observer.observe(counterSection);
}

function animateCounter(counter) {
  const target = parseInt(counter.getAttribute('data-target'));
  const duration = 1600;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      counter.textContent = target.toLocaleString() + (counter.dataset.suffix || '');
      clearInterval(timer);
    } else {
      counter.textContent = Math.floor(current).toLocaleString() + (counter.dataset.suffix || '');
    }
  }, 16);
}

/* ============================================
   8. TESTIMONIAL CAROUSEL
   ============================================ */
let currentTestimonial = 0;

function initTestimonialCarousel() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  if (slides.length === 0) return;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
  }

  function nextSlide() {
    currentTestimonial = (currentTestimonial + 1) % slides.length;
    showSlide(currentTestimonial);
  }

  function prevSlide() {
    currentTestimonial = (currentTestimonial - 1 + slides.length) % slides.length;
    showSlide(currentTestimonial);
  }

  // Auto-rotate every 5.5 seconds
  let autoSlide = setInterval(nextSlide, 5500);

  // Controls
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      clearInterval(autoSlide);
      nextSlide();
      autoSlide = setInterval(nextSlide, 5500);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      clearInterval(autoSlide);
      prevSlide();
      autoSlide = setInterval(nextSlide, 5500);
    });
  }

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { clearInterval(autoSlide); nextSlide(); }
    if (e.key === 'ArrowLeft')  { clearInterval(autoSlide); prevSlide(); }
  });

  // Touch swipe support
  let touchStartX = 0;
  const carousel = document.querySelector('.testimonial-carousel');

  if (carousel) {
    carousel.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 60) nextSlide();
      if (touchEndX > touchStartX + 60) prevSlide();
      clearInterval(autoSlide);
      autoSlide = setInterval(nextSlide, 5500);
    });
  }

  // Show first slide
  showSlide(0);
}

/* ============================================
   9. SMOOTH SCROLL + ACTIVE NAV
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ============================================
   10. SCROLL REVEAL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    '.speciality-card, .card, .glass, .counter-item, .facility-card'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
      observer.observe(el);
    });
  }
}

/* ============================================
   11. FORM VALIDATION (Contact + Appointment)
   ============================================ */
function initFormValidation() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          showFieldError(input, 'This field is required');
        } else {
          clearFieldError(input);
        }
      });

      // Email validation
      const email = form.querySelector('input[type="email"]');
      if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
          isValid = false;
          showFieldError(email, 'Please enter a valid email address');
        }
      }

      if (isValid) {
        handleFormSuccess(form);
      }
    });

    // Real-time validation
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => clearFieldError(input));
    });
  });
}

function showFieldError(input, message) {
  clearFieldError(input);
  input.style.borderColor = '#E11D48';
  
  const error = document.createElement('div');
  error.className = 'field-error';
  error.style.cssText = 'color:#E11D48;font-size:0.8rem;margin-top:6px;';
  error.textContent = message;
  input.parentNode.appendChild(error);
}

function clearFieldError(input) {
  input.style.borderColor = '';
  const error = input.parentNode.querySelector('.field-error');
  if (error) error.remove();
}

function handleFormSuccess(form) {
  const originalContent = form.innerHTML;
  
  form.innerHTML = `
    <div style="text-align:center; padding: 40px 20px;">
      <div style="width:72px;height:72px;background:linear-gradient(135deg,#00B4D8,#0077B6);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
        <svg width="36" height="36" fill="white" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>
      </div>
      <h3 style="color:#0A2540;margin-bottom:12px;">Thank You!</h3>
      <p style="color:#64748B;">Your request has been submitted successfully. Our team will contact you within 2 hours.</p>
    </div>
  `;

  setTimeout(() => {
    form.innerHTML = originalContent;
    form.reset();
  }, 4800);
}

/* ============================================
   12. FAQ ACCORDION
   ============================================ */
function initFAQAccordion() {
  const faqs = document.querySelectorAll('.faq-item');
  if (faqs.length === 0) return;

  faqs.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      faqs.forEach(f => {
        f.classList.remove('open');
        const ans = f.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ============================================
   13. SERVICES PAGE - SEARCH + FILTERS
   ============================================ */
function initServiceFilters() {
  const searchInput = document.getElementById('service-search');
  const filterButtons = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (serviceCards.length === 0) return;

  // Search
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterServices(searchInput.value, filterButtons, serviceCards);
    });
  }

  // Category Filters
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.filter;
      filterServices(searchInput ? searchInput.value : '', filterButtons, serviceCards, category);
    });
  });
}

function filterServices(searchTerm, filterButtons, cards, activeCategory = 'all') {
  const term = searchTerm.toLowerCase().trim();

  cards.forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
    const category = card.dataset.category || 'all';

    const matchesSearch = !term || title.includes(term) || desc.includes(term);
    const matchesCategory = activeCategory === 'all' || category === activeCategory;

    card.style.display = (matchesSearch && matchesCategory) ? 'block' : 'none';
  });
}

/* ============================================
   14. DOCTORS PAGE - FILTERS
   ============================================ */
function initDoctorFilters() {
  const filterButtons = document.querySelectorAll('.doctor-filter-btn');
  const doctorCards = document.querySelectorAll('.doctor-card');

  if (doctorCards.length === 0) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const dept = btn.dataset.department;

      doctorCards.forEach(card => {
        if (dept === 'all') {
          card.style.display = 'block';
        } else {
          card.style.display = card.dataset.department === dept ? 'block' : 'none';
        }
      });
    });
  });
}

/* ============================================
   15. APPOINTMENT MODAL
   ============================================ */
function initAppointmentModal() {
  const modal = document.getElementById('appointment-modal');
  const openBtns = document.querySelectorAll('[data-open-appointment]');
  const closeBtns = document.querySelectorAll('[data-close-modal]');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ============================================
   16. UTILITY: Copy to Clipboard (Contact)
   ============================================ */
window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.createElement('div');
    toast.textContent = 'Copied to clipboard';
    toast.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#0A2540;color:white;padding:12px 24px;border-radius:9999px;font-size:0.9rem;box-shadow:0 10px 30px rgba(0,0,0,0.3);z-index:99999';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
  });
};

// Expose key functions globally if needed
window.AsterRameshHospital = {
  openAppointmentModal: () => {
    const modal = document.getElementById('appointment-modal');
    if (modal) modal.classList.add('active');
  }
};