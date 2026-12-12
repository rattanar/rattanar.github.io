const root = document.documentElement;
const languageButtons = document.querySelectorAll('[data-language]');
const translations = document.querySelectorAll('[data-th], [data-th-label]');

// Keep the default English copy in the HTML so the entire page works without JS.
for (const element of translations) {
  if (element.hasAttribute('data-th')) element.dataset.en = element.textContent;
  if (element.hasAttribute('data-th-label')) element.dataset.enLabel = element.getAttribute('aria-label');
}

function showLanguage(language) {
  root.lang = language;
  for (const element of translations) {
    if (element.hasAttribute('data-th')) element.textContent = element.dataset[language];
    if (element.hasAttribute('data-th-label')) {
      element.setAttribute('aria-label', element.dataset[language + 'Label']);
    }
  }
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', button.dataset.language === language);
  }
}

let preferred = navigator.language.startsWith('th') ? 'th' : 'en';
try {
  const saved = localStorage.getItem('language');
  if (saved === 'en' || saved === 'th') preferred = saved;
} catch { /* Storage may be disabled by the browser. */ }
showLanguage(preferred);
document.querySelector('.languages').hidden = false;
for (const button of languageButtons) {
  button.addEventListener('click', () => {
    showLanguage(button.dataset.language);
    try { localStorage.setItem('language', root.lang); } catch { /* Session only. */ }
  });
}

const menu = document.querySelector('#menu');
const menuButton = document.querySelector('.menu-toggle');
if ('popover' in HTMLElement.prototype) {
  const compact = matchMedia('(max-width: 56rem)');
  function adaptMenu() {
    if (compact.matches) menu.setAttribute('popover', 'auto');
    else menu.removeAttribute('popover');
    menuButton.hidden = !compact.matches;
  }
  adaptMenu();
  compact.addEventListener('change', adaptMenu);
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });
}

function markSection() {
  for (const link of menu.querySelectorAll('a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
markSection();
window.addEventListener('hashchange', markSection);

const career = document.querySelector('#career');
const showCareer = document.querySelector('#show-career');
const timeline = document.querySelector('.timeline');
if (typeof career.showModal === 'function') {
  timeline.classList.add('preview');
  showCareer.hidden = false;
  showCareer.addEventListener('click', () => {
    const history = timeline.cloneNode(true);
    history.classList.remove('preview');
    const content = career.querySelector('.career-content');
    content.replaceChildren(history);
    career.showModal();
    content.scrollTop = 0;
  });
}
