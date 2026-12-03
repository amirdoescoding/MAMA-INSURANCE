// Option B mock: phone order kept, Mia block becomes a side-by-side card from 768 px. Not shipped.
(() => { const s = document.createElement('style'); s.textContent = `
@media (min-width: 768px) and (max-width: 1023px) {
  .mia { grid-template-columns: 340px minmax(0, 1fr); column-gap: 32px; align-items: center; }
  .stage { height: 360px; }
  .m { width: 430px; left: -40px; top: -130px; }
  .mia-img { height: 340px; }
  figcaption { font-size: 1.125rem !important; max-width: 26ch; }
  figcaption strong { font-size: 2rem !important; line-height: 1.1; margin-bottom: 8px; }
}`; document.head.append(s); return true; })();
