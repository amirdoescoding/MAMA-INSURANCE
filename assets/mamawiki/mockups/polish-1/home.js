// Mockup 2: home on phone. 6 chips (top D2 volume), categories right after, tiles with a photo, Mia after categories.
(async () => {
const top = ['autolettura-gas', 'organizzare-trasloco', 'voltura-luce', 'come-togliere-la-muffa-bagno', 'allarme-porta-blindata', 'lavatrice-non-scarica'];
const chips = document.querySelector('.chips');
const lis = [...chips.children];
lis.forEach((li) => { const s = li.querySelector('a').getAttribute('href').split('/').filter(Boolean).pop(); li.dataset.rank = top.indexOf(s); if (!top.includes(s)) li.remove(); });
[...chips.children].sort((a, b) => a.dataset.rank - b.dataset.rank).forEach((li) => chips.append(li));
__css('mk-home', `
  html body .chips a { min-height: 44px; font-size: .9375rem; }
  .mk-pop { margin: 0 0 -4px; color: #5e5e5e; font-size: .8125rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
  html body .cats { padding-top: 32px !important; }
  html body .grid .tile { padding: 0 !important; overflow: hidden; min-height: 0 !important; gap: 0 !important; justify-content: flex-start !important; }
  .mk-ph { display: block; height: 88px; background: #d9d4cc center/cover; }
  html body .grid .tile .name { padding: 12px 14px 0; }
  html body .grid .tile .count { padding: 4px 14px 14px; }
  html body .grid .tile.soon { padding: 0 !important; }
  html body .grid .tile.soon .name { padding-top: 14px; }
  html body .mia { padding-top: 40px; }
`);
const p = document.createElement('p'); p.className = 'mk-pop'; p.textContent = 'Le più cercate'; chips.before(p);
const cats = document.querySelector('.cats'); const mia = document.querySelector('figure.mia');
document.querySelector('.hero').after(cats); cats.after(mia.parentElement === document.querySelector('.hero') ? mia : mia);
const wrap = document.createElement('section'); wrap.className = 'wrap'; wrap.append(mia); cats.after(wrap);
for (const a of document.querySelectorAll('.grid a.tile')) {
  const html = await (await fetch(a.href)).text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const img = doc.querySelector('.card img');
  const src = img ? (img.getAttribute('src')) : '';
  const ph = document.createElement('span'); ph.className = 'mk-ph'; ph.style.backgroundImage = `url("${new URL(src, a.href)}")`; a.prepend(ph);
}
return 'ok';
})()
