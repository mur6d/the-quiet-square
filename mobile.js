// Keep a selected list item visible without shifting the page or stealing focus.
(() => {
  const lists = ['families', 'myLines'].map((id) => document.getElementById(id)).filter(Boolean);
  const search = document.getElementById('bookFind');
  if (search) {
    const label = search.placeholder;
    new ResizeObserver(() => {
      search.placeholder = search.clientWidth < 150 ? 'Search' : label;
    }).observe(search);
  }
  function revealSelection(list) {
    const item = list.querySelector('.selected');
    if (!item) return;
    const box = list.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    if (rect.left < box.left) list.scrollLeft += rect.left - box.left;
    else if (rect.right > box.right) list.scrollLeft += rect.right - box.right;
    if (rect.top < box.top) list.scrollTop += rect.top - box.top;
    else if (rect.bottom > box.bottom) list.scrollTop += rect.bottom - box.bottom;
  }
  for (const list of lists) {
    const update = () => revealSelection(list);
    new MutationObserver(update).observe(list, { childList: true });
    new ResizeObserver(update).observe(list);
    document.fonts.ready.then(update);
  }
  const board = document.getElementById('board');
  if (!board) return;
  const portrait = matchMedia('(max-width:760px) and (orientation:portrait)');
  // The title also appears in the full lesson information further down the page.
  const north = document.getElementById('north');
  const identity = document.getElementById('identity');
  if (north && identity && document.body.dataset.page !== 'index') {
    const addTitle = () => {
      const name = identity.querySelector('h1')?.textContent;
      if (!name || !north.querySelector('.stretch') || north.querySelector('.previewTag')) return;
      let tag = north.querySelector('.boardTitle');
      if (!tag) {
        tag = document.createElement('span');
        tag.className = 'boardTitle';
        tag.setAttribute('aria-hidden', 'true');
        north.append(tag);
      }
      tag.textContent = name;
    };
    new MutationObserver(addTitle).observe(identity, { childList: true });
    addTitle();
  }
  // Only reveal the board when the user chooses a position offscreen.
  // Normal moves, engine updates and incoming replies never scroll the page.
  document.addEventListener(
    'click',
    (event) => {
      if (!portrait.matches) return;
      const source = event.target.closest(
        '#history button, .transport button, [data-pv], [data-action^="branch-"], [data-action="return"], [data-action="restart"], [data-action="fromReview"], [data-action="bot"], [data-action="playPV"], [data-action="endPV"], [data-action="nextLesson"], [data-action="repeatBot"], [data-action="hint"], [data-action="watch"], [data-action="recall"], .course, #branches [data-stepin]',
      );
      if (!source || source.disabled) return;
      requestAnimationFrame(() => {
        const pos = board.getBoundingClientRect();
        if (pos.top >= 0 && pos.bottom <= innerHeight) return;
        board.closest('.arena').scrollIntoView({
          block: 'start',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      });
    },
    true,
  );
})();
