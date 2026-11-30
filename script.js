'use strict';

document.documentElement.classList.add('js');

/* Footer year */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Mobile menu */
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const navLinks = Array.from(nav.querySelectorAll('a'));

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

/* Highlight the nav link of the section in view */
const sections = Array.from(document.querySelectorAll('main section'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link =>
          link.classList.toggle('on', link.hash === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}

/* Back to top button */
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* Contact form: validate, then open the email app with the message */
const form = document.getElementById('contactForm');
const MY_EMAIL = 'sanketzade537@gmail.com';

function showError(field, message) {
  document.getElementById(field.id + 'Err').textContent = message;
  field.classList.toggle('invalid', Boolean(message));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let valid = true;

  showError(name, name.value.trim() ? '' : 'Please enter your name.');
  showError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email address.');
  showError(message, message.value.trim().length >= 10 ? '' : 'Please write at least 10 characters.');
  valid = ![name, email, message].some(f => f.classList.contains('invalid'));
  if (!valid) return;

  const subject = encodeURIComponent('Portfolio message from ' + name.value.trim());
  const body = encodeURIComponent(message.value.trim() + '\n\n' + name.value.trim() + '\n' + email.value.trim());
  window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;
});
