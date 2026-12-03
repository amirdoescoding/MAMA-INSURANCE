// Mock of the proposed after-"Sì" state, injected into the live local build. Not shipped.
(() => {
  const css = `
    [data-answer][aria-pressed='true']::before { content: '✓ '; }
    .thanks { display: flex; gap: 12px; align-items: flex-start; }
    .thanks img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #d73e17; flex: none; }
    .thanks p { padding: 12px 16px; border-radius: 4px 18px 18px; background: #fcf7f1; color: #212121; font-weight: 500; margin: 0; }
    .thanks b { display: block; color: #c2380f; font-size: 13px; }
    .consent .btn2 { color: #212121 !important; box-shadow: inset 0 0 0 1.5px #212121 !important; }
  `;
  const s = document.createElement('style'); s.textContent = css; document.head.append(s);
  const en = document.documentElement.lang === 'en';
  const face = document.querySelector('.ask .face')?.getAttribute('src') ?? '';
  const row = document.createElement('div');
  row.className = 'thanks';
  row.innerHTML = `<img src="${face}" alt=""><p><b>Mia</b>${en
    ? 'That feels good. Thanks for telling me: it helps me improve the guides.'
    : 'Che soddisfazione. Grazie di avermelo detto: mi aiuta a migliorare le guide.'}</p>`;
  document.querySelector('.cta-block')?.before(row);
  document.querySelector('[data-answer="yes"]')?.click();
  document.querySelector('.ask')?.scrollIntoView({ block: 'start' });
  return true;
})();
