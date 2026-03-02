document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const scrollButtons = document.querySelectorAll('[data-scroll]');
  const form = document.querySelector('.contact-form');
  const formStatus = document.querySelector('.form-status');
  const quizForm = document.querySelector('.quiz-form');
  const quizResult = document.querySelector('.quiz-result');
  const yearSpan = document.getElementById('year');
  const themeToggle = document.querySelector('.theme-toggle');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  scrollButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = btn.getAttribute('data-scroll');
      if (!target) return;
      const el = document.querySelector(target);
      if (!el) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const offset = rect.top + window.scrollY - 72;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  if (quizForm && quizResult) {
    const button = quizForm.querySelector('button[type="button"]');
    button?.addEventListener('click', () => {
      const selects = quizForm.querySelectorAll('select');
      const [goal, type, pref] = [...selects].map((el) => el.value);

      let message = 'We recommend starting with Luminescence Serum and Cloud Crème for a balanced ritual.';

      if (goal.includes('radiance')) {
        message =
          'Begin with Luminescence Serum morning and night, then layer Cloud Crème to seal in luminosity.';
      } else if (goal.includes('hydration')) {
        message =
          'Cloud Crème as your daily anchor, paired with Velvet Dew at night, will cushion skin in long-lasting moisture.';
      } else if (goal.includes('shine')) {
        message =
          'Opt for a lighter layer of Cloud Crème by day and Velvet Dew in targeted areas for a soft, controlled glow.';
      } else if (goal.includes('sensitive')) {
        message =
          'Introduce Luminescence Serum slowly, then pair with a comforting barrier of Cloud Crème for calm radiance.';
      }

      if (pref.includes('Minimal')) {
        message += ' Keep it minimal: 2–3 steps you can sustain every day.';
      } else if (pref.includes('Indulgent')) {
        message += ' Layer generously and take your time—your ritual is a moment of ceremony.';
      }

      quizResult.textContent = message;
    });
  }

  if (form && formStatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.classList.remove('success', 'error');

      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();

      if (!name || !email) {
        formStatus.textContent = 'Please share at least your name and a valid email.';
        formStatus.classList.add('error');
        return;
      }

      formStatus.textContent = 'Thank you — we’ll be in touch with a tailored ritual soon.';
      formStatus.classList.add('success');
      form.reset();
    });
  }

  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.testimonial'));
    const dotsContainer = slider.querySelector('.slider-dots');
    if (slides.length > 0 && dotsContainer) {
      let activeIndex = 0;

      const renderDots = () => {
        dotsContainer.innerHTML = '';
        slides.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          if (i === activeIndex) dot.classList.add('active');
          dot.addEventListener('click', () => {
            setActive(i);
          });
          dotsContainer.appendChild(dot);
        });
      };

      const setActive = (index) => {
        slides[activeIndex].classList.remove('active');
        activeIndex = index;
        slides[activeIndex].classList.add('active');
        dotsContainer.querySelectorAll('button').forEach((dot, i) => {
          dot.classList.toggle('active', i === activeIndex);
        });
      };

      renderDots();

      let interval = setInterval(() => {
        setActive((activeIndex + 1) % slides.length);
      }, 6500);

      slider.addEventListener('mouseenter', () => clearInterval(interval));
      slider.addEventListener('mouseleave', () => {
        interval = setInterval(() => {
          setActive((activeIndex + 1) % slides.length);
        }, 6500);
      });
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('theme-night');
    });
  }
});

