const port = process.env.CDP_PORT || '9222';
const endpoint = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json());
const page = endpoint.find(item => item.type === 'page' && item.url.includes('127.0.0.1:5173'));
if (!page) throw new Error('Nenhuma página disponível no navegador de teste.');

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let id = 0;
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const current = ++id;
  const handler = event => {
    const message = JSON.parse(event.data);
    if (message.id !== current) return;
    ws.removeEventListener('message', handler);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
  };
  ws.addEventListener('message', handler);
  ws.send(JSON.stringify({ id: current, method, params }));
});

await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
await send('Page.reload', { ignoreCache: true });
await new Promise(resolve => setTimeout(resolve, 1200));
const expression = `(() => {
  const overflowing = [...document.querySelectorAll('*')]
    .filter(el => el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1)
    .map(el => ({tag: el.tagName, cls: String(el.className), left: Math.round(el.getBoundingClientRect().left), right: Math.round(el.getBoundingClientRect().right)}))
    .slice(0, 20);
  return {innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, overflowing};
})()`;
const result = await send('Runtime.evaluate', { expression, returnByValue: true });
console.log(JSON.stringify(result.result.value, null, 2));
const interactionExpression = `(async () => {
  const menu = document.querySelector('.header__toggle');
  const secondFaq = document.querySelectorAll('.faq__item button')[1];
  menu.click();
  secondFaq.click();
  await new Promise(resolve => setTimeout(resolve, 100));
  const localImages = [...document.querySelectorAll('.brand img, .about__brand img, .footer__brand img')];
  return {
    menuDisplay: getComputedStyle(menu).display,
    menuExpanded: menu.getAttribute('aria-expanded'),
    navOpen: document.querySelector('.header__nav').classList.contains('is-open'),
    bodyLocked: document.body.classList.contains('menu-open'),
    faqExpanded: secondFaq.getAttribute('aria-expanded'),
    localImagesLoaded: localImages.every(img => img.complete && img.naturalWidth > 0),
    brokenLocalImages: localImages.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src)
  };
})()`;
const interactions = await send('Runtime.evaluate', { expression: interactionExpression, returnByValue: true, awaitPromise: true });
if (interactions.exceptionDetails) throw new Error(interactions.exceptionDetails.text);
console.log(JSON.stringify(interactions.result.value, null, 2));
ws.close();
