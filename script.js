const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const modal = document.getElementById('service-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalClose = modal?.querySelector('.modal-close');

const modalContent = {
  diagnostyka:
    'Wykonujemy szczegółową diagnostykę stanu technicznego, przygotowujemy rekomendacje i plan działań serwisowych.',
  konserwacja:
    'Konserwacja obejmuje czyszczenie, zabezpieczenie i regenerację elementów narażonych na zużycie.',
  regulacja:
    'Regulacja mechanizmów wykonywana jest z zachowaniem wymogów bezpieczeństwa i dokumentacji serwisowej.',
  naprawy:
    'Naprawy realizujemy po wstępnej konsultacji, z jasnym zakresem prac i akceptacją kosztów.',
  akcesoria:
    'Dobieramy i montujemy akcesoria zgodnie z zaleceniami producenta oraz indywidualnymi potrzebami klienta.',
  przeglady:
    'Przeglądy okresowe obejmują kontrolę elementów eksploatacyjnych i sporządzenie raportu technicznego.'
};

const openModal = (key) => {
  if (!modal || !modalTitle || !modalDescription) return;
  modalTitle.textContent = 'Szczegóły usługi';
  modalDescription.textContent = modalContent[key] || 'Skontaktuj się z nami po więcej informacji.';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('[data-modal]').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.modal));
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

const accordion = document.querySelector('[data-accordion]');
if (accordion) {
  accordion.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      accordion.querySelectorAll('.accordion-trigger').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        btn.nextElementSibling.style.maxHeight = 0;
      });
      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        const panel = trigger.nextElementSibling;
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const missing = [];

    ['name', 'contact', 'subject', 'message', 'consent'].forEach((field) => {
      const value = formData.get(field);
      if (!value) {
        missing.push(field);
      }
    });

    if (missing.length > 0) {
      formStatus.textContent = 'Uzupełnij wszystkie wymagane pola i wyraź zgodę RODO.';
      formStatus.style.color = '#a58954';
      return;
    }

    formStatus.textContent = 'Dziękujemy! Skontaktujemy się z Tobą najszybciej jak to możliwe.';
    formStatus.style.color = '#1f3a2a';
    contactForm.reset();
  });
}

const cookieBanner = document.querySelector('.cookie-banner');
const cookieButtons = document.querySelectorAll('[data-cookie]');
const cookieKey = 'trojanowski-cookie-choice';

if (cookieBanner && !localStorage.getItem(cookieKey)) {
  cookieBanner.classList.add('show');
}

cookieButtons.forEach((button) => {
  button.addEventListener('click', () => {
    localStorage.setItem(cookieKey, button.dataset.cookie);
    cookieBanner?.classList.remove('show');
  });
});

const fadeTargets = document.querySelectorAll('.section, .hero, .service-card, .about-card, .detail-card');
fadeTargets.forEach((el) => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeTargets.forEach((el) => observer.observe(el));
