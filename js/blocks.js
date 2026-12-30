/* Tuisti UI · copiar, descartar e paleta de comandos */
(function () {
  if (typeof document === 'undefined') return; // seguro em SSR
  document.addEventListener('click', async (e) => {
    const copy = e.target.closest('[data-t-copy]');
    if (copy) {
      try {
        await navigator.clipboard.writeText(document.getElementById(copy.dataset.tCopy).textContent);
        window.Tuisti.toast('Copiado', { type: 'ok' });
      } catch (err) {
        window.Tuisti.toast('Não foi possível copiar. Selecione o texto.', { type: 'danger' });
      }
    }
    e.target.closest('[data-t-dismiss]')?.closest('.t-banner, .t-alert')?.remove();
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      const dialog = document.querySelector('dialog.t-command');
      if (dialog && !dialog.open) { e.preventDefault(); dialog.showModal(); }
    }
  });
  document.addEventListener('input', (e) => {
    if (!e.target.matches('[data-t-command]')) return;
    const q = e.target.value.toLowerCase();
    e.target.closest('dialog').querySelectorAll('li').forEach((li) => (li.hidden = !li.textContent.toLowerCase().includes(q)));
  });
})();
