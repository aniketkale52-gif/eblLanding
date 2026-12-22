// Review only: V1 | V2 switch. Remove this file and its script tags before launch.
const VERSIONS = ['v1', 'v2'], here = VERSIONS.find(v => location.pathname.includes('/' + v + '/')) || VERSIONS.at(-1);
const page = location.pathname.endsWith('courses.html') ? 'courses.html' : 'index.html';
document.body.insertAdjacentHTML('beforeend', `<nav class="vsw" aria-label="Design version">${VERSIONS.map(v => `<a href="../${v}/${page}"${v === here ? ' aria-current="page"' : ''}>${v.toUpperCase()}</a>`).join('')}</nav>`);
