/* =====================================================================
   Seventy-Two — boot
   ===================================================================== */
(function () {
  function boot() {
    try {
      if (window.E && window.E.loadSave) window.E.loadSave();
    } catch (e) {}
    if (window.UI && window.UI.init) window.UI.init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
