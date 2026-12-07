const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phoneMQ = matchMedia('(max-width: 768px)');

const hd = $('#hd');
const gnb = $('#gnb');
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (hd.classList.contains('is-mega')) { lastY = y; return; }
  if (y > lastY + 6 && y > 140) hd.classList.add('is-hidden');
  else if (y < lastY - 6 || y < 140) hd.classList.remove('is-hidden');
  lastY = y;
}, { passive: true });

const openMega = () => { if (!phoneMQ.matches) hd.classList.add('is-mega'); };
const closeMega = () => hd.classList.remove('is-mega');
gnb.addEventListener('mouseenter', openMega);
hd.addEventListener('mouseleave', closeMega);
gnb.addEventListener('focusin', openMega);
gnb.addEventListener('focusout', (e) => { if (!gnb.contains(e.relatedTarget)) closeMega(); });
$$('a', gnb).forEach((a) => a.addEventListener('click', () => { closeMega(); a.blur(); }));

const sheet = $('#sheet');
const menuBtn = $('.hd__menu');
$('.sheet__nav', sheet).append($('.gnb__list', gnb).cloneNode(true));
function openSheet() {
  sheet.hidden = false;
  menuBtn.setAttribute('aria-expanded', 'true');
  document.documentElement.style.overflow = 'hidden';
  $('.sheet__close', sheet).focus();
}
function closeSheet() {
  if (sheet.hidden) return;
  sheet.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  document.documentElement.style.overflow = '';
}
menuBtn.addEventListener('click', openSheet);
$('.sheet__close', sheet).addEventListener('click', () => { closeSheet(); menuBtn.focus(); });
sheet.addEventListener('click', (e) => { if (e.target.closest('a')) closeSheet(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeMega(); closeSheet(); }
});

const toast = $('.toast');
let toastT = 0;
function say(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => { toast.hidden = true; }, 1800);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-soon]');
  if (!a) return;
  e.preventDefault();
  say(a.dataset.soon || '준비 중인 페이지입니다');
});

if (!reduceMotion && 'IntersectionObserver' in window) {
  const rise = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.animate(
        [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
      rise.unobserve(en.target);
    });
  }, { threshold: 0 });
  const seen = window.innerHeight;
  $$('.pd-sec .h2, .pd-review__list > li, .pd-story__nums, .pd-why__list > li, .pd-fire__row, .pd-set__aging, .pd-sauce__list > li, .pd-cook__step, .pd-hist__list > li, .pd-nutri__card')
    .filter((el) => el.getBoundingClientRect().top > seen)
    .forEach((el) => rise.observe(el));
}
