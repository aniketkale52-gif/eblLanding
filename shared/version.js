// Review only: V1 | V2 switch. Remove this file and its script tags before launch.
const VERSIONS = ['v1', 'v2', 'v3', 'v4', 'v5', 'v5.1'], here = VERSIONS.find(v => location.pathname.includes('/' + v + '/')) || VERSIONS.at(-1);
const page = ['courses.html', 'about.html', 'terms.html', 'contact.html'].find(p => location.pathname.endsWith(p)) || 'index.html';
document.body.insertAdjacentHTML('beforeend', `<nav class="vsw" aria-label="Design version"><span>Draft</span>${VERSIONS.map(v => `<a href="../${v}/${v < 'v3' || (v === 'v3' && /terms|contact/.test(page)) || (v === 'v4' && page === 'about.html') || (v >= 'v5' && page !== 'courses.html') ? page : 'index.html'}"${v === here ? ' aria-current="page"' : ''}>${v.toUpperCase()}</a>`).join('')}</nav>`);
