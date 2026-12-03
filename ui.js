const partner = document.querySelector('#partner');
partner.addEventListener('change', () => {
  document.querySelector('#second').hidden = !partner.checked;
});
const sticky = document.querySelector('.sticky');
const pricing = document.querySelector('#pricing');
new IntersectionObserver(([entry]) => {
  sticky.classList.toggle('visible', !entry.isIntersecting);
}).observe(pricing);
function openPolicy() {
  const id = location.hash.slice(1);
  if (id.startsWith('policy-')) {
    const details = document.getElementById(id);
    if (details) details.open = true;
  }
}
window.addEventListener('hashchange', openPolicy);
openPolicy();
