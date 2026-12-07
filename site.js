const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const phoneWidth = window.matchMedia('(max-width: 700px)');

function syncMenu() {
  menu.hidden = !phoneWidth.matches;
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') === 'false');
});
navigation.addEventListener('click', event => {
  if (phoneWidth.matches && event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    const target = document.querySelector(event.target.hash);
    if (target) {
      target.tabIndex = -1;
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
phoneWidth.addEventListener('change', syncMenu);
syncMenu();
document.documentElement.classList.add('nav-ready');

const form = document.querySelector('#inquiry-form');
const packageMenu = form.elements.namedItem('package');
const draft = document.querySelector('#draft');
const draftText = document.querySelector('#draft-text');
const status = form.querySelector('.status');
form.hidden = false;

document.querySelectorAll('[data-package]').forEach(link => {
  link.addEventListener('click', () => {
    packageMenu.value = link.dataset.package;
    form.dispatchEvent(new Event('input'));
    requestAnimationFrame(() => document.querySelector('#inquiry-title').focus({ preventScroll: true }));
  });
});

function prepareMessage() {
  const data = new FormData(form);
  const packageName = packageMenu.selectedOptions[0].textContent;
  const message = data.get('message').trim();
  const lines = [
    'Hello Replay Weddings,',
    '',
    'I’d like to inquire about wedding coverage.',
    '',
    'Name: ' + data.get('name').trim(),
    'Email: ' + data.get('email').trim(),
    'Wedding date or timeframe: ' + data.get('date').trim(),
    'City or venue: ' + data.get('venue').trim(),
    'Package of interest: ' + packageName,
  ];
  if (message) lines.push('', message);
  return lines.join('\r\n');
}

function showDraft(message) {
  draftText.value = message;
  draft.hidden = false;
}

function validateInquiry() {
  for (const field of ['name', 'date', 'venue']) {
    const input = form.elements.namedItem(field);
    input.setCustomValidity(input.value.trim() ? '' : 'Please fill in this field.');
  }
  return form.reportValidity();
}

form.addEventListener('input', () => {
  for (const field of ['name', 'date', 'venue']) form.elements.namedItem(field).setCustomValidity('');
  draft.hidden = true;
  status.textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!validateInquiry()) return;
  const message = prepareMessage();
  showDraft(message);
  status.textContent = 'If your email app doesn’t open, copy the prepared message below.';
  window.location.href = 'mailto:' + form.dataset.email + '?subject=' +
    encodeURIComponent('Wedding inquiry for Replay Weddings') + '&body=' + encodeURIComponent(message);
});

document.querySelector('#copy-inquiry').addEventListener('click', async () => {
  if (!validateInquiry()) return;
  const message = prepareMessage();
  showDraft(message);
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = 'Message copied. Paste it into an email to ' + form.dataset.email + '.';
  } catch {
    draftText.focus();
    draftText.select();
    status.textContent = 'The message is selected. Use your device’s Copy command.';
  }
});
