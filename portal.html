<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>City Metro — Alert Notifications</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<script>
  // Worker URL - trailing slash is removed automatically
  const API_BASE = 'https://api.alerts.citymetro.xyz'.replace(/\/+$/, '');

</script>
<script src="config.js"></script>
<script src="auth.js"></script>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  [hidden]{display:none !important}
  html{scroll-padding-top:90px}
  body{font-family:Helvetica Neue,Helvetica,Arial,sans-serif;background:#eef3f8;color:#1a1a1a;min-height:100vh}
  :focus-visible{outline:3px solid #93c5fd;outline-offset:2px}

  .account-bar{display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:10px 20px;background:#fff;border-bottom:1px solid #e5e7eb;font-size:13px;color:#64748b}
  #who{margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .account-bar a{color:#64748b}

  /* MESSAGE BAR (same look as the announcement bar) */
  .msg-bar{display:none;align-items:center;justify-content:center;padding:11px 20px;font-size:14px;font-weight:700;text-align:center;background:#cfe2f7;color:#16213e}
  .msg-bar.show{display:flex}
  .msg-bar.ok{background:#dcfce7;color:#15803d}
  .msg-bar.err{background:#fee2e2;color:#b91c1c}

  /* INTRO STRIP (same layout as the status banner) */
  .intro{padding:16px 20px;display:flex;align-items:center;gap:14px;border-bottom:1px solid #bfdbfe;background:#eff6ff}
  .intro-icon{font-size:24px;flex-shrink:0}
  .intro .st-label{font-size:17px;font-weight:700;color:#1e40af}
  .intro .st-desc{font-size:13px;color:#64748b;margin-top:2px;word-break:break-word}

  /* PAGE */
  .page{max-width:720px;margin:0 auto;padding:24px 16px 48px}

  /* SECTION */
  .section{margin-bottom:20px;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);background:#fff}
  .section-hdr{background:#fff;color:#1a1a1a;border-bottom:1px solid #efefef;padding:14px 20px;display:flex;align-items:center;gap:10px}
  .section-hdr-icon{font-size:20px}
  .section-hdr-title{font-size:18px;font-weight:700;letter-spacing:.3px;flex:1}

  .hdr-actions button{background:none;border:none;color:#2563eb;font:inherit;font-size:13px;cursor:pointer;padding:2px 0}
  .hdr-actions button:hover{text-decoration:underline}
  .hdr-actions button + button{margin-left:14px}

  .group-label{background:#f8fafc;color:#64748b;font-size:12px;font-weight:700;padding:8px 18px;border-bottom:1px solid #efefef}
  .hint-row{background:#fff;padding:12px 18px;font-size:13px;color:#64748b;border-bottom:1px solid #efefef}

  /* ROWS */
  .row{background:#fff;display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid #efefef;cursor:pointer;transition:background .1s}
  .row:last-child{border-bottom:0}
  .row:hover{background:#f9f9f9}
  .row:has(input:focus-visible){outline:3px solid #93c5fd;outline-offset:-3px}
  .row.on{background:#eff6ff}
  .row-name{flex:1;font-size:16px;font-weight:600}
  .row-sub{font-size:12px;color:#94a3b8;font-weight:400;display:block}
  .row input[type=checkbox]{width:22px;height:22px;accent-color:#2563eb;cursor:pointer;flex-shrink:0}

  .line-badge{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;color:#fff;flex-shrink:0;overflow:hidden}
  .line-badge img{width:100%;height:100%;object-fit:cover;border-radius:50%}
  .line-badge.sm{width:28px;height:28px;font-size:13px}

  /* "EVERYTHING" SWITCH */
  .switch{position:relative;width:48px;height:28px;flex-shrink:0}
  .row .switch input[type=checkbox]{position:absolute;inset:0;opacity:0;cursor:pointer;margin:0;width:100%;height:100%}
  .switch .track{position:absolute;inset:0;background:#cbd5e1;border-radius:999px;transition:background .15s;pointer-events:none}
  .switch .thumb{position:absolute;top:3px;left:3px;width:22px;height:22px;background:#fff;border-radius:50%;transition:transform .15s;pointer-events:none;box-shadow:0 1px 2px rgba(0,0,0,.25)}
  .switch input:checked ~ .track{background:#2563eb}
  .switch input:checked ~ .thumb{transform:translateX(20px)}
  .switch input:focus-visible ~ .track{outline:3px solid #93c5fd;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){.switch .track,.switch .thumb{transition:none}}

  .picker.off{opacity:.45;pointer-events:none}

  /* STATION CHIPS */
  .stn-group{background:#fff;border-bottom:1px solid #efefef;padding:14px 18px}
  .stn-group:last-child{border-bottom:0}
  .stn-hdr{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;margin-bottom:10px}
  .chips{display:flex;flex-wrap:wrap;gap:8px}
  .chip{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid #cbd5e1;border-radius:999px;font-size:13px;cursor:pointer;background:#fff;user-select:none}
  .chip:hover{background:#f8fafc}
  .chip input{width:15px;height:15px;accent-color:#2563eb;cursor:pointer}
  .chip:has(input:checked){background:#eff6ff;border-color:#2563eb}
  .chip.covered{background:#f1f5f9;border-style:dashed;color:#64748b;cursor:default}
  .chip.covered input{cursor:default}
  .chip:has(input:focus-visible){outline:3px solid #93c5fd;outline-offset:2px}

  .empty-row{background:#fff;padding:32px;text-align:center;color:#94a3b8;font-size:14px}

  /* SAVE / SIGN-IN CARD (same as the subscribe box) */
  .subscribe-box{background:#0f172a;border-radius:12px;padding:28px 24px;color:#fff;margin-bottom:20px}
  .sub-title{font-size:20px;font-weight:700;margin-bottom:6px}
  .sub-desc{font-size:13px;color:#94a3b8;margin-bottom:6px}
  .sub-desc strong{color:#fff}
  .sub-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  .sub-btn{display:inline-block;background:#3b82f6;color:#fff;border:none;padding:10px 22px;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none;font-family:inherit}
  .sub-btn:hover{background:#2563eb}
  .sub-btn:disabled{background:#334155;color:#94a3b8;cursor:not-allowed}
  .sub-btn.ghost{background:transparent;border:1px solid #475569;color:#fca5a5}
  .sub-btn.ghost:hover{background:#1e293b}

  .sms-body{padding:16px 18px;font-size:14px;line-height:1.5;display:grid;gap:12px}
  .sms-body input[type=tel],.sms-body input[type=text]{font:inherit;font-size:16px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;width:100%;max-width:280px}
  .sms-body label{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:#475569}
  .sms-body .sub-btn{justify-self:start}
  .sms-note{font-size:13px;color:#64748b}

  footer{text-align:center;font-size:12px;color:#94a3b8;padding:16px;border-top:1px solid #e2e8f0}

  @media(max-width:600px){
    .page{padding:16px 12px 40px}
  }
</style>
</head>
<body>

<script src="/site.js"></script>

<div class="account-bar" id="accountBar" hidden>
  <span id="who"></span>
  <a href="admin.html" id="adminLink" hidden>Admin</a>
</div>

<div class="msg-bar" id="msgBar" role="status"></div>

<!-- Signed in: who/where strip -->
<div class="intro" id="intro" hidden>
  <span class="intro-icon">🔔</span>
  <div>
    <div class="st-label">Your alert notifications</div>
    <div class="st-desc">Emails go to <span id="emailTo"></span></div>
  </div>
</div>

<div class="page">

  <!-- Signed out -->
  <div class="subscribe-box" id="signedOut" hidden>
    <div class="sub-title">Get alerts for the lines you ride</div>
    <div class="sub-desc">Sign in with your City Metro account, then choose the lines and stations you want email alerts about.</div>
    <div class="sub-actions"><button class="sub-btn" id="signInBtn">Sign in</button></div>
  </div>

  <!-- Signed in -->
  <div id="signedIn" hidden>

    <div class="section">
      <div class="section-hdr">
        <span class="section-hdr-icon">🔔</span>
        <span class="section-hdr-title">Alert preferences</span>
      </div>
      <label class="row" id="allRow">
        <span class="row-name">Everything
          <span class="row-sub">Every line and station, including any added later.</span>
        </span>
        <span class="switch">
          <input type="checkbox" id="allToggle" role="switch">
          <span class="track"></span><span class="thumb"></span>
        </span>
      </label>
    </div>

    <div class="picker" id="picker">

      <div class="section">
        <div class="section-hdr">
          <span class="section-hdr-icon">🚇</span>
          <span class="section-hdr-title">Lines</span>
          <span class="hdr-actions">
            <button id="selectAllLines">Select all</button><button id="clearAll">Clear</button>
          </span>
        </div>
        <div class="hint-row">Get an email for anything that affects the line.</div>
        <div id="lineList"><div class="empty-row">Loading…</div></div>
      </div>

      <div class="section">
        <div class="section-hdr">
          <span class="section-hdr-icon">📍</span>
          <span class="section-hdr-title">Stations</span>
        </div>
        <div class="hint-row">Also get emails for specific stations. Stations on a line you picked above are already covered.</div>
        <div id="stationList"><div class="empty-row">Loading…</div></div>
      </div>

    </div>

    <div class="subscribe-box">
      <div class="sub-title">Save your choices</div>
      <div class="sub-desc" id="summary"></div>
      <div class="sub-desc">Incidents and maintenance that affect every line are always emailed to all subscribers.</div>
      <div class="sub-actions">
        <button class="sub-btn" id="saveBtn">Start alerts</button>
        <button class="sub-btn ghost" id="unsubBtn" hidden>Unsubscribe from all alerts</button>
      </div>
    </div>

    <div class="section">
      <div class="section-hdr"><span class="section-hdr-icon">🔔</span><span class="section-hdr-title">Mobile app notifications</span></div>
      <div class="sms-body">
        <div id="appDevices" class="sms-note">Loading…</div>
        <div class="sms-note">These choices are only for phone notifications. Your email choices above are separate.</div>
        <div id="appLines"></div>
        <button class="sub-btn" id="appSaveBtn">Save app settings</button>
        <button class="sub-btn" id="appOffBtn" hidden>Turn off on all my devices</button>
      </div>
    </div>

    <div class="section" id="smsSection" hidden>
      <div class="section-hdr"><span class="section-hdr-icon">📱</span><span class="section-hdr-title">Text alerts</span></div>
      <div class="sms-body">
        <div class="sms-note">Texts come from City Metro’s alert number. Every message starts with “City Metro Transit:”. You only get new incidents, a heads-up shortly before maintenance, and when things are resolved. US and Canada only. Message and data rates may apply. Reply STOP to opt out, START to resume.</div>
        <div id="smsNeedSave">Save your line and station choices above first. Texts follow the same choices.</div>
        <div id="smsAdd" class="sms-body" style="padding:0" hidden>
          <input type="tel" id="smsPhone" autocomplete="tel" placeholder="+1 415 555 0123" aria-label="Mobile number with country code">
          <div class="sms-note">Include the country code: <strong>+1</strong> for US and Canada, then your area code and number.</div>
          <label><input type="checkbox" id="smsConsent"> I agree to receive City Metro Transit alert texts at this number.</label>
          <button class="sub-btn" id="smsSendBtn">Text me a code</button>
        </div>
        <div id="smsVerify" class="sms-body" style="padding:0" hidden>
          <input type="text" id="smsCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit code" aria-label="Verification code">
          <button class="sub-btn" id="smsVerifyBtn">Verify number</button>
        </div>
        <div id="smsOn" class="sms-body" style="padding:0" hidden>
          <div>Texts are on for the number ending in <strong id="smsEnding"></strong>.</div>
          <button class="sub-btn" id="smsRemoveBtn">Stop texts</button>
        </div>
        <div class="sms-note" id="smsUsage"></div>
      </div>
    </div>

  </div>
</div>

<footer>City Metro Transit Authority &nbsp;·&nbsp; Alert Notifications &nbsp;·&nbsp; Powered by Cloudflare Pages</footer>

<script>
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

  const GROUPS = [
    { type: 'rail',          label: 'Rail & Busway' },
    { type: 'bus',           label: 'Bus' },
    { type: 'accessibility', label: 'Accessibility' },
  ];
  const typeOf = l => (l.type === 'bus' || l.type === 'accessibility') ? l.type : 'rail';

  let lines = [];                        // [{id,name,color,type,iconUrl,waypoints}]
  let me    = null;                      // {email,name,isAdmin,subscription}
  const sel = { all: false, lines: new Set(), stations: new Set() };
  let subscribed = false;

  // Same badge as the status page
  function lineBadge(line, small) {
    const cls = 'line-badge' + (small ? ' sm' : '');
    if (line.iconUrl) return `<div class="${cls}"><img src="${esc(line.iconUrl)}" alt=""></div>`;
    const letter = (line.name || line.id).replace(/\s*(line|route)\s*/i, '').trim().charAt(0).toUpperCase();
    return `<div class="${cls}" style="background:${esc(line.color || '#64748b')}">${esc(letter)}</div>`;
  }

  // ── message bar ───────────────────────────────────────────
  function msg(kind, text) {
    const b = $('msgBar');
    b.className = 'msg-bar show ' + (kind || '');
    b.textContent = text;
  }
  function clearMsg() { $('msgBar').className = 'msg-bar'; }

  // ── views ─────────────────────────────────────────────────
  function setAuthButtons(signedIn) {
    $('authBtn').textContent = signedIn ? 'Sign out' : 'Sign in';
  }

  function showSignedOut() {
    $('signedIn').hidden = true;
    $('intro').hidden = true;
    $('signedOut').hidden = false;
    $('adminLink').hidden = true;
    $('who').textContent = '';
    $('accountBar').hidden = true;
    setAuthButtons(false);
  }

  function showSignedIn() {
    $('signedOut').hidden = true;
    $('signedIn').hidden = false;
    $('intro').hidden = false;
    $('adminLink').hidden = !me.isAdmin;
    $('who').textContent = me.name || me.email;
    $('accountBar').hidden = false;
    $('emailTo').textContent = me.email || 'no email on your account';
    setAuthButtons(true);
    render();
  }

  // ── rendering ─────────────────────────────────────────────
  function coveredBy(station) {
    return lines.find(l => sel.lines.has(l.id) && (l.waypoints || []).includes(station));
  }

  function render() {
    $('allToggle').checked = sel.all;
    $('picker').classList.toggle('off', sel.all);
    $('picker').setAttribute('aria-disabled', sel.all);
    $('allRow').classList.toggle('on', sel.all);

    // lines, grouped like the status page
    const used = GROUPS.map(g => ({ ...g, items: lines.filter(l => typeOf(l) === g.type) })).filter(g => g.items.length);
    $('lineList').innerHTML = used.length ? used.map(g => `
      ${used.length > 1 ? `<div class="group-label">${g.label}</div>` : ''}
      ${g.items.map(l => `
        <label class="row ${sel.lines.has(l.id) ? 'on' : ''}">
          ${lineBadge(l)}
          <span class="row-name">${esc(l.name)}<span class="row-sub">${(l.waypoints || []).length} stations</span></span>
          <input type="checkbox" data-line="${esc(l.id)}" ${sel.lines.has(l.id) ? 'checked' : ''} ${sel.all ? 'disabled' : ''} aria-label="${esc(l.name)}">
        </label>`).join('')}
    `).join('') : '<div class="empty-row">No lines are set up yet.</div>';

    // stations, per line
    const withStations = lines.filter(l => (l.waypoints || []).length);
    $('stationList').innerHTML = withStations.length ? withStations.map(l => `
      <div class="stn-group">
        <div class="stn-hdr">${lineBadge(l, true)}${esc(l.name)}</div>
        <div class="chips">
          ${l.waypoints.map(w => {
            const cov = coveredBy(w);
            const on  = sel.stations.has(w) || !!cov;
            return `<label class="chip ${cov ? 'covered' : ''}" ${cov ? `title="Covered by ${esc(cov.name)}"` : ''}>
              <input type="checkbox" data-station="${esc(w)}" ${on ? 'checked' : ''} ${(cov || sel.all) ? 'disabled' : ''}>
              ${esc(w)}
            </label>`;
          }).join('')}
        </div>
      </div>`).join('') : '<div class="empty-row">No stations are set up yet.</div>';

    // summary
    if (sel.all) {
      $('summary').innerHTML = "You'll get emails about <strong>everything</strong>.";
    } else {
      const parts = [];
      const ln = lines.filter(l => sel.lines.has(l.id)).map(l => l.name);
      const st = [...sel.stations].filter(s => !coveredBy(s));
      if (ln.length) parts.push(ln.map(esc).join(', '));
      if (st.length) parts.push((st.length === 1 ? 'station ' : 'stations ') + st.map(esc).join(', '));
      $('summary').innerHTML = parts.length
        ? `You'll get emails about <strong>${parts.join(' and ')}</strong>.`
        : 'Nothing selected yet. Pick lines or stations, or turn on Everything.';
    }

    const nothing = !sel.all && !sel.lines.size && !sel.stations.size;
    $('saveBtn').disabled = nothing;
    $('saveBtn').textContent = subscribed ? 'Save changes' : 'Start alerts';
    $('unsubBtn').hidden = !subscribed;
    renderSms();
  }

  // ── interaction ───────────────────────────────────────────
  $('allToggle').addEventListener('change', e => { sel.all = e.target.checked; clearMsg(); render(); });

  $('lineList').addEventListener('change', e => {
    const id = e.target.dataset.line;
    if (!id) return;
    e.target.checked ? sel.lines.add(id) : sel.lines.delete(id);
    clearMsg(); render();
  });

  $('stationList').addEventListener('change', e => {
    const s = e.target.dataset.station;
    if (!s) return;
    e.target.checked ? sel.stations.add(s) : sel.stations.delete(s);
    clearMsg(); render();
  });

  $('selectAllLines').addEventListener('click', () => { lines.filter(l => typeOf(l) !== 'accessibility').forEach(l => sel.lines.add(l.id)); clearMsg(); render(); });
  $('clearAll').addEventListener('click', () => { sel.lines.clear(); sel.stations.clear(); clearMsg(); render(); });

  const signIn  = () => MetroAuth.login('/portal');
  const onAuth  = () => MetroAuth.isSignedIn() ? MetroAuth.logout() : signIn();
  $('signInBtn').addEventListener('click', signIn);
  $('authBtn').addEventListener('click', onAuth);
  setAuthButtons(MetroAuth.isSignedIn());

  $('saveBtn').addEventListener('click', async () => {
    const btn = $('saveBtn');
    btn.disabled = true; btn.textContent = 'Saving…';
    try {
      const first = !subscribed;
      await MetroAuth.api('/api/subscription', 'PUT', {
        all: sel.all, lines: [...sel.lines], stations: [...sel.stations],
      });
      subscribed = true;
      msg('ok', first ? 'Alerts are on. A confirmation email is on its way.' : 'Your notification choices are saved.');
    } catch (e) { handleError(e); }
    render();
  });

  $('unsubBtn').addEventListener('click', async () => {
    if (!confirm('Stop all City Metro alert emails?')) return;
    try {
      await MetroAuth.api('/api/subscription', 'DELETE');
      if (sms.enabled !== false) await MetroAuth.api('/api/sms', 'DELETE');
      sms.ending = null; sms.pending = false;
      subscribed = false;
      sel.all = false; sel.lines.clear(); sel.stations.clear();
      msg('', 'You are unsubscribed. Pick lines or stations any time to turn alerts back on.');
    } catch (e) { handleError(e); }
    render();
  });

  // ── text alerts ───────────────────────────────────────────
  const sms = { pending: false };
  function renderSms() {
    $('smsSection').hidden = sms.enabled === false || !('ending' in sms);
    $('smsNeedSave').hidden = subscribed || !!sms.ending;
    $('smsAdd').hidden = !subscribed || !!sms.ending;
    $('smsVerify').hidden = !subscribed || !!sms.ending || !sms.pending;
    $('smsOn').hidden = !sms.ending;
    $('smsEnding').textContent = sms.ending || '';
    $('smsSendBtn').textContent = sms.pending ? 'Send a new code' : 'Text me a code';
    $('smsUsage').textContent = sms.limit ? `Admin: ${sms.used} of ${sms.limit} texts used this month.` : '';
  }
  async function smsAction(btn, work) {
    btn.disabled = true;
    try { await work(); } catch (e) { handleError(e); }
    btn.disabled = false;
    renderSms();
  }
  $('smsSendBtn').addEventListener('click', e => smsAction(e.target, async () => {
    await MetroAuth.api('/api/sms/start', 'POST', { phone: $('smsPhone').value, consent: $('smsConsent').checked });
    sms.pending = true;
    msg('ok', 'Code sent. Enter it under Text alerts.');
  }));
  $('smsVerifyBtn').addEventListener('click', e => smsAction(e.target, async () => {
    const r = await MetroAuth.api('/api/sms/verify', 'POST', { code: $('smsCode').value });
    sms.ending = r.ending; sms.pending = false; $('smsCode').value = '';
    msg('ok', r.confirmed ? 'Number verified. A confirmation text is on its way.' : 'Number verified and texts are on.');
  }));
  $('smsRemoveBtn').addEventListener('click', e => smsAction(e.target, async () => {
    await MetroAuth.api('/api/sms', 'DELETE');
    sms.ending = null;
    msg('', 'Text alerts are off.');
  }));

  // ── mobile app notifications ──────────────────────────────
  const appBox = () => [...$('appLines').querySelectorAll('input')];
  function renderApp(r) {
    $('appDevices').textContent = r.devices
      ? `Notifications are on for ${r.devices} device${r.devices === 1 ? '' : 's'}.`
      : 'No devices yet. Open the City Metro app on your phone, sign in, and turn on notifications.';
    $('appOffBtn').hidden = !r.devices;
  }
  async function loadApp() {
    try {
      const [r, lines] = await Promise.all([MetroAuth.api('/api/push/prefs'), MetroAuth.api('/api/lines')]);
      $('appLines').replaceChildren(...[{ id: '*', name: 'All lines' }, ...lines].map(l => {
        const label = document.createElement('label');
        const input = Object.assign(document.createElement('input'), { type: 'checkbox', value: l.id,
          checked: l.id === '*' ? r.all : (r.all && typeOf(l) !== 'accessibility') || r.lines.includes(l.id) });
        const access = l.id !== '*' && typeOf(l) === 'accessibility';
        if (access) input.dataset.access = '1';
        input.onchange = () => {
          // "All lines" means rail and bus only; accessibility is picked separately.
          if (l.id === '*') appBox().slice(1).filter(c => !c.dataset.access).forEach(c => { c.checked = input.checked; });
          else if (!access && !input.checked) appBox()[0].checked = false;
        };
        label.append(input, ' ' + l.name);
        return label;
      }));
      renderApp(r);
    } catch (e) { $('appDevices').textContent = 'App settings are unavailable right now.'; console.warn(e); }
  }
  $('appSaveBtn').addEventListener('click', async () => {
    try {
      const boxes = appBox(), all = !!boxes[0]?.checked;
      renderApp(await MetroAuth.api('/api/push/prefs', 'PUT',
        { all, lines: boxes.slice(1).filter(c => c.checked && (!all || c.dataset.access)).map(c => c.value) }));
      msg('ok', 'App notification settings saved.');
    } catch (e) { handleError(e); }
  });
  $('appOffBtn').addEventListener('click', async () => {
    try { await MetroAuth.api('/api/push/prefs', 'DELETE'); renderApp({ devices: 0 }); msg('', 'App notifications are off.'); }
    catch (e) { handleError(e); }
  });

  function handleError(e) {
    if (e.code === 'AUTH') { showSignedOut(); msg('err', e.message); return; }
    msg('err', e.message);
  }

  // ── start ─────────────────────────────────────────────────
  (async function init() {
    if (new URLSearchParams(location.search).get('unsubscribed') === '1') {
      msg('', 'You have been unsubscribed from City Metro alerts. Sign in any time to turn them back on.');
      history.replaceState(null, '', location.pathname);
    }

    if (!MetroAuth.isSignedIn()) return showSignedOut();

    try {
      const [profile, lineList] = await Promise.all([
        MetroAuth.api('/api/me'),
        fetch(API_BASE + '/api/lines').then(r => r.json()),
      ]);
      me = profile; lines = lineList;
      if (me.subscription) {
        subscribed = true;
        sel.all = me.subscription.all;
        me.subscription.lines.forEach(id => sel.lines.add(id));
        me.subscription.stations.forEach(s => sel.stations.add(s));
      }
      try { Object.assign(sms, await MetroAuth.api('/api/sms')); } catch (e) { console.warn(e); }
      showSignedIn();
      loadApp();
      if (!me.email) msg('err', 'Your account has no email address. Add one in your City Metro account settings, then reload this page.');
    } catch (e) {
      handleError(e);
      if (e.code !== 'AUTH') showSignedOut();
    }
  })();
</script>
</body>
</html>