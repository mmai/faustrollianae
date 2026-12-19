import './scss/main.scss';

import {randomQuoteId, randomQuote} from './patamancy';

const PRECISION = 100000;

// Hash routes: `#/` is home, `#/loc/:quoteId` shows a quote.
// The hash is the only state, so a quote URL can be shared.
function parseRoute(hash) {
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/') return {name: 'home'};
  const match = path.match(/^\/loc\/(\d+)$/);
  if (match) {
    const quoteId = Number(match[1]);
    if (quoteId >= 1 && quoteId <= PRECISION) return {name: 'quote', quoteId};
  }
  return {name: 'notfound'};
}

// Build a DOM element: el('div', {className: 'x'}, child, 'text', ...)
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.flat());
  return node;
}

function fabButton(icon, extraClass = '') {
  return el('button', {className: `mdl-button mdl-js-button mdl-button--fab ${extraClass}`},
    el('i', {className: 'icon material-icons', textContent: icon}));
}

function viewHome() {
  return el('div', {className: 'quotebox-start mdl-card mdl-shadow--2dp'},
    el('h3', {textContent: 'Sortes faustrollianae'}),
    el('div', {className: 'gidouille-start mdl-card__actions'}, fabButton('help')));
}

function viewQuote(quote) {
  return el('div', {},
    el('h3', {}, el('div', {textContent: 'Sortes faustrollianae'})),
    el('div', {className: 'quotebox mdl-card mdl-shadow--2dp'},
      el('div', {className: 'faustroll-container'}, fabButton('refresh', 'mdl-js-ripple-effect')),
      el('div', {className: 'mdl-card__supporting-text', id: 'faustroll-position',
                 textContent: `${quote.position / 1000}% `}),
      el('div', {className: 'mdl-card__supporting-text'},
        el('p', {className: 'quotebox-quote', textContent: quote.quote})),
      el('div', {className: 'mdl-card__supporting-text'},
        el('div', {className: 'infos-text'},
          'Alfred Jarry', el('br'),
          el('i', {textContent: quote.chapter.join('\n')})))));
}

function viewNotFound() {
  return el('div', {className: 'quotebox-start mdl-card mdl-shadow--2dp'},
    el('h3', {textContent: 'Page introuvable'}),
    el('div', {className: 'gidouille-start mdl-card__actions'}, fabButton('help')));
}

function render() {
  const route = parseRoute(window.location.hash);
  let output;
  if (route.name === 'home') output = viewHome();
  else if (route.name === 'quote') output = viewQuote(randomQuote({position: route.quoteId}));
  else output = viewNotFound();

  const app = document.getElementById('app');
  app.replaceChildren(el('div', {id: 'maincontainer'}, el('div', {className: 'centered'}, output)));

  // Let Material Design Lite enhance the new buttons (ripple effect).
  if (window.componentHandler) window.componentHandler.upgradeDom();
}

// Any button draws a new quote.
document.getElementById('app').addEventListener('click', (event) => {
  if (event.target.closest('button')) {
    window.location.hash = `#/loc/${randomQuoteId()}`;
  }
});

window.addEventListener('hashchange', render);
render();
