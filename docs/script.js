const type = document.querySelector('#prompt-type');
const tone = document.querySelector('#prompt-tone');
const detail = document.querySelector('#prompt-detail');
const output = document.querySelector('#generated-output');
const copyButton = document.querySelector('#copy-prompt');
const copyStatus = document.querySelector('#copy-status');
const typeNames = {
  portfolio: 'a personal portfolio website',
  product: 'a digital product experience',
  brand: 'a distinctive brand identity',
  dashboard: 'a data-rich dashboard experience'
};
function buildPrompt() {
  const idea = detail.value.trim() || 'A clear, useful experience built around a meaningful idea.';
  output.textContent = `Create ${typeNames[type.value]} based on this direction: “${idea}” Use a ${tone.value} visual language. Establish a clear hierarchy, intentional interaction, accessible contrast, and a coherent responsive system. Balance originality with usability. Deliver a polished, implementation-aware direction with specific choices for layout, typography, color, motion, and component behavior.`;
}
[type, tone, detail].forEach(el => el.addEventListener('input', buildPrompt));
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    copyStatus.textContent = 'COPIED TO CLIPBOARD';
  } catch {
    copyStatus.textContent = 'SELECT AND COPY THE BRIEF';
  }
  window.setTimeout(() => copyStatus.textContent = '', 2600);
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
buildPrompt();
