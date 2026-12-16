/* Myotrek 3D loading state, shared by every 3D page.
   Put <div class="loading" id="loading"></div> inside #stage, then load this script straight after it.
   The page removes #loading once its first 3D frame is ready. Until then this shows a pulsing figure,
   a note if loading is slow, and a "Try again" message if the 3D code could not be downloaded. */
(function(){
  var el = document.getElementById('loading');
  if (!el) return;
  var css = document.createElement('style');
  css.textContent =
    '#loading{position:absolute; inset:0; display:grid; place-items:center; align-content:center; gap:14px; z-index:3; pointer-events:none; text-align:center; padding:24px; color:var(--fg-3); font:14px/1.45 var(--font-body, system-ui, sans-serif)}' +
    '#loading svg{width:min(120px, 30vw); height:auto; opacity:.55; animation:myoPulse 1.6s ease-in-out infinite}' +
    '#loading svg *{fill:var(--line, rgba(22,44,60,.11)); stroke:var(--fg-3, #7C8994); stroke-width:1.2}' +
    '#loading .lt{font-weight:700; color:var(--fg-2, #4C5B68)}' +
    '#loading .ls{max-width:300px}' +
    '#loading button{pointer-events:auto; border:1px solid var(--line); background:var(--panel, #fff); color:var(--fg, #16222C); border-radius:999px; padding:8px 16px; font:700 14px var(--font-body, system-ui, sans-serif); cursor:pointer}' +
    '.embed #loading .ls{display:none}' +
    '@keyframes myoPulse{50%{opacity:.25}}' +
    '@media (prefers-reduced-motion: reduce){#loading svg{animation:none}}';
  document.head.appendChild(css);
  el.setAttribute('role', 'status');
  el.innerHTML =
    '<svg viewBox="0 0 60 120" aria-hidden="true"><circle cx="30" cy="12" r="9"/><rect x="18" y="24" width="24" height="42" rx="11"/>' +
    '<rect x="7" y="27" width="9" height="34" rx="4.5"/><rect x="44" y="27" width="9" height="34" rx="4.5"/>' +
    '<rect x="19" y="66" width="10" height="48" rx="5"/><rect x="31" y="66" width="10" height="48" rx="5"/></svg>' +
    '<span class="lt">Loading the 3D model…</span><span class="ls" hidden></span>';
  var slow = setTimeout(function(){
    if (!el.isConnected) return;
    var s = el.querySelector('.ls'); s.hidden = false;
    s.textContent = 'Still loading. On a slow connection this can take a little while.';
  }, 8000);
  // the 3D code failed to download (offline, or the CDN is blocked)
  function failed(){
    if (!el.isConnected) return;
    clearTimeout(slow);
    el.innerHTML = '<span class="lt">The 3D model couldn’t load.</span><span class="ls">Check your internet connection, then try again.</span><button type="button">Try again</button>';
    el.querySelector('button').onclick = function(){ location.reload(); };
  }
  addEventListener('error', function(e){ var t = e.target; if (t && t.tagName === 'SCRIPT' && t !== document.currentScript) failed(); }, true);
  setTimeout(function(){ if (el.isConnected && !document.querySelector('#stage canvas')) failed(); }, 60000);
})();
