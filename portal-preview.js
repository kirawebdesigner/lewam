const nav = document.querySelector('#primary-nav');
const toggle = document.querySelector('.nav-toggle');
const main = document.querySelector('.main-canvas');

if (nav && toggle) {
  const setOpen = (open, restoreFocus = false) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    if (main && matchMedia('(max-width: 1100px)').matches) main.inert = open;
    if (open) nav.querySelector('a')?.focus({ preventScroll: true });
    else if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });
}
