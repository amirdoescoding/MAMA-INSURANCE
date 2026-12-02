// Mockup 1: search. MODE = 'results' | 'empty'. Run on / (IT home).
(async () => {
const MODE = window.__MODE || 'results';
__css('mk-search', `
  html body .search { min-height: 64px !important; cursor: text; }
  html body .search input { align-self: stretch; min-height: 48px; font-size: 1.0625rem; }
  .mk-clear { flex: none; width: 36px; height: 36px; border: 0; border-radius: 50%; background: #f2eee9; color: #212121; font: 700 18px/1 'DM Sans'; display: grid; place-items: center; }
  html body .search .results, html body .search .none { padding: 8px; transform-origin: top center; }
  .mk-count { padding: 6px 12px 4px; color: #5e5e5e; font-size: .8125rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
  html body .search .results a { display: grid !important; gap: 2px; padding: 10px 12px !important; min-height: 48px; text-decoration: none; }
  .mk-a { color: #212121; font-weight: 700; } .mk-b { color: #5e5e5e; font-size: .9375rem; font-weight: 400; }
  .mk-on { background: #fcf7f1; }
  mark { background: none; color: #c2380f; font-weight: 700; }
  .mk-empty { display: grid; gap: 14px; padding: 12px 8px 8px; color: #212121; }
  .mk-empty p { margin: 0; } .mk-empty .t { font-weight: 700; font-size: 1.0625rem; } .mk-empty .s { color: #5e5e5e; font-size: .9375rem; }
  .mk-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .mk-chips a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 999px; background: #fcf7f1; color: #212121; font-weight: 500; font-size: .9375rem; text-decoration: none; }
  .mk-cats { display: grid; gap: 0; border-top: 1px solid #ece7e1; padding-top: 6px; }
  .mk-cats a { display: flex; justify-content: space-between; min-height: 44px; align-items: center; padding: 0 4px; color: #212121; font-weight: 500; text-decoration: none; border-bottom: 1px solid #ece7e1; }
  .mk-cats a span { color: #5e5e5e; font-size: .875rem; }
`);
const form = document.querySelector('[data-search]');
const input = form.querySelector('input');
const items = JSON.parse(form.querySelector('script[type="application/json"]').textContent);
const btn = form.querySelector('button');
if (!form.querySelector('.mk-clear')) { const c = document.createElement('span'); c.className = 'mk-clear'; c.textContent = '×'; c.setAttribute('aria-hidden', 'true'); btn.before(c); }
const list = form.querySelector('.results'), none = form.querySelector('.none');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
if (MODE === 'results') {
  const q = 'tubo rotto'; input.value = q;
  const words = norm(q).split(/\s+/);
  const stems = words.map((w) => w.slice(0, 4));
  const hits = items.map((it) => { const hay = norm([it.title, ...it.keywords].join(' ')); return { it, n: stems.filter((w) => hay.includes(w)).length }; })
    .filter((h) => h.n).sort((a, b) => b.n - a.n).slice(0, 5);
  list.innerHTML = `<li class="mk-count">${hits.length} guide</li>` + hits.map((h, i) => { const [a, b] = h.it.title.split(': '); return `<li><a class="${i === 0 ? 'mk-on' : ''}" href="${h.it.url}"><span class="mk-a">${a}</span><span class="mk-b">${b}</span></a></li>`; }).join('');
  list.hidden = false; none.hidden = true;
} else {
  input.value = 'frigo rumoroso';
  const top = [['Autolettura del gas', 'autolettura-gas'], ['Trasloco in ordine', 'organizzare-trasloco'], ['Muffa in bagno', 'come-togliere-la-muffa-bagno'], ['Lavatrice ferma', 'lavatrice-non-scarica']];
  const cats = [...document.querySelectorAll('.cats a')].slice(0, 4).map((a) => `<a href="${a.href}">${a.querySelector('span').textContent}<span>${a.querySelectorAll('span')[1].textContent}</span></a>`).join('');
  none.innerHTML = `<div class="mk-empty"><p><span class="t">Nessuna guida per «frigo rumoroso».</span><br><span class="s">Prova con una di queste:</span></p><div class="mk-chips">${top.map(([t, s]) => `<a href="/guida/${s}/">${t}</a>`).join('')}</div><div class="mk-cats">${cats}</div></div>`;
  none.hidden = false; list.hidden = true;
}
return 'ok ' + MODE;
})()
