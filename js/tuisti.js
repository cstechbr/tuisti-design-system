/* Tuisti UI · comportamentos. Delegação de eventos: funciona com HTML inserido depois. */
(function () {
  if (typeof document === 'undefined') return; // seguro em SSR
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function selectTab(tab) {
    const list = tab.closest('[role="tablist"]');
    $$('[role="tab"]', list).forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }

  function toast(message, { type = 'info', duration = 4000 } = {}) {
    let box = document.querySelector('.t-toasts');
    if (!box) {
      box = document.createElement('div');
      box.className = 't-toasts';
      box.setAttribute('role', 'status');
      document.body.append(box);
    }
    const el = document.createElement('div');
    el.className = 't-toast t-toast--' + type;
    el.textContent = message;
    box.append(el);
    setTimeout(() => el.remove(), duration);
    return el;
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('tuisti-theme', theme); } catch (e) {}
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    const tab = t.closest('[role="tab"]');
    if (tab) selectTab(tab);
    const open = t.closest('[data-t-open]');
    if (open) document.getElementById(open.dataset.tOpen)?.showModal();
    if (t.closest('[data-t-close]')) t.closest('dialog')?.close();
    if (t.matches('dialog.t-modal, dialog.t-drawer')) {
      const r = t.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close();
    }
    const msg = t.closest('[data-t-toast]');
    if (msg) toast(msg.dataset.tToast, { type: msg.dataset.tType });
    if (t.closest('[data-t-theme]'))
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    $$('details.t-dropdown[open]').forEach((d) => {
      if (!d.contains(t) || t.closest('.t-menu')) d.open = false;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('details.t-dropdown[open]').forEach((d) => {
      d.open = false; d.querySelector('summary').focus();
    });
    const tab = e.target.closest?.('[role="tab"]');
    if (!tab) return;
    const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'));
    const i = tabs.indexOf(tab);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    selectTab(target); target.focus();
  });

  let saved;
  try { saved = localStorage.getItem('tuisti-theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  window.Tuisti = { toast, setTheme, selectTab };
})();
