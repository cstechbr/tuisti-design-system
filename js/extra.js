/* Tuisti UI · comportamentos de formulários e dados */
(function () {
  if (typeof document === 'undefined') return; // seguro em SSR
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const norm = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

  function filterTable(table) {
    const q = norm(document.querySelector(`[data-t-filter="${table.id}"]`)?.value || '');
    const size = Number(table.dataset.tPage) || Infinity;
    const rows = [...table.tBodies[0].rows];
    const hits = rows.filter((r) => norm(r.textContent).includes(q));
    const pages = Math.max(1, Math.ceil(hits.length / size));
    const page = Math.min(Number(table.dataset.page) || 1, pages);
    table.dataset.page = page;
    rows.forEach((r) => (r.hidden = true));
    hits.slice(size === Infinity ? 0 : (page - 1) * size, size === Infinity ? undefined : page * size).forEach((r) => (r.hidden = false));
    const info = document.querySelector(`[data-t-info="${table.id}"]`);
    if (info) info.textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'registro' : 'registros'}, página ${page} de ${pages}` : 'Nenhum registro. Ajuste a busca.';
    if (table.querySelector('tbody input[type="checkbox"]')) selection(table);
  }

  function selection(table) {
    const boxes = $$('tbody input[type="checkbox"]', table);
    boxes.forEach((b) => b.closest('tr').classList.toggle('is-selected', b.checked));
    const n = boxes.filter((b) => b.checked).length;
    const all = table.querySelector('thead input[type="checkbox"]');
    const shown = boxes.filter((b) => !b.closest('tr').hidden);
    const m = shown.filter((b) => b.checked).length;
    if (all) { all.checked = m > 0 && m === shown.length; all.indeterminate = m > 0 && m < shown.length; }
    const out = document.querySelector(`[data-t-selected="${table.id}"]`);
    if (out) out.textContent = `${n} ${n === 1 ? 'selecionado' : 'selecionados'}`;
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    const sort = t.closest('.t-sort');
    if (sort) {
      const th = sort.closest('th'), table = th.closest('table'), body = table.tBodies[0];
      const up = th.getAttribute('aria-sort') !== 'ascending';
      $$('th', table).forEach((h) => h.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', up ? 'ascending' : 'descending');
      const val = (r) => r.cells[th.cellIndex].dataset.value ?? r.cells[th.cellIndex].textContent.trim();
      [...body.rows].sort((a, b) => (up ? 1 : -1) * val(a).localeCompare(val(b), 'pt-BR', { numeric: true })).forEach((r) => body.append(r));
      filterTable(table);
    }
    const pg = t.closest('[data-t-step-page]');
    if (pg) {
      const table = document.getElementById(pg.dataset.tTarget);
      table.dataset.page = Math.max(1, (Number(table.dataset.page) || 1) + Number(pg.dataset.tStepPage));
      filterTable(table);
    }
    const reveal = t.closest('[data-t-reveal]');
    if (reveal) {
      const input = document.getElementById(reveal.dataset.tReveal);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      reveal.textContent = show ? 'Ocultar' : 'Mostrar';
    }
    const num = t.closest('[data-t-num]');
    if (num) {
      const input = num.parentElement.querySelector('input');
      num.dataset.tNum > 0 ? input.stepUp() : input.stepDown();
    }
    const remove = t.closest('.t-chip button');
    if (remove) remove.parentElement.remove();
    const move = t.closest('[data-t-wizard]');
    if (move) {
      const wiz = move.closest('[data-wizard]'), panes = $$('[data-pane]', wiz);
      const i = panes.findIndex((p) => !p.hidden), d = Number(move.dataset.tWizard);
      if (d > 0 && !$$('input,select', panes[i]).every((f) => f.reportValidity())) return;
      const n = Math.min(panes.length - 1, Math.max(0, i + d));
      panes.forEach((p, k) => (p.hidden = k !== n));
      $$('.t-steps li', wiz).forEach((li, k) => k === n ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'));
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.tFilter) { const table = document.getElementById(t.dataset.tFilter); table.dataset.page = 1; filterTable(table); }
    if (t.dataset.tCount) document.getElementById(t.dataset.tCount).textContent = `${t.value.length}/${t.maxLength}`;
    if (t.dataset.tOutput) document.getElementById(t.dataset.tOutput).textContent = t.value;
    if (t.dataset.tStrength) {
      const s = [t.value.length >= 8, /[A-Z]/.test(t.value) && /[a-z]/.test(t.value), /\d/.test(t.value), /[^A-Za-z0-9]/.test(t.value)].filter(Boolean).length;
      $$('#' + t.dataset.tStrength + ' i').forEach((bar, i) => bar.classList.toggle('is-on', i < s));
    }
    if (t.closest('.t-otp') && t.value) t.nextElementSibling?.focus();
  });

  document.addEventListener('change', (e) => {
    const t = e.target, table = t.closest('table');
    if (table && t.type === 'checkbox') {
      if (t.closest('thead')) $$('tbody tr:not([hidden]) input[type="checkbox"]', table).forEach((b) => (b.checked = t.checked));
      selection(table);
    }
    if (t.closest('.t-drop')) t.closest('.t-drop').querySelector('output').textContent = [...t.files].map((f) => f.name).join(', ');
  });

  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t.dataset.tChips && e.key === 'Enter') {
      e.preventDefault();
      if (!t.value.trim()) return;
      const chip = document.createElement('span'); chip.className = 't-chip';
      chip.textContent = t.value.trim();
      const b = document.createElement('button'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', 'Remover ' + chip.textContent);
      chip.append(b); document.getElementById(t.dataset.tChips).append(chip); t.value = '';
    }
    if (e.key === 'Backspace' && !t.value && t.closest('.t-otp')) t.previousElementSibling?.focus();
  });

  ['dragover', 'dragleave', 'drop'].forEach((type) => document.addEventListener(type, (e) => {
    const zone = e.target.closest?.('.t-drop');
    if (!zone) return;
    e.preventDefault();
    zone.classList.toggle('is-over', type === 'dragover');
    if (type === 'drop') { const i = zone.querySelector('input'); i.files = e.dataTransfer.files; i.dispatchEvent(new Event('change', { bubbles: true })); }
  }));

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form.matches('[data-t-validate]')) return;
    e.preventDefault();
    let first;
    $$('input,select,textarea', form).forEach((f) => {
      const out = document.getElementById(f.getAttribute('aria-describedby'));
      const ok = f.checkValidity();
      f.setAttribute('aria-invalid', !ok);
      if (out) out.textContent = ok ? '' : f.validity.valueMissing ? 'Preencha este campo.' : 'Confira o formato deste campo.';
      if (!ok) first ||= f;
    });
    first ? first.focus() : window.Tuisti.toast('Formulário enviado', { type: 'ok' });
  });

  const refresh = () => $$('table[id]').forEach((t) => { if (document.querySelector(`[data-t-filter="${t.id}"]`)) filterTable(t); });
  window.Tuisti.refresh = refresh;
  refresh();
})();
