// ─────────────────────────────────────────────────────────────────────────────
//  City Metro - shared header, menu and announcement bar for every public page.
//  EDIT YOUR LINKS BELOW. Nothing else in this file needs to change.
//
//  A plain link:  { label: 'Home', url: 'https://...' }
//  A dropdown:    { label: 'About', links: [ ['Name', 'https://...'], ... ] }
//  Both:          add url to a dropdown. The name opens the page, the arrow opens the list.
// ─────────────────────────────────────────────────────────────────────────────
const SITE_MENU = [
  { label: 'Home', url: 'https://citymetro.xyz' },
  { label: 'About', url: 'https://citymetro.xyz/about', links: [
    ['Contact', 'https://citymetro.xyz/contact'],
    ['Rail and Bus Lines', 'https://citymetro.xyz/lines'],
    ['City Metro Shop', 'https://shop.citymetro.xyz'],
    ['Transit Museum', 'https://citymetro.xyz/transit-museum'],
    ['City Metro Support', 'https://support.citymetro.xyz'],
    ['Republic State Railways', 'https://rsr.citymetro.xyz'],
    ['City MetroLink', 'https://metrolink.citymetro.xyz'],
  ]},
  { label: 'Fares', url: 'https://citymetro.xyz/fares', links: [
    ['Fares', 'https://citymetro.xyz/fares'],
    ['MyBrickPass', 'https://mybrickpass.citymetro.xyz'],
  ]},
  { label: 'Ride', url: 'https://citymetro.xyz/ride', links: [
    ['Metro Map', 'https://map.citymetro.xyz'],
    ['Trip Planner', 'https://trip-planner.citymetro.xyz'],
    ['Transit Alerts', '/'],
  ]},
  { label: 'Safety', url: 'https://citymetro.xyz/safety', links: [
    ['Transit Police', 'https://police.citymetro.xyz'],
    ['Lego City Police', 'https://lccity.republicstates.xyz/police/home'],
    ["Lego City County Sheriff's Department", 'https://lccounty.republicstates.xyz/sheriff/home'],
  ]},
];
const SITE_LOGO = '/logo.png';

// ─────────────────────────────────────────────────────────────────────────────
//  Below here runs the header. Also provides siteEsc() and siteLineBadges().
// ─────────────────────────────────────────────────────────────────────────────
const siteEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

// Line images for the detail pages. Shows the line's icon, or a coloured letter if it has none.
function siteLineBadges(ids, lines) {
  if (!ids || !ids.length) return '';
  // Rail first (A to Z), then bus (by number), then anything else.
  const rank = l => l.type === 'bus' ? 1 : l.type === 'accessibility' ? 2 : 0;
  const key = l => String(l.name || l.id).replace(/\b(bus|line|route)\b/gi, '').trim();
  const sorted = ids.map(id => (lines || []).find(x => x.id === id) || { id, name: id })
    .sort((a, b) => rank(a) - rank(b) || key(a).localeCompare(key(b), 'en', { numeric: true }));
  return '<span class="sh-badges">' + sorted.map(l => {
    const id = l.id;
    const letter = siteEsc(String(l.name || id).replace(/\s*(line|route)\s*/i, '').trim().toUpperCase().slice(0, 3));
    const name = siteEsc(l.name || id);
    // Bus lines: just the number in a circle of the line's colour (no image).
    if (l.type === 'bus') {
      const num = String(l.name || id).replace(/\b(bus|line|route)\b/gi, '').trim();
      return `<span class="sh-badge${num.length > 3 ? ' long' : ''}" title="${name}" role="img" aria-label="${name}" style="background:${siteEsc(l.color || '#64748b')}">${siteEsc(num)}</span>`;
    }
    const img = l.iconUrl ? `<img src="${siteEsc(l.iconUrl)}" alt="${name}" onerror="this.remove()">` : '';
    return `<span class="sh-badge" title="${name}" role="img" aria-label="${name}" style="background:${l.iconUrl ? 'transparent' : siteEsc(l.color || '#64748b')}">${img || letter}</span>`;
  }).join('') + '</span>';
}

