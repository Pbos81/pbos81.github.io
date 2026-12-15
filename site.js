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
