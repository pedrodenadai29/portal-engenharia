/* V98.27 - Carregamento sequencial com cache atualizado. */
(() => {
  'use strict';
  const sources = [
  "mes/data/mes-data.js?v=98.43.0",
  "mes/mes-labels.js?v=98.43.0",
  "mes/assets/geografia.js?v=98.43.0",
  "mes/vendor/leaflet/leaflet.js",
  "mes/mapa.config.js?v=98.43.0",
  "mes/mes-map.js?v=98.43.0",
  "mes/mes-surface.js?v=98.43.0",
  "mes/exportar-xlsx.js?v=98.43.0",
  "mes/mes.js?v=98.43.0",
  "mes/mes-filter-ui.js?v=98.43.0",
  "assistente/treinamentos.js?v=98.43.0",
  "assistente/rag.js?v=98.43.0",
  "assistente/consulta.js?v=98.43.0",
  "script.js?v=98.43.0"
];
  let started = false;
  const start = async () => {
    if (started) return;
    started = true;
    document.body.querySelectorAll(':scope > :not(#portalIntro):not(script)').forEach(node => node.inert = true);
    try {
      for (const src of sources) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = src; script.async = false;
          script.onload = resolve;
          script.onerror = () => reject(new Error('Falha ao carregar ' + src));
          document.body.appendChild(script);
        });
        // Yield to input and painting between independent file executions.
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      await window.PORTAL_INITIALIZED;
      window.PORTAL_READY = true;
      window.dispatchEvent(new Event('portal:ready'));
    } catch (error) {
      console.error(error);
      const notice = document.createElement('div');
      notice.setAttribute('role', 'alert');
      notice.textContent = 'Não foi possível carregar o portal. Recarregue a página para tentar novamente.';
      notice.style.cssText = 'position:fixed;bottom:20px;left:20px;right:20px;z-index:99999;padding:18px;background:#fff;color:#8d0010;border:1px solid #e3000f;border-radius:10px';
      document.body.appendChild(notice);
    } finally {
      document.documentElement.classList.remove('portal-booting');
      document.body.querySelectorAll(':scope > [inert]').forEach(node => node.inert = false);
    }
  };
  if (window.PORTAL_INTRO_DONE || !document.getElementById('portalIntro')) start();
  else {
    window.addEventListener('portal:intro-complete', start, {once:true});
    // Defensive recovery if the intro file itself could not load.
    setTimeout(() => { if (!started) { document.getElementById('portalIntro').hidden = true; window.scrollTo({top:0,left:0,behavior:'instant'}); document.documentElement.classList.remove('portal-opening'); document.documentElement.classList.add('portal-revealing', 'portal-intro-finished'); start(); } }, 4000);
  }
})();
