// Shared mock styles: injected into the live local site to show proposed states. Not shipped.
window.__css = (id, css) => { let s = document.getElementById(id); if (!s) { s = document.createElement('style'); s.id = id; document.head.append(s); } s.textContent = css; };
