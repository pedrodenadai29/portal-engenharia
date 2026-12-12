/* MES V98.38 - refinamentos visuais dos retornos e animações progressivas dos setores. */
(() => {
  'use strict';
  const app = document.getElementById('mesApp');
  if (!app) return;
  const data = window.MES_DATA, geo = window.MES_GEOGRAPHY ? {...window.MES_GEOGRAPHY,cities:window.MES_DATA?.cities||window.MES_GEOGRAPHY.cities} : null;
  if (!data || data.schemaVersion !== 1 || !Array.isArray(data.records) || !geo) {
    app.innerHTML = '<div class="mes-empty" role="alert">Não foi possível carregar os dados MES. Confira os arquivos da pasta mes e recarregue a página.</div>';
    return;
  }
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = x => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const n = x => typeof x === 'number' && Number.isFinite(x);
  const fmt = x => n(x) ? x.toLocaleString('pt-BR', {maximumFractionDigits:0}) : '—';
  // O snapshot de origem mantém os rótulos históricos; a apresentação usa a nomenclatura vigente.
  const unitLabel = value => window.MES_LABELS?.unit(value) ?? value;
  const sectorLabel = value => window.MES_LABELS?.sector(value) ?? value;
  const descriptionLabel = value => window.MES_LABELS?.description(value) ?? value;
  const pointingLabel = value => window.MES_LABELS?.pointing(value) ?? value;
  const typeLabel = value => window.MES_LABELS?.type(value) ?? value;
  const cityLabel = value => window.MES_LABELS?.city(value) ?? value;
  const unitById = new Map(data.units.map(u=>[u.id,u]));
  const cities = [...geo.cities];
  if(data.units.some(u=>u.city==='nao-localizada')) cities.push({id:'nao-localizada',name:'Cidade não localizada',uf:'',lat:null,lon:null});
  const searchIndex=new Map(data.records.map(r=>[r.id,norm([r.ct,r.gm,r.description,r.type,r.pointing,pointingLabel(r.pointing),r.sector,sectorLabel(r.sector),r.description,descriptionLabel(r.description),r.sectorGroup,r.shed,unitById.get(r.unit)?.name].join(' '))]));
  const state={city:'',unit:'',sector:'',type:'',pointing:'',query:'',page:1};
  let lastTrigger=null;
  const cityName=id=>{const c=cities.find(x=>x.id===id);return c?cityLabel(c.name)+(c.uf?' / '+c.uf:''):id;};
  const option=(id,label)=>`<option value="${esc(id)}">${esc(label)}</option>`;
  let navSequence=0;
  const scrollTo = (el,{instant=false,progressive=false}={}) => {
    if(!el)return Promise.resolve();
    const topbar=document.querySelector('.topbar');
    const top=Math.max(0,window.scrollY+el.getBoundingClientRect().top-(topbar?.getBoundingClientRect().height||90)-16);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const longJump=Math.abs(top-window.scrollY)>window.innerHeight*1.25;
    // O navegador anima o scroll no compositor. Evitar interpolar altura do DOM
    // ou zoom do mapa no mesmo intervalo; o modo instantaneo continua para
    // acessibilidade e para deslocamentos longos que nao vieram dos pins.
    const smooth=!instant&&!reduced&&(progressive||!longJump);
    if(!smooth){window.scrollTo({top,behavior:'instant'});return Promise.resolve();}
    const sequence=++navSequence;
    document.documentElement.classList.add('mes-nav-scrolling');
    return new Promise(resolve=>{
      let finished=false;
      const finish=()=>{
        if(finished)return;
        finished=true;
        window.removeEventListener('scrollend',onScrollEnd);
        clearTimeout(fallback);
        if(sequence===navSequence)document.documentElement.classList.remove('mes-nav-scrolling');
        resolve();
      };
      const onScrollEnd=()=>finish();
      const fallback=window.setTimeout(finish,1400);
      window.addEventListener('scrollend',onScrollEnd,{once:true});
      window.scrollTo({top,behavior:'smooth'});
      if(Math.abs(top-window.scrollY)<2)requestAnimationFrame(finish);
    });
  };
  app.innerHTML=`
    
    <div class="mes-overview" aria-label="Inventário MES e seleção de cidades">
      <div class="mes-overview-total">
        <span class="mes-eyebrow">INVENTÁRIO MES</span>
        <strong>${fmt(data.records.length)}</strong>
        <span>Máquinas e postos</span>
        <small>${fmt(data.units.length)} unidades industriais</small>
      </div>
      <nav class="mes-city-navigator" aria-label="Navegação por cidades">
        <div class="mes-city-navigator-head">
          <div><span class="mes-eyebrow">NAVEGUE PELAS CIDADES</span><h3>Escolha uma localidade</h3></div>
          <button type="button" id="mesCityAll" class="mes-city-all is-selected" data-city="" aria-pressed="true">Todas as cidades</button>
        </div>
        <div id="mesCityCards" class="mes-city-grid" role="group" aria-label="Cidades disponíveis"></div>
      </nav>
    </div>
    <div class="mes-map-layout">
      <article class="mes-map-card">
        <div class="mes-card-heading"><div><span class="mes-eyebrow">PRESENÇA INDUSTRIAL</span><h3>Uma visão. Todas as unidades.</h3></div><div class="mes-map-heading-actions"><span class="mes-chip">${cities.length} cidades · ${data.units.length} unidades</span><button type="button" id="mesBackCities" class="mes-map-back-cities" title="Voltar às localidades" aria-label="Voltar às localidades" aria-controls="mesCityCards"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="m3.5 6.2 5.6-2.4 5.7 2.4 5.7-2.4v13.9l-5.7 2.4-5.7-2.4-5.6 2.4V6.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M9.1 3.8v13.9m5.7-11.5v13.9" stroke="currentColor" stroke-width="1.65"/></svg><span>Voltar às localidades</span></button></div></div>
        <div class="mes-map-stage" id="mesMapStage"><div id="mesStreetMap" tabindex="0" role="region" aria-label="Mapa das unidades. Arraste para mover; roda do mouse ou teclas mais e menos para ampliar."></div></div>
        <p id="mesMapStatus" class="mes-caption" role="status" hidden></p>
      </article>
    </div>
    <section class="mes-detail" id="mesDetail" hidden aria-labelledby="mesDetailTitle">
      <div class="mes-card-heading"><div><nav id="mesBreadcrumb" aria-label="Caminho do detalhamento"></nav><h3 id="mesDetailTitle" tabindex="-1">Centros de trabalho</h3></div><button type="button" id="mesBack" class="mes-back-map"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="m3.5 6.2 5.6-2.4 5.7 2.4 5.7-2.4v13.9l-5.7 2.4-5.7-2.4-5.6 2.4V6.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M9.1 3.8v13.9m5.7-11.5v13.9" stroke="currentColor" stroke-width="1.65"/></svg><span>Voltar ao mapa</span></button></div>
      <div id="mesUnitCards" class="mes-unit-cards"></div>
      <div class="mes-filters">
        <label>Cidade<select id="mesCity">${option('','Todas as cidades')+cities.map(c=>option(c.id,cityName(c.id))).join('')}</select></label>
        <label>Unidade<select id="mesUnit"></select></label>
        <label>Setor<select id="mesSector"></select></label>
        <label>Tipo<select id="mesType"></select></label>
        <label>Apontamento<select id="mesPointing"></select></label>
        <label class="mes-search">Pesquisar<input id="mesQuery" type="search" placeholder="Código, descrição, grupo ou setor…"></label>
        <button type="button" id="mesClear">Limpar filtros</button>
      </div>
      <div class="mes-inventory-toolbar">
        <div id="mesSelectionStats" class="mes-selection-stats"></div>
        <div class="mes-export-actions"><button type="button" id="mesExportExcel" class="mes-export-excel" title="Exportar todo o inventário MES, independentemente dos filtros" aria-describedby="mesExportHelp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Baixar Excel completo</button></div>
      </div>
      <div id="mesExportStatus" class="mes-export-status" role="status" aria-live="polite"></div>
      <details class="mes-sectors-panel"><summary><span>Explorar os setores da seleção</span><span class="mes-sector-open-info" id="mesSectorOpenInfo" aria-live="polite"></span></summary><div id="mesSectorGroups"></div></details>
      <div class="mes-pagination"><span id="mesResultCountTop" role="status"></span><div><button type="button" id="mesPrevTop">← Anterior</button><span id="mesPageTop"></span><button type="button" id="mesNextTop">Próxima →</button></div></div>
      <div class="mes-table-wrap mes-records-wrap" tabindex="0" role="region" aria-label="Máquinas e postos encontrados"><table class="mes-table mes-records-table"><colgroup><col style="width:38%"><col style="width:16%"><col style="width:28%"><col style="width:8%"><col style="width:10%"></colgroup><thead><tr><th>Máquina / posto</th><th>Grupo de máquina</th><th>Unidade · setor</th><th>Tipo</th><th>Apontamento</th></tr></thead><tbody id="mesRows"></tbody></table></div>
      <div class="mes-pagination"><span id="mesResultCount" role="status"></span><div><button type="button" id="mesPrev">← Anterior</button><span id="mesPage"></span><button type="button" id="mesNext">Próxima →</button></div></div>
      
    </section>
    <dialog id="mesRecordDialog" class="mes-dialog" aria-labelledby="mesRecordTitle"><div class="mes-dialog-top"><span class="mes-eyebrow">DETALHE DO CENTRO DE TRABALHO</span><button type="button" id="mesCloseDialog" aria-label="Fechar detalhes">Fechar ×</button></div><div id="mesRecordBody"></div></dialog>
`;
  const $=id=>document.getElementById(id);
  function drawCityCards(){
    // A seleção apenas altera classes: não recria cartões, não move o foco nem rola a página.
    const all=$('mesCityAll');
    all.classList.toggle('is-selected',!state.city);
    all.setAttribute('aria-pressed',String(!state.city));
    const container=$('mesCityCards');
    if(container.children.length){
      container.querySelectorAll('[data-city]').forEach(button=>{
        const selected=state.city===button.dataset.city;
        button.classList.toggle('is-selected',selected);
        button.setAttribute('aria-pressed',String(selected));
      });
      return;
    }
    container.innerHTML=cities.map(c=>{
      const count=data.records.filter(r=>r.city===c.id).length;
      const unitCount=data.units.filter(u=>u.city===c.id).length;
      return `<button class="mes-city-card ${state.city===c.id?'is-selected':''}" type="button" data-city="${esc(c.id)}" aria-pressed="${state.city===c.id}">
        <span class="mes-city-card-head"><span class="mes-city-marker" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg></span><span class="mes-city-name">${esc(cityLabel(c.name))} <small>${esc(c.uf)}</small></span><span class="mes-city-direction" aria-hidden="true">↗</span></span>
        <span class="mes-city-card-foot"><span class="mes-city-number">${fmt(count)} <small>máquinas e postos</small></span><span class="mes-city-meta">${unitCount} ${unitCount===1?'unidade':'unidades'}</span></span>
      </button>`;
    }).join('');
  }
  let streetMap=null;
  function renderMarkers(instant=false){streetMap?.selectCity(state.city,{instant});}
  function initMap(){if(streetMap||!window.createMESMap)return;streetMap=window.createMESMap({container:$('mesStreetMap'),status:$('mesMapStatus'),geography:geo,counts:Object.fromEntries(cities.map(c=>[c.id,data.records.filter(r=>r.city===c.id).length])),cityStats:Object.fromEntries(cities.map(c=>[c.id,{total:data.records.filter(r=>r.city===c.id).length,units:data.units.filter(u=>u.city===c.id).map(u=>{const rs=data.records.filter(r=>r.unit===u.id);return {...u,total:rs.length,};})}])),onCity:selectCity,onUnit:(id,city)=>window.MES_PORTAL_NAVIGATE({city,unit:id,fromMap:true})});}
  function optionsSync(){
    const units=data.units.filter(u=>!state.city||u.city===state.city);
    if(state.unit&&!units.some(u=>u.id===state.unit))state.unit='';
    if(units.length===1)state.unit=units[0].id;
    $('mesSector').disabled=false;
    $('mesUnit').innerHTML=option('','Todas as unidades')+units.map(u=>option(u.id,unitLabel(u.name))).join('');
    const sectors=[...new Set(data.records.filter(r=>(!state.city||r.city===state.city)&&(!state.unit||r.unit===state.unit)).map(r=>r.sector))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    if(state.sector&&!sectors.includes(state.sector))state.sector='';
    $('mesSector').innerHTML=option('','TODOS OS SETORES')+sectors.map(s=>option(s,sectorLabel(s).toLocaleUpperCase('pt-BR'))).join('');
    const scope=data.records.filter(r=>(!state.city||r.city===state.city)&&(!state.unit||r.unit===state.unit)&&(!state.sector||r.sector===state.sector));
    for(const [key,id,all] of [['type','mesType','Todos os tipos'],['pointing','mesPointing','Todos os apontamentos']]){
      const values=[...new Set(scope.map(r=>r[key]||''))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
      if(state[key]&&!values.includes(state[key]==='__missing__'?'':state[key]))state[key]='';
      $(id).innerHTML=option('',all)+values.map(value=>option(value||'__missing__',key==='pointing'?pointingLabel(value)||'Não informado':typeLabel(value)||'Não informado')).join('');
    }
    for(const [key,id] of Object.entries({city:'mesCity',unit:'mesUnit',sector:'mesSector',type:'mesType',pointing:'mesPointing',query:'mesQuery'}))$(id).value=state[key];
    window.MES_FILTERS?.sync?.();
  }
  function filtered(){const terms=norm(state.query).split(/\s+/).filter(Boolean);return data.records.filter(r=>{
    if(state.city&&r.city!==state.city||state.unit&&r.unit!==state.unit||state.sector&&r.sector!==state.sector)return false;
    for(const key of ['type','pointing'])if(state[key]&&(r[key]||'')!==(state[key]==='__missing__'?'':state[key]))return false;
    const hay=searchIndex.get(r.id);return terms.every(t=>hay.includes(t));
  });}
  function selectCity(id){state.city=id;state.unit='';state.sector='';state.page=1;$('mesDetail').hidden=false;optionsSync();renderDetail();drawCityCards();renderMarkers();}
  // V98.36: cada setor possui seu proprio visor e pagina.
  // Um clique em outro setor nao desmonta nem recolhe os paineis anteriores.
  // Renderizamos apenas 8 / 6 / 4 cartoes por pagina e reutilizamos os ja abertos.
  let sectorScopeKey=null;
  let sectorRecords=new Map();
  let sectorNames=[];
  let sectorBuildVersion=0, sectorGroupsMounted=0, sectorMountRunning=false;
  const openedSectors=new Map(); // setor -> {viewer, page, open, renderedSize, openedAt}
  let sectorOpenSequence=0;
  const sectorPanel=app.querySelector('.mes-sectors-panel');
  const sectorHost=$('mesSectorGroups');
  const sectorOpenInfo=$('mesSectorOpenInfo');
  const pageSizeForViewer=()=>matchMedia('(max-width:650px)').matches?4:matchMedia('(max-width:1100px)').matches?6:8;
  const viewerEl=(viewer,cls)=>viewer.querySelector('.'+cls);
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sectorViewerMotion={duration:340,easing:'cubic-bezier(.22,.8,.22,1)'};
  function stopSectorAnimation(entry){
    if(!entry)return;
    if(entry.animationFrame){cancelAnimationFrame(entry.animationFrame);entry.animationFrame=0;}
    if(entry.animationCleanup){entry.animationCleanup();entry.animationCleanup=null;}
    if(entry.animation&&typeof entry.animation.cancel==='function')entry.animation.cancel();
    entry.animation=null;
  }
  function resetSectorViewerInlineStyles(viewer){
    viewer.style.removeProperty('opacity');
    viewer.style.removeProperty('transform');
    viewer.style.removeProperty('transition');
    viewer.style.removeProperty('will-change');
    viewer.style.removeProperty('pointer-events');
  }
  function bindSectorViewerTransition(entry,onFinish){
    const viewer=entry?.viewer;
    if(!viewer)return ()=>{};
    let done=false;
    const finalize=(cancelled=false)=>{
      if(done)return;
      done=true;
      viewer.removeEventListener('transitionend',handleEnd);
      if(entry.animationFallback){clearTimeout(entry.animationFallback);entry.animationFallback=0;}
      entry.animationCleanup=null;
      if(onFinish)onFinish(cancelled);
    };
    const handleEnd=(event)=>{
      if(event.target!==viewer)return;
      if(event.propertyName!=='opacity'&&event.propertyName!=='transform')return;
      finalize(false);
    };
    viewer.addEventListener('transitionend',handleEnd);
    entry.animationFallback=setTimeout(()=>finalize(false),sectorViewerMotion.duration+120);
    entry.animationCleanup=()=>finalize(true);
    entry.animation={cancel:()=>finalize(true)};
    return finalize;
  }
  function primeSectorViewerMotion(viewer){
    viewer.hidden=false;
    viewer.style.setProperty('transition',`opacity ${sectorViewerMotion.duration}ms ${sectorViewerMotion.easing}, transform ${sectorViewerMotion.duration}ms ${sectorViewerMotion.easing}`,'important');
    viewer.style.setProperty('will-change','opacity, transform','important');
  }
  function animateSectorViewerOpen(entry){
    const viewer=entry?.viewer;
    if(!viewer)return;
    stopSectorAnimation(entry);
    viewer.hidden=false;
    resetSectorViewerInlineStyles(viewer);
    if(reducedMotion)return;
    primeSectorViewerMotion(viewer);
    viewer.style.setProperty('opacity','0','important');
    viewer.style.setProperty('transform','translate3d(18px,-10px,0) scale(.985)','important');
    viewer.style.setProperty('pointer-events','none','important');
    void viewer.offsetHeight;
    bindSectorViewerTransition(entry,()=>{
      resetSectorViewerInlineStyles(viewer);
      entry.animation=null;
    });
    entry.animationFrame=requestAnimationFrame(()=>{
      entry.animationFrame=0;
      viewer.style.setProperty('opacity','1','important');
      viewer.style.setProperty('transform','translate3d(0,0,0) scale(1)','important');
      viewer.style.setProperty('pointer-events','auto','important');
    });
  }
  function animateSectorViewerClose(entry,{instant=false}={}){
    const viewer=entry?.viewer;
    if(!viewer)return Promise.resolve();
    stopSectorAnimation(entry);
    resetSectorViewerInlineStyles(viewer);
    if(instant||reducedMotion){
      viewer.hidden=true;
      return Promise.resolve();
    }
    primeSectorViewerMotion(viewer);
    viewer.style.setProperty('opacity','1','important');
    viewer.style.setProperty('transform','translate3d(0,0,0) scale(1)','important');
    viewer.style.setProperty('pointer-events','none','important');
    void viewer.offsetHeight;
    return new Promise(resolve=>{
      bindSectorViewerTransition(entry,()=>{
        viewer.hidden=true;
        resetSectorViewerInlineStyles(viewer);
        entry.animation=null;
        resolve();
      });
      entry.animationFrame=requestAnimationFrame(()=>{
        entry.animationFrame=0;
        viewer.style.setProperty('opacity','0','important');
        viewer.style.setProperty('transform','translate3d(18px,-10px,0) scale(.985)','important');
      });
    });
  }
  const updateSectorOpenInfo=()=>{
    const count=[...openedSectors.values()].filter(entry=>entry.open).length;
    sectorOpenInfo.textContent=count?`${count} ${count===1?'setor em exibição':'setores em exibição'}`:'';
  };
  function createSectorViewer(sector,trigger){
    const id=trigger.getAttribute('aria-controls');
    const viewer=document.createElement('aside');
    viewer.id=id;
    viewer.className='mes-sector-viewer mes-sector-inline-viewer';
    viewer.setAttribute('role','region');
    viewer.setAttribute('aria-labelledby',id+'-title');
    viewer.innerHTML=`
      <header class="mes-sector-viewer-head">
        <div><span>MÁQUINAS E POSTOS DO SETOR</span><h3 id="${id}-title" class="mes-sector-viewer-title"></h3><p class="mes-sector-viewer-meta"></p></div>
      </header>
      <div class="mes-sector-viewer-grid" aria-live="polite"></div>
      <footer class="mes-sector-viewer-footer">
        <span class="mes-sector-viewer-range"></span>
        <div class="mes-sector-viewer-pager">
          <button type="button" data-sector-page="-1">← Anterior</button>
          <span class="mes-sector-viewer-page"></span>
          <button type="button" data-sector-page="1">Próxima →</button>
        </div>
      </footer>`;
    trigger.closest('.mes-sector-group').append(viewer);
    return {viewer,page:1,open:true};
  }
  function renderSectorViewer(sector){
    const entry=openedSectors.get(sector);
    if(!entry)return;
    const rows=sectorRecords.get(sector)||[];
    const size=pageSizeForViewer();
    const pages=Math.max(1,Math.ceil(rows.length/size));
    entry.page=Math.max(1,Math.min(entry.page,pages));
    entry.renderedSize=size;
    const start=(entry.page-1)*size;
    const viewer=entry.viewer;
    viewerEl(viewer,'mes-sector-viewer-title').textContent=sectorLabel(sector).toLocaleUpperCase('pt-BR');
    viewerEl(viewer,'mes-sector-viewer-meta').textContent=`${fmt(rows.length)} ${rows.length===1?'máquina ou posto':'máquinas e postos'}`;
    viewerEl(viewer,'mes-sector-viewer-grid').innerHTML=rows.slice(start,start+size).map(r=>
      `<button type="button" class="mes-sector-viewer-machine" data-record="${esc(r.id)}" aria-label="Detalhes da máquina ${esc(r.ct||'sem código')}">
        <strong>${esc(r.ct||'Sem código informado')}</strong>
        <span>${esc(descriptionLabel(r.description)||'Descrição não informada')}</span>
        <small>${esc(typeLabel(r.type)||'Tipo não informado')} · ${esc(pointingLabel(r.pointing)||'Apontamento não informado')}</small>
      </button>`).join('');
    viewerEl(viewer,'mes-sector-viewer-range').textContent=`Exibindo ${start+1}–${Math.min(rows.length,start+size)} de ${fmt(rows.length)}`;
    viewerEl(viewer,'mes-sector-viewer-page').textContent=`${entry.page} / ${pages}`;
    viewer.querySelector('[data-sector-page="-1"]').disabled=entry.page<=1;
    viewer.querySelector('[data-sector-page="1"]').disabled=entry.page>=pages;
  }
  function closeSectorViewer(sector,restoreFocus=false,{instant=false}={}){
    const entry=openedSectors.get(sector);
    if(!entry||!entry.open)return;
    entry.open=false;
    const group=entry.viewer.closest('.mes-sector-group');
    group?.classList.remove('is-active');
    const trigger=group?.querySelector('.mes-sector-trigger');
    if(trigger)trigger.setAttribute('aria-expanded','false');
    updateSectorOpenInfo();
    if(restoreFocus&&trigger?.isConnected)trigger.focus({preventScroll:true});
    animateSectorViewerClose(entry,{instant});
  }
  function closeAllSectorViewers({instant=false}={}){
    for(const sector of openedSectors.keys())closeSectorViewer(sector,false,{instant});
  }
  function toggleSectorViewer(sector,trigger){
    let entry=openedSectors.get(sector);
    if(entry?.open){closeSectorViewer(sector);return false;}
    for(const [openedSector, openedEntry] of openedSectors.entries()){
      if(openedSector===sector||!openedEntry?.open)continue;
      closeSectorViewer(openedSector,false,{instant:true});
    }
    if(!entry){
      entry=createSectorViewer(sector,trigger);
      openedSectors.set(sector,entry);
      renderSectorViewer(sector);
    }else{
      entry.open=true;
      if(entry.renderedSize!==pageSizeForViewer())renderSectorViewer(sector);
    }
    entry.openedAt=++sectorOpenSequence;
    trigger.setAttribute('aria-expanded','true');
    trigger.closest('.mes-sector-group')?.classList.add('is-active');
    updateSectorOpenInfo();
    animateSectorViewerOpen(entry);
    return true;
  }
  function mountSectorGroups(){
    if(!sectorPanel.open||sectorMountRunning)return;
    const generation=sectorBuildVersion;
    if(!sectorNames.length){
      if(!sectorHost.childElementCount)sectorHost.innerHTML=`<p>${state.unit?'Nenhum setor corresponde aos filtros.':'Selecione uma unidade para explorar seus setores.'}</p>`;
      return;
    }
    if(sectorGroupsMounted>=sectorNames.length)return;
    sectorMountRunning=true;
    function nextFrame(){
      if(generation!==sectorBuildVersion||!sectorPanel.open){sectorMountRunning=false;return;}
      const slice=sectorNames.slice(sectorGroupsMounted,sectorGroupsMounted+12);
      const start=sectorGroupsMounted;
      const template=document.createElement('template');
      template.innerHTML=slice.map((sector,i)=>{
        const count=sectorRecords.get(sector).length;
        const title=sectorLabel(sector).toLocaleUpperCase('pt-BR');
        return `<div class="mes-sector-group" data-sector="${esc(sector)}">
          <button type="button" class="mes-sector-trigger" data-sector-toggle="${esc(sector)}" aria-controls="mesSectorViewer-${start+i}" aria-expanded="false" aria-label="Visualizar máquinas do setor ${esc(title)}">
            <strong class="mes-sector-name">${esc(title)}</strong>
            <span class="mes-sector-meta"><span class="mes-sector-count">${count} ${count===1?'máquina':'máquinas'}</span>
            <svg class="mes-sector-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 8 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </button>
        </div>`;
      }).join('');
      sectorHost.appendChild(template.content);
      sectorGroupsMounted+=slice.length;
      if(sectorGroupsMounted<sectorNames.length)requestAnimationFrame(nextFrame);
      else sectorMountRunning=false;
    }
    requestAnimationFrame(nextFrame);
  }
  sectorPanel.addEventListener('toggle',()=>{
    if(sectorPanel.open)mountSectorGroups();
    else closeAllSectorViewers({instant:true});
  });
  sectorHost.addEventListener('click',e=>{
    const trigger=e.target.closest('button[data-sector-toggle]');
    if(trigger){
      const opened=toggleSectorViewer(trigger.dataset.sectorToggle,trigger);
      if(opened&&e.detail===0)trigger.focus({preventScroll:true});
      return;
    }
    const pager=e.target.closest('button[data-sector-page]');
    if(pager){
      const group=pager.closest('.mes-sector-group');
      const sector=group?.dataset.sector;
      const entry=sector&&openedSectors.get(sector);
      if(entry?.open){entry.page+=Number(pager.dataset.sectorPage);renderSectorViewer(sector);}
      return;
    }
    const record=e.target.closest('.mes-sector-viewer [data-record]');
    if(record){
      e.stopPropagation();
      openRecord(record.dataset.record,record);
    }
  });
  // Clique fora do bloco ativo recolhe o visor; clicar em outro setor o fecha e abre o novo.
  // Filtros que mudam o conjunto encerram os visores invalidos (ver updateSectorGroups).
  document.addEventListener('click',e=>{
    const nav=e.target.closest('.nav-link[href^="#"]');
    if(nav&&nav.getAttribute('href')!=='#mes'){
      closeAllSectorViewers({instant:true});
      return;
    }
    if(![...openedSectors.values()].some(entry=>entry.open))return;
    if(e.target.closest('#mesSectorGroups .mes-sector-group.is-active'))return;
    closeAllSectorViewers();
  },true);
  window.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||$('mesRecordDialog').open)return;
    const opened=[...openedSectors.entries()].filter(([,entry])=>entry.open);
    if(!opened.length)return;
    e.preventDefault();
    const mostRecent=opened.reduce((a,b)=>a[1].openedAt>b[1].openedAt?a:b);
    closeSectorViewer(mostRecent[0],true);
  });
  let lastViewerPageSize=pageSizeForViewer();
  window.addEventListener('resize',()=>{
    const next=pageSizeForViewer();
    if(next!==lastViewerPageSize){
      lastViewerPageSize=next;
      for(const [sector,entry] of openedSectors)if(entry.open)renderSectorViewer(sector);
    }
  },{passive:true});
  let unitCardsCity=null;
  function updateUnitCards(){
    if(unitCardsCity!==state.city){
      unitCardsCity=state.city;
      $('mesUnitCards').innerHTML=data.units.filter(u=>!state.city||u.city===state.city).map(u=>{
        const rs=data.records.filter(r=>r.unit===u.id);
        const sectors=new Set(rs.map(r=>r.sector)).size;
        return `<button type="button" data-unit="${esc(u.id)}" aria-pressed="false"><span class="mes-unit-card-head"><span class="mes-unit-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 20V8l5 3V6l5 4V4l6 4v12H4Z"/><path d="M8 15h1m4 0h1m4 0h1"/></svg></span><strong>${esc(unitLabel(u.name))}</strong><span class="mes-unit-card-arrow" aria-hidden="true">↗</span></span><span class="mes-unit-card-foot"><span>${fmt(rs.length)} máquinas e postos</span><small>${sectors} ${sectors===1?'setor':'setores'}</small></span></button>`;
      }).join('');
    }
    $('mesUnitCards').querySelectorAll('[data-unit]').forEach(button=>{
      const selected=state.unit===button.dataset.unit;
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
  }
  function updateSectorGroups(rows){
    const key=[state.city,state.unit,state.sector,state.type,state.pointing,state.query].join('\u001f');
    if(sectorScopeKey===key)return;
    closeAllSectorViewers({instant:true});
    openedSectors.clear();
    sectorScopeKey=key;
    sectorRecords=new Map();
    if(state.unit){
      for(const r of rows){
        if(!sectorRecords.has(r.sector))sectorRecords.set(r.sector,[]);
        sectorRecords.get(r.sector).push(r);
      }
    }
    sectorNames=[...sectorRecords.keys()].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    sectorBuildVersion++;
    sectorGroupsMounted=0;
    sectorMountRunning=false;
    sectorHost.replaceChildren();
    if(sectorPanel.open)mountSectorGroups();
  }
  function renderDetail(){
    const rows=filtered();const pages=Math.max(1,Math.ceil(rows.length/30));state.page=Math.min(state.page,pages);
    $('mesBreadcrumb').textContent=['Brasil',state.city?cityName(state.city):'Todas as cidades',state.unit?unitLabel(unitById.get(state.unit).name):null,state.sector?sectorLabel(state.sector):null].filter(Boolean).join(' → ');
    $('mesDetailTitle').textContent=state.unit?unitLabel(unitById.get(state.unit).name):state.city?cityName(state.city):'Todos os centros de trabalho';
    updateUnitCards();
    const unitCount=new Set(rows.map(r=>r.unit)).size, sectorCount=new Set(rows.map(r=>r.sector)).size;
    $('mesSelectionStats').innerHTML=`<strong>${fmt(rows.length)} registros encontrados</strong><span>${fmt(unitCount)} ${unitCount===1?'unidade':'unidades'}</span><span>${fmt(sectorCount)} ${sectorCount===1?'setor':'setores'}</span><span id="mesExportHelp" class="mes-inventory-total">${fmt(data.records.length)} máquinas e postos</span>`;
    updateSectorGroups(rows);
    $('mesRows').innerHTML=rows.slice((state.page-1)*30,state.page*30).map(r=>`<tr><td data-label="Máquina / posto"><div class="mes-machine-inline"><button type="button" data-record="${esc(r.id)}" class="mes-record-link">${esc(r.ct||'Sem código informado')} <span>↗</span></button><span class="mes-desc">${esc(descriptionLabel(r.description))}</span></div></td><td data-label="Grupo de máquina">${esc(r.gm||'Não informado')}</td><td data-label="Unidade · setor"><div class="mes-unit-sector-inline"><span class="mes-record-unit">${esc(unitLabel(unitById.get(r.unit)?.name||'Unidade não informada'))}</span><small class="mes-record-sector">${esc(sectorLabel(r.sector))}</small></div></td><td data-label="Tipo">${esc(typeLabel(r.type)||'Não informado')}</td><td data-label="Apontamento">${esc(pointingLabel(r.pointing)||'Não informado')}</td></tr>`).join('')||'<tr><td colspan="5" class="mes-empty">Nenhum centro de trabalho corresponde aos filtros. Tente outro termo ou limpe os filtros.</td></tr>';
    $('mesResultCount').textContent=rows.length?`Exibindo ${(state.page-1)*30+1}–${Math.min(rows.length,state.page*30)} de ${fmt(rows.length)}`:'Nenhum resultado';
    $('mesPage').textContent=`${state.page} / ${pages}`;$('mesPrev').disabled=state.page<=1;$('mesNext').disabled=state.page>=pages;
    $('mesResultCountTop').textContent=$('mesResultCount').textContent;
    $('mesPageTop').textContent=$('mesPage').textContent;$('mesPrevTop').disabled=$('mesPrev').disabled;$('mesNextTop').disabled=$('mesNext').disabled;
  }
  function openRecord(id,trigger){
    const r=data.records.find(x=>x.id===id);if(!r)return;lastTrigger=trigger;
    const fields=[['Grupo de máquina',r.gm],['Centro de trabalho',r.ct],['Descrição',descriptionLabel(r.description)],['Tipo CT',typeLabel(r.type)],['Tipo de apontamento',pointingLabel(r.pointing)],['Setor',sectorLabel(r.sector)]];
    if(r.sectorGroup)fields.push(['Grupo de setor',sectorLabel(r.sectorGroup)]);
    if(r.shed)fields.push(['Galpão / fábrica',r.shed]);
    // As observações e datas da etapa de implantação permanecem na fonte histórica.
    $('mesRecordBody').innerHTML=`<h3 id="mesRecordTitle">${esc(r.ct||'Sem código informado')} · ${esc(descriptionLabel(r.description))}</h3><p class="mes-caption">${esc(cityName(r.city))} → ${esc(unitLabel(unitById.get(r.unit)?.name||'Unidade não informada'))} → ${esc(sectorLabel(r.sector))}</p><dl class="mes-fields">${fields.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value||'Não informado')}</dd></div>`).join('')}</dl>`;
    $('mesRecordDialog').showModal();
  }
  app.addEventListener('click',e=>{
    const city=e.target.closest('[data-city]');
    if(city){
      selectCity(city.dataset.city);
      // Navegue pelas cidades: levar ao mapa após atualizar o filtro e o marcador.
      // Seleções dentro do mapa e filtros não disparam este deslocamento.
      if(city.closest('.mes-city-navigator')){
        requestAnimationFrame(()=>{
          const mapCard=$('mesMapStage')?.closest('.mes-map-card');
          if(mapCard)scrollTo(mapCard);
        });
      }
      return;
    }
    const unit=e.target.closest('[data-unit]');if(unit){state.unit=state.unit===unit.dataset.unit?'':unit.dataset.unit;state.sector='';state.page=1;optionsSync();renderDetail();return;}
    const record=e.target.closest('[data-record]');if(record)openRecord(record.dataset.record,record);
  });
  for(const [key,id] of Object.entries({city:'mesCity',unit:'mesUnit',sector:'mesSector',type:'mesType',pointing:'mesPointing',query:'mesQuery'})){
    $(id).addEventListener(key==='query'?'input':'change',()=>{state[key]=$(id).value;state.page=1;if(key==='city'){state.unit='';state.sector='';}if(key==='unit')state.sector='';if(key!=='query')optionsSync();renderDetail();if(key==='city'){drawCityCards();renderMarkers();}});
  }
  $('mesExportExcel').addEventListener('click',()=>{
    const button=$('mesExportExcel'),status=$('mesExportStatus');
    button.disabled=true;button.setAttribute('aria-busy','true');
    status.textContent='Preparando o arquivo Excel completo…';
    // Permite pintar o feedback antes da montagem do arquivo OOXML.
    requestAnimationFrame(()=>setTimeout(()=>{
      try{
        if(!window.MES_EXPORT_XLSX)throw Error('O módulo de exportação não foi carregado.');
        window.MES_EXPORT_XLSX.exportAll();
        status.textContent=`Exportação solicitada: ${fmt(data.records.length)} registros, incluindo todas as unidades e setores.`;
      }catch(error){console.error('Falha na exportação MES:',error);status.textContent='Não foi possível gerar o Excel. Recarregue o Portal e tente novamente.';}
      finally{button.disabled=false;button.removeAttribute('aria-busy');}
    },0));
  });
  $('mesClear').addEventListener('click',()=>{Object.assign(state,{city:'',unit:'',sector:'',type:'',pointing:'',query:'',page:1});optionsSync();renderDetail();drawCityCards();renderMarkers();});
  $('mesBack').addEventListener('click',()=>{scrollTo($('mesMapStage').closest('article'),{progressive:true});});
  $('mesBackCities').addEventListener('click',()=>{scrollTo(app.querySelector('.mes-city-navigator'),{progressive:true});});
  for(const [id,delta] of [['mesPrev',-1],['mesPrevTop',-1],['mesNext',1],['mesNextTop',1]])$(id).addEventListener('click',()=>{state.page+=delta;renderDetail();$('mesRows').closest('.mes-table-wrap').scrollTop=0;});
  $('mesCloseDialog').addEventListener('click',()=>$('mesRecordDialog').close());
  $('mesRecordDialog').addEventListener('close',()=>lastTrigger?.focus({preventScroll:true}));
  [$('mesRecordDialog')].forEach(d=>d.addEventListener('click',e=>{if(e.target===d&&e.clientX&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close();}));
  // Navegação precisa utilizada pelo Assistente IA local.
  window.MES_PORTAL_NAVIGATE = target => {
    const city = target?.city || '';
    const unit = target?.unit || '';
    const sector = target?.sector || '';
    const record = target?.record || '';
    const scrollRoot=document.documentElement;
    const previousAnchor=scrollRoot.style.overflowAnchor;
    // Exibir o detalhamento acima da posição atual pode acionar a ancoragem
    // automática do navegador. Suspendê-la evita a passagem visual pelo mapa.
    scrollRoot.style.overflowAnchor='none';
    Object.assign(state,{city,unit,sector,type:'',pointing:'',query:'',page:1});
    $('mesDetail').hidden=false;
    optionsSync();
    renderDetail();
    drawCityCards();
    const fromMap=Boolean(target?.fromMap);
    // Animar apenas a pagina. O mapa pesado (WebGL/Leaflet) e atualizado
    // somente depois do deslocamento para nao competir pelo mesmo quadro.
    if(!fromMap)renderMarkers();
    requestAnimationFrame(()=>{
      scrollTo($('mesDetail'),{progressive:fromMap}).then(()=>{
        scrollRoot.style.overflowAnchor=previousAnchor;
        if(fromMap)renderMarkers(true);
        if(record){
          const trigger=app.querySelector(`[data-record="${CSS.escape(record)}"]`);
          openRecord(record,trigger||$('mesDetailTitle'));
        }else $('mesDetailTitle').focus({preventScroll:true});
      });
    });
  };
  drawCityCards();optionsSync();renderDetail();
  // Inicialização imediata, independente da posição da rolagem.
  initMap();
})();
