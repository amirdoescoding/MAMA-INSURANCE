// Option A mock: desktop two-column layout from 768 px. Injected into the local build. Not shipped.
(() => { const s = document.createElement('style'); s.textContent = `
@media (min-width: 768px) and (max-width: 1023px) {
  .home { grid-template-columns: 300px minmax(0, 1fr); column-gap: 32px; align-items: center; }
  .mia { order: 0; grid-column: 1; grid-row: 1; }
  .intro { grid-column: 2; grid-row: 1; }
  .cats { grid-column: 1 / -1; }
  .stage { height: 400px; }
  .m { width: 470px; left: -50px; top: -150px; }
  .mia-img { left: 50%; height: 370px; transform: translateX(-50%); }
}`; document.head.append(s); return true; })();
