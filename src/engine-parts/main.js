/* ===================== boot ===================== */
(function boot() {
  let storageOK = true;
  try { localStorage.setItem('sai_erp_probe', '1'); localStorage.removeItem('sai_erp_probe'); } catch (e) { storageOK = false; }
  try { const th = localStorage.getItem(THEME_KEY); if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) { }
  DB = dbLoad(); if (!DB) seedDemo();
  try { const sid = localStorage.getItem(SESS_KEY); if (sid) { const u = DB.users.find(x => x.id === sid && x.active); if (u) ctx.user = u; } } catch (e) { }
  if (ctx.user) { const g = routeFromHash(); route = g && resolve(g) ? g : firstAllowed(); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = $$('.ov').pop(); if (o) o.remove(); } });
  render();
  if (!storageOK) toast('Browser storage is unavailable here, so changes last only until you reload. Use Settings → Data to download a backup.', 'warn');
})();
