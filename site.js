// Shared navigation, date and CV print behavior.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const printCV = document.getElementById('print-cv');
if (printCV) {
  printCV.addEventListener('click', () => {
    document.body.classList.add('print-cv');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('print-cv'));
}
// Preserve links shared when the site had a single-page layout.
if (document.body.dataset.page === 'home') {
  const oldSections = ['about','research','teaching','ministry','sermons','writing','cv','contact'];
  const section = window.location.hash.slice(1);
  if (oldSections.includes(section)) window.location.replace(section + '.html');
}

// The sermon archive works as a list without JavaScript; filters enhance it.
const sermonFilter = document.getElementById('sermon-filter');
if (sermonFilter) {
  sermonFilter.hidden = false;
  const search = document.getElementById('sermon-search');
  const selectYear = document.getElementById('sermon-year');
  const cards = [...document.querySelectorAll('[data-archive-item]')];
  const groups = [...document.querySelectorAll('[data-year-group]')];
  const count = document.getElementById('sermon-count');
  const empty = document.getElementById('sermon-empty');
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').trim();
  function applyFilters() {
    const query = normalize(search.value);
    const year = selectYear.value;
    let visible = 0;
    for (const card of cards) {
      const match = (!year || year === card.dataset.year) && (!query || normalize(card.dataset.title).includes(query));
      card.hidden = !match;
      if (match) visible++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-archive-item]:not([hidden])');
    count.textContent = visible + (visible === 1 ? ' audio sermon' : ' audio sermons');
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input', applyFilters);
  selectYear.addEventListener('change', applyFilters);
  document.getElementById('sermon-reset').addEventListener('click', () => {
    search.value = '';
    selectYear.value = '';
    applyFilters();
    search.focus();
  });
}
