const partner = document.querySelector('#partner');
const second = document.querySelector('#second');
const pkg = document.querySelector('#pkg');
const form = document.querySelector('#birthOrderForm');

function syncPartnerVisibility() {
  if (!partner || !second) return;
  second.hidden = !partner.checked;
}

if (partner && second) {
  partner.addEventListener('change', () => {
    syncPartnerVisibility();
    if (pkg && partner.checked && pkg.value !== 'couple') {
      pkg.value = 'couple';
    }
  });
}

if (pkg && partner) {
  pkg.addEventListener('change', () => {
    if (pkg.value === 'couple' && !partner.checked) {
      partner.checked = true;
      syncPartnerVisibility();
    }
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEn = document.documentElement.lang === 'en';
    const pkgLabel = pkg ? pkg.options[pkg.selectedIndex].text : '';
    const bName = (document.querySelector('#bName')?.value || '').trim();
    const bDate = (document.querySelector('#bDate')?.value || '').trim();
    const bTime = (document.querySelector('#bTime')?.value || '').trim();
    const bCity = (document.querySelector('#bCity')?.value || '').trim();
    const pName = (document.querySelector('#pName')?.value || '').trim();
    const pDate = (document.querySelector('#pDate')?.value || '').trim();
    const pTime = (document.querySelector('#pTime')?.value || '').trim();
    const pCity = (document.querySelector('#pCity')?.value || '').trim();

    const lines = isEn
      ? [
          'Hello Nakshatra Lab! I would like to order a custom PDF report.',
          pkgLabel ? `Package: ${pkgLabel}` : '',
          bName ? `Name: ${bName}` : '',
          bDate ? `Birth Date: ${bDate}` : '',
          bTime ? `Birth Time: ${bTime}` : '',
          bCity ? `Birthplace: ${bCity}` : '',
          partner?.checked && (pName || pDate || pTime || pCity)
            ? `Partner Details: ${[pName, pDate, pTime, pCity].filter(Boolean).join(' · ')}`
            : '',
          'Please send payment details (Card / LankaQR or Bank Transfer).'
        ]
      : [
          'ආයුබෝවන් Nakshatra Lab! මට ජන්ම කේන්ද්‍ර PDF වාර්තාව ඇණවුම් කරන්න ඕනේ.',
          pkgLabel ? `පැකේජය: ${pkgLabel}` : '',
          bName ? `නම: ${bName}` : '',
          bDate ? `උපන් දිනය: ${bDate}` : '',
          bTime ? `උපන් වේලාව: ${bTime}` : '',
          bCity ? `උපන් ස්ථානය: ${bCity}` : '',
          partner?.checked && (pName || pDate || pTime || pCity)
            ? `සහකරුගේ තොරතුරු: ${[pName, pDate, pTime, pCity].filter(Boolean).join(' · ')}`
            : '',
          'බැංකු හුවමාරු හෝ කාඩ්පත් ගෙවීම් විස්තර එවන්න පුළුවන්ද?'
        ];

    const msg = lines.filter(Boolean).join('\n');
    const url = `https://wa.me/94760116295?text=${encodeURIComponent(msg)}`;
    const win = window.open(url, '_blank', 'noopener');
    if (!win) {
      window.location.href = url;
    }
  });
}

const sticky = document.querySelector('.sticky');
const pricing = document.querySelector('#pricing');
if (sticky && pricing) {
  new IntersectionObserver(([entry]) => {
    sticky.classList.toggle('visible', !entry.isIntersecting);
  }).observe(pricing);
}

function openPolicy() {
  const id = location.hash.slice(1);
  if (id.startsWith('policy-')) {
    const details = document.getElementById(id);
    if (details) details.open = true;
  }
}
window.addEventListener('hashchange', openPolicy);
openPolicy();
