export function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  revealElements.forEach(el => {
    observer.observe(el);
  });

  return () => {
    revealElements.forEach(el => observer.unobserve(el));
    observer.disconnect();
  };
}

export function initHeaderScroll() {
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      nav?.classList.add('header-scrolled');
    } else {
      nav?.classList.remove('header-scrolled');
    }

    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}
