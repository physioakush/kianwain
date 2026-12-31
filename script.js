const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

function closeNavigation() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.querySelectorAll('.video-open').forEach((button) => {
  button.addEventListener('click', () => {
    const frame = button.closest('.video-frame');
    const video = frame.querySelector('video');
    frame.classList.add('playing');
    video.load();
    video.play().catch(() => {
      frame.classList.remove('playing');
    });
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});

document.querySelector('#year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  '.section-heading, .care-grid article, .treatment-card, .condition-card, ' +
  '.all-treatment-grid article, .all-treatment-cta, .journey-intro, ' +
  '.journey-steps article, .homevisit-art, .homevisit-copy, .about-copy, ' +
  '.about-portrait, .video-card, .testimonial-card, .contact-layout > div'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (revealTargets.length && !reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-scroll-reveal');

  revealTargets.forEach((element) => {
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 5) * 120}ms`);
    element.classList.add('scroll-reveal');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px'
  });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}