(function () {
  const css = `
  .sh-ann{display:none;position:relative;padding:12px 52px;text-align:center;font-size:14px;font-weight:700;line-height:1.45;background:#d2e0f1;color:#101828}
  .sh-ann.show{display:block}
  .sh-ann.warning{background:#fde047;color:#101828}
  .sh-ann.critical{background:#c81e1e;color:#fff}
  .sh-ann a{display:block;color:inherit;text-decoration:underline}
  .sh-x{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:32px;height:32px;background:none;border:0;color:inherit;font-size:26px;font-weight:400;cursor:pointer}
  .sh-hdr{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:66px;padding:10px 26px;background:#fff;border-bottom:1px solid #e5e7eb}
  .sh-logo img{display:block;width:40px;height:40px;object-fit:contain}
  .sh-nav{display:flex;align-items:center;gap:28px}
  .sh-item{position:relative}
  .sh-top{display:flex;align-items:center;gap:6px;background:none;border:0;padding:8px 4px;font:inherit;font-size:15px;color:#101828;text-decoration:none;cursor:pointer}
  .sh-chev{display:inline-block;width:7px;height:7px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(135deg)}
  .sh-row{display:flex;align-items:center}
  .sh-tog{padding:8px 6px}
  .sh-sub{display:none;position:absolute;top:calc(100% + 8px);left:0;min-width:240px;padding:8px;background:#fff;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.14);z-index:110}
  .sh-item.open .sh-sub{display:block}
  .sh-sub a{display:block;padding:9px 14px;border-radius:6px;font-size:14px;color:#101828;text-decoration:none;white-space:nowrap}
  .sh-sub a:hover{background:#f4f6fa}
  .sh-cta{background:#24458a;color:#fff;text-decoration:none;font-size:15px;font-weight:700;padding:11px 24px;border-radius:999px;text-align:center;white-space:nowrap}
  .sh-burger{display:none;position:relative;width:36px;height:36px;background:none;border:0;cursor:pointer}
  .sh-burger span{position:absolute;left:4px;width:28px;height:3px;background:#101828;transition:transform .15s,opacity .15s}
  .sh-burger span:nth-child(1){top:8px}.sh-burger span:nth-child(2){top:17px}.sh-burger span:nth-child(3){top:26px}
  body.sh-open{overflow:hidden}
  .sh-open .sh-burger span:nth-child(1){transform:translateY(9px) rotate(45deg)}
  .sh-open .sh-burger span:nth-child(2){opacity:0}
  .sh-open .sh-burger span:nth-child(3){transform:translateY(-9px) rotate(-45deg)}
  .sh-badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
  .sh-badge{position:relative;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;overflow:hidden;color:#fff;font-size:15px;font-weight:700}
  .sh-badge img{width:100%;height:100%;object-fit:cover}
  .sh-badge.long{font-size:12px}
  .sh-ctas{display:flex;gap:10px}
  .sh-ctas .sh-cta{border:0;font-family:inherit;line-height:1.2;cursor:pointer}
  @media(max-width:900px){
    .sh-burger{display:block}
    .sh-nav{display:none;position:fixed;left:0;right:0;bottom:0;z-index:99;flex-direction:column;align-items:stretch;gap:0;overflow-y:auto;background:#fff;padding:16px 24px calc(20px + env(safe-area-inset-bottom))}
    .sh-open .sh-nav{display:flex}
    .sh-item{flex-shrink:0}
    .sh-top{width:100%;justify-content:space-between;min-height:68px;padding:0 4px;font-size:21px;font-weight:700}
    .sh-top .sh-chev{width:11px;height:11px;margin-right:12px;transform:rotate(45deg)}
    .sh-item.open .sh-chev{transform:rotate(135deg)}
    .sh-item.open .sh-top{background:#f4f6fa}
    .sh-row .sh-link{flex:1;justify-content:flex-start}
    .sh-row .sh-tog{width:64px;flex-shrink:0;justify-content:flex-end}
    .sh-item.open .sh-row{background:#f4f6fa}
    .sh-sub{position:static;box-shadow:none;min-width:0;padding:4px 0 8px}
    .sh-sub a{padding:14px 20px;font-size:17px;color:#5b6475;white-space:normal}
    .sh-ctas{flex-direction:column;margin-top:auto;padding-top:16px;flex-shrink:0}
    .sh-ctas .sh-cta{padding:15px 24px;font-size:17px}
  }
  @media(prefers-reduced-motion:reduce){.sh-burger span{transition:none}}`;

  const menu = SITE_MENU.map(m => m.links
    ? `<div class="sh-item">${m.url
        ? `<div class="sh-row"><a class="sh-top sh-link" href="${siteEsc(m.url)}">${siteEsc(m.label)}</a><button type="button" class="sh-top sh-tog" aria-expanded="false" aria-label="Show ${siteEsc(m.label)} menu"><span class="sh-chev" aria-hidden="true"></span></button></div>`
        : `<button type="button" class="sh-top" aria-expanded="false">${siteEsc(m.label)}<span class="sh-chev" aria-hidden="true"></span></button>`}
        <div class="sh-sub">${m.links.map(([n, u]) => `<a href="${siteEsc(u)}">${siteEsc(n)}</a>`).join('')}</div></div>`
    : `<div class="sh-item"><a class="sh-top" href="${siteEsc(m.url)}">${siteEsc(m.label)}</a></div>`).join('');

  // The portal page gets Sign in / Sign out here; every other page gets a Notifications link.
  const account = /\/portal(\.html)?\/?$/.test(location.pathname)
    ? '<button type="button" class="sh-cta" id="authBtn">Sign in</button>'
    : '<a class="sh-cta" href="/portal">Notifications</a>';

  const me = document.currentScript;
  me.insertAdjacentHTML('beforebegin', `<style>${css}</style>
    <div class="sh-ann" role="status"><span></span><button type="button" class="sh-x" aria-label="Dismiss">×</button></div>
    <header class="sh-hdr">
      <a class="sh-logo" href="/" aria-label="City Metro Alerts home"><img src="${SITE_LOGO}" alt="City Metro"></a>
      <nav class="sh-nav">${menu}<div class="sh-ctas">${account}</div></nav>
      <button type="button" class="sh-burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </header>`);

  const hdr = document.querySelector('.sh-hdr');
  const nav = hdr.querySelector('.sh-nav');
  const burger = hdr.querySelector('.sh-burger');
  const closeSubs = except => hdr.querySelectorAll('.sh-item.open').forEach(i => {
    if (i !== except) { i.classList.remove('open'); i.querySelector('button').setAttribute('aria-expanded', 'false'); }
  });
  const setMenu = open => {
    if (open) nav.style.top = hdr.getBoundingClientRect().bottom + 'px';
    document.body.classList.toggle('sh-open', open);
    burger.setAttribute('aria-expanded', open);
    if (!open) closeSubs();
  };
  burger.onclick = () => setMenu(!document.body.classList.contains('sh-open'));
  document.addEventListener('click', e => {
    const btn = e.target.closest('button.sh-top');
    if (!btn) { if (!e.target.closest('.sh-hdr')) closeSubs(); return; }
    const item = btn.closest('.sh-item');
    closeSubs(item);
    btn.setAttribute('aria-expanded', item.classList.toggle('open'));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width:901px)').addEventListener('change', () => { nav.style.top = ''; setMenu(false); });

  // Your custom announcement (Admin -> Announcement): info = blue, warning = yellow, critical = red.
  const bar = document.querySelector('.sh-ann');
  if (typeof API_BASE === 'string') fetch(API_BASE + '/api/announcement').then(r => r.json()).then(d => {
    if (!d || !d.text || sessionStorage.getItem('ann_dismissed') === d.setAt) return;
    const link = /^(https?:\/\/|\/)/i.test(d.link || '') ? `<a href="${siteEsc(d.link)}">Learn more</a>` : '';
    bar.querySelector('span').innerHTML = siteEsc(d.text) + link;
    bar.classList.add('show', ['warning', 'critical'].includes(d.type) ? d.type : 'info');
    bar.querySelector('button').onclick = () => { sessionStorage.setItem('ann_dismissed', d.setAt); bar.classList.remove('show'); };
  }).catch(() => {});
})();