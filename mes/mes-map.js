/* MES V98.28 - persistent, accessible cartographic links with a stable information control. */
(() => {
  'use strict';
  window.createMESMap = function({container, status, geography, counts, cityStats={}, onCity, onUnit}) {
    let map=null, fallback=null, selected='', disposed=false, resizeFrame=0;
    const unitLabel=value=>window.MES_LABELS?.unit(value)??value;
    // Fontes cartograficas efetivas; o inventario operacional nao e provedor do mapa.
    // A area de clique e a caixa de links constituem um unico controle de ponteiro.
    function createSourceCredits(fallbackMode=false){
      const root=document.createElement('div');
      root.className='mes-map-credits'+(fallbackMode?'':' maplibregl-ctrl');
      root.setAttribute('data-map-sources',fallbackMode?'simplificado':'vetorial');
      const trigger=document.createElement('button');
      trigger.className='mes-map-credits-trigger';trigger.type='button';
      trigger.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg><span>Fontes do mapa</span>';
      trigger.setAttribute('aria-label','Abrir fontes cartograficas do mapa');
      trigger.setAttribute('aria-expanded','false');
      const links=document.createElement('nav');
      links.className='mes-map-credits-links';links.hidden=true;
      links.setAttribute('aria-label','Links das fontes cartograficas');
      const sources=fallbackMode?[
        ['IBGE','https://www.ibge.gov.br/','Geometria dos estados e codigos municipais']
      ]:[
        ['OpenFreeMap','https://openfreemap.org/','Provedor do mapa vetorial'],
        ['OpenStreetMap','https://www.openstreetmap.org/copyright','Dados geograficos do mapa'],
        ['OpenMapTiles','https://openmaptiles.org/','Esquema cartografico vetorial'],
        ['IBGE','https://www.ibge.gov.br/','Malhas e codigos das unidades federativas']
      ];
      for(const [label,url,help] of sources){
        const link=document.createElement('a');link.href=url;link.target='_blank';
        link.rel='noopener noreferrer';link.title=help;
        link.innerHTML='<span class="mes-map-source-name"></span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 5h5v5M19 5l-8 8M19 13v6H5V5h6"/></svg>';
        link.querySelector('span').textContent=label;
        links.append(link);
      }
      const setOpen=open=>{
        root.classList.toggle('is-open',open);links.hidden=!open;
        trigger.setAttribute('aria-expanded',String(open));
      };
      // O primeiro clique abre; cliques internos nao alternam o estado nem propagam ao mapa.
      trigger.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setOpen(true);});
      for(const type of ['click','pointerdown','mousedown','dblclick','touchstart']){
        root.addEventListener(type,event=>event.stopPropagation());
      }
      root.addEventListener('pointerleave',event=>{
        if(event.pointerType!=='touch')setOpen(false);
      });
      root.addEventListener('keydown',event=>{
        if(event.key==='Escape'){event.preventDefault();setOpen(false);trigger.focus({preventScroll:true});}
      });
      root.append(trigger,links);
      return root;
    }
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const cities=geography.cities.filter(c=>Number.isFinite(c.lon)&&Number.isFinite(c.lat));
    const regional=cities.length?[[Math.min(...cities.map(c=>c.lon))-.12,Math.min(...cities.map(c=>c.lat))-.12],[Math.max(...cities.map(c=>c.lon))+.12,Math.max(...cities.map(c=>c.lat))+.12]]:[[-52,-22],[-48,-19]];
    const occupied=new Set(cities.map(c=>c.uf));
    const codes={'11':'RO','12':'AC','13':'AM','14':'RR','15':'PA','16':'AP','17':'TO','21':'MA','22':'PI','23':'CE','24':'RN','25':'PB','26':'PE','27':'AL','28':'SE','29':'BA','31':'MG','32':'ES','33':'RJ','35':'SP','41':'PR','42':'SC','43':'RS','50':'MS','51':'MT','52':'GO','53':'DF'};
    const states={type:'FeatureCollection',features:geography.geo.features.map(f=>({...f,properties:{...f.properties,uf:codes[String(f.properties.codarea)],active:occupied.has(codes[String(f.properties.codarea)])}}))};
    const message=text=>{if(status.textContent!==text)status.textContent=text;status.hidden=!text;};
    // Painel anexado ao body: não sofre recorte do canvas ou do cartão do mapa.
    const panel=document.createElement('div');panel.className='mes-place-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Unidades e máquinas');document.body.append(panel);
    let closeTimer=0,anchor=null;
    function hidePanel(){clearTimeout(closeTimer);if(panel.hidden&&!anchor)return;panel.hidden=true;anchor?.setAttribute('aria-expanded','false');anchor=null;}
    function delayedClose(){clearTimeout(closeTimer);closeTimer=setTimeout(hidePanel,180);}
    panel.addEventListener('pointerenter',()=>clearTimeout(closeTimer));panel.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')hidePanel();});panel.addEventListener('focusin',()=>clearTimeout(closeTimer));
    panel.addEventListener('focusout',e=>{if(!panel.contains(e.relatedTarget)&&e.relatedTarget!==anchor)hidePanel();});
    const closeOnScroll=e=>{if(!(e.target instanceof Node)||!panel.contains(e.target))hidePanel();};window.addEventListener('scroll',closeOnScroll,true);window.addEventListener('resize',hidePanel);
    const outside=e=>{if(!panel.contains(e.target)&&!anchor?.contains(e.target))hidePanel();};document.addEventListener('pointerdown',outside);
    const escape=e=>{if(e.key==='Escape'&&!panel.hidden){const back=anchor;hidePanel();back?.focus();}};document.addEventListener('keydown',escape);
    function showPanel(element,group){
      clearTimeout(closeTimer);if(anchor&&anchor!==element)anchor.setAttribute('aria-expanded','false');anchor=element;anchor.setAttribute('aria-expanded','true');panel.replaceChildren();
      const top=document.createElement('header'),title=document.createElement('strong'),close=document.createElement('button');title.textContent=group.length===1?group[0].name:group.length+' cidades próximas';close.type='button';close.textContent='×';close.setAttribute('aria-label','Fechar unidades');close.onclick=hidePanel;top.append(title,close);panel.append(top);
      const body=document.createElement('div');body.className='mes-place-body';
      group.forEach(c=>{const stats=cityStats[c.id]||{units:[]},section=document.createElement('section');
        if(group.length>1){const heading=document.createElement('h4');heading.textContent=c.name+' / '+c.uf;section.append(heading);}
        const total=stats.units.reduce((n,u)=>n+u.total,0),caption=document.createElement('p');caption.className='mes-place-total';caption.textContent=total+' máquinas e postos · '+stats.units.length+' unidades';caption.title='Todos os registros cadastrados nas unidades desta cidade.';section.append(caption);
        stats.units.forEach(u=>{const button=document.createElement('button');button.type='button';button.className='mes-place-unit';const name=document.createElement('strong'),metrics=document.createElement('span');name.textContent=unitLabel(u.name);metrics.textContent=u.total+' máquinas e postos';button.append(name,metrics);button.onclick=()=>{hidePanel();onUnit?.(u.id,c.id);};section.append(button);});
        const all=document.createElement('button');all.className='mes-place-all';all.type='button';all.textContent='Explorar '+c.name+' →';all.onclick=()=>{hidePanel();onCity(c.id);};section.append(all);body.append(section);
      });panel.append(body);panel.hidden=false;
      const bounds=element.getBoundingClientRect(),width=Math.min(350,window.innerWidth-24);panel.style.width=width+'px';panel.style.maxHeight=Math.max(80,window.innerHeight-24)+'px';
      const height=Math.min(panel.getBoundingClientRect().height,window.innerHeight-24);let left=bounds.right+12;if(left+width>window.innerWidth-12)left=bounds.left-width-12;
      panel.style.left=Math.max(12,Math.min(left,window.innerWidth-width-12))+'px';panel.style.top=Math.max(12,Math.min(bounds.top-20,window.innerHeight-height-12))+'px';
    }
    function bindPanel(element,group){
      element.setAttribute('aria-haspopup','dialog');element.setAttribute('aria-expanded','false');
      element.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')showPanel(element,group);});element.addEventListener('pointerleave',delayedClose);
      element.addEventListener('click',e=>{e.stopPropagation();showPanel(element,group);});
      element.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPanel(element,group);panel.querySelector('button')?.focus();}});
    }
    function plainMap(reason){
      if(disposed||fallback)return;if(map){map.remove();map=null;}container.replaceChildren();
      if(!window.L){message('Mapa indisponível. As cidades continuam disponíveis ao lado.');return;}
      fallback=L.map(container,{attributionControl:false,zoomControl:false,scrollWheelZoom:true,wheelDebounceTime:60,wheelPxPerZoomLevel:90,minZoom:2,maxZoom:18,zoomAnimation:!reduced});
      L.geoJSON(states,{style:f=>({fillColor:f.properties.active?'#bc1632':'#e7edf1',fillOpacity:f.properties.active?.45:.9,color:f.properties.active?'#9c1530':'#aab9c5',weight:f.properties.active?1.8:.6}),interactive:false}).addTo(fallback);
      fallback.fitBounds(regional.map(([lon,lat])=>[lat,lon]),{padding:[48,48],maxZoom:9});
      cities.forEach(c=>{const marker=L.marker([c.lat,c.lon],{title:c.name,keyboard:true}).addTo(fallback);bindPanel(marker.getElement(),[c]);});
      fallback.on('movestart',hidePanel);
      // Credits are the same compact, link-only widget in offline fallback.
      const localAttribution=L.control({position:'bottomright'});
      localAttribution.onAdd=()=>{
        const node=createSourceCredits(true);
        L.DomEvent.disableClickPropagation(node);L.DomEvent.disableScrollPropagation(node);
        return node;
      };
      localAttribution.addTo(fallback);message(reason);
    }
    function addOperationalLayers(){
      if(!map||map.getSource('mes-states'))return;
      const before=map.getStyle().layers?.find(l=>l.type==='symbol')?.id;
      map.addSource('mes-states',{type:'geojson',data:{...states,features:states.features.filter(f=>f.properties.active)}});
      map.addLayer({id:'mes-state-fill',type:'fill',source:'mes-states',paint:{'fill-color':['case',['get','active'],'#bd1632','#dce4e9'],'fill-opacity':['interpolate',['linear'],['zoom'],3,['case',['get','active'],.34,.08],8,['case',['get','active'],.10,0],12,0]}},before);
      map.addLayer({id:'mes-state-lines',type:'line',source:'mes-states',paint:{'line-color':['case',['get','active'],'#a40d28','#8b9caa'],'line-width':['case',['get','active'],1.7,.65],'line-opacity':['interpolate',['linear'],['zoom'],4,.8,10,.15]}},before);

    }
    async function start(){
      try{
        if(!window.maplibregl){await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='mes/vendor/maplibre/maplibre-gl.js';s.onload=resolve;s.onerror=reject;document.head.append(s);});}
        if(disposed)return;
        maplibregl.setWorkerCount(navigator.hardwareConcurrency<=4?1:2);
        map=new maplibregl.Map({container,style:{version:8,sources:{},layers:[{id:'background',type:'background',paint:{'background-color':'#eaf0f3'}}]},bounds:regional,fitBoundsOptions:{padding:48,maxZoom:9},minZoom:2,maxZoom:18,renderWorldCopies:false,attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,cooperativeGestures:false,scrollZoom:true,pixelRatio:Math.min(window.devicePixelRatio||1,1.25),fadeDuration:0,refreshExpiredTiles:true,maxTileCacheSize:64});
        map.touchZoomRotate.disableRotation();
        // MapLibre requires the maplibregl-ctrl class for real pointer interaction.
        // Visible source links retain cartographic credits in the map UI.
        map.addControl({
          onAdd(){this.node=createSourceCredits(false);return this.node;},
          onRemove(){this.node?.remove();}
        },'bottom-right');
        map.on('style.load',()=>addOperationalLayers());
        const markers=new Map();
        function refreshMarkers(){
          hidePanel();
          const groups=[];
          cities.forEach(city=>{const p=map.project([city.lon,city.lat]);const group=groups.find(g=>g.some(c=>{const q=map.project([c.lon,c.lat]);return Math.hypot(p.x-q.x,p.y-q.y)<38;}));if(group)group.push(city);else groups.push([city]);});
          const keys=new Set(groups.map(g=>g.map(c=>c.id).join("|")));
          for(const [key,marker] of markers){if(!keys.has(key)){marker.remove();markers.delete(key);}}
          groups.forEach(group=>{const key=group.map(c=>c.id).join("|");if(markers.has(key))return;
            const center=group.length===1?[group[0].lon,group[0].lat]:[group.reduce((a,c)=>a+c.lon,0)/group.length,group.reduce((a,c)=>a+c.lat,0)/group.length];
            const marker=new maplibregl.Marker({color:'#b51f3d',scale:1.05,anchor:'bottom'}).setLngLat(center).addTo(map);markers.set(key,marker);
            const element=marker.getElement();element.classList.add('mes-native-marker');element.tabIndex=0;element.setAttribute('role','button');element.setAttribute('aria-label',group.length===1?'Ver unidades de '+group[0].name:group.length+' cidades próximas — ver unidades');
            if(group.length>1){const badge=document.createElement('span');badge.className='mes-marker-count';badge.textContent=group.length;element.append(badge);}
            bindPanel(element,group);
          });
        }
        map.on('zoomend',refreshMarkers);map.on('movestart',hidePanel);refreshMarkers();
        map.on('error',()=>message('Detalhes cartográficos parcialmente indisponíveis. Verifique a conexão.'));
        map.getCanvas().addEventListener('webglcontextlost',()=>plainMap('Aceleração gráfica indisponível. Exibindo mapa simplificado.'),{once:true});
        const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
        try{const response=await fetch(window.MES_MAP_CONFIG?.style||'https://tiles.openfreemap.org/styles/liberty',{signal:controller.signal});if(!response.ok)throw Error('style');const style=await response.json();
          // Remove apenas extrusões: vista 2D exige menos GPU e mantém ruas, cidades e rótulos.
          style.layers=style.layers.filter(l=>l.type!=='fill-extrusion');
          if(map&&!disposed)map.setStyle(style);
        }catch{message('Sem conexão com os detalhes cartográficos. O mapa das unidades continua disponível.');}finally{clearTimeout(timer);}
      }catch{plainMap('Aceleração gráfica indisponível. Exibindo mapa simplificado.');}
    }
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(map)map.resize();if(fallback)fallback.invalidateSize({pan:false});});};
    let dimensions='';const observer=window.ResizeObserver?new ResizeObserver(entries=>{const r=entries[0].contentRect,key=Math.round(r.width)+'x'+Math.round(r.height);if(key!==dimensions&&r.width&&r.height){dimensions=key;resize();}}):null;observer?.observe(container);
    const visibility=window.IntersectionObserver?new IntersectionObserver(entries=>{if(!entries[0].isIntersecting){map?.stop();hidePanel();}}):null;visibility?.observe(container);
    start();
    return {selectCity(id,{instant=false}={}){selected=id;const c=cities.find(x=>x.id===id);if(map){if(instant)map.stop();if(c){if(instant||reduced)map.jumpTo({center:[c.lon,c.lat],zoom:12});else map.easeTo({center:[c.lon,c.lat],zoom:12,duration:450});}else map.fitBounds(regional,{padding:48,maxZoom:9,duration:instant||reduced?0:450});}else if(fallback){if(c)fallback.setView([c.lat,c.lon],12,{animate:!instant&&!reduced});else fallback.fitBounds(regional.map(([lon,lat])=>[lat,lon]),{padding:[48,48],maxZoom:9,animate:!instant&&!reduced});}},destroy(){disposed=true;hidePanel();panel.remove();window.removeEventListener('scroll',closeOnScroll,true);window.removeEventListener('resize',hidePanel);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);observer?.disconnect();visibility?.disconnect();cancelAnimationFrame(resizeFrame);map?.remove();fallback?.remove();}};
  };
})();
