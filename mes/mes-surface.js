/* Replica a superfície efetivamente calculada de Responsabilidades, inclusive escala dos traços. */
(() => {
 const source=document.getElementById('responsabilidades'),target=document.getElementById('mes');if(!source||!target)return;
 let frame=0,last='';
 const sync=()=>{frame=0;const rect=source.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const key=rect.width+'x'+rect.height;if(key===last)return;last=key;
 const root=getComputedStyle(source);target.style.setProperty('background',root.background,'important');target.style.setProperty('box-shadow',root.boxShadow,'important');
 target.style.setProperty('background-size',`${rect.width}px ${rect.height}px`,'important');target.style.setProperty('background-repeat','repeat-y','important');
 for(const pseudo of ['before','after']){const css=getComputedStyle(source,'::'+pseudo);for(const prop of ['background-image','background-color','opacity','filter','mask-image','-webkit-mask-image'])target.style.setProperty(`--mes-ref-${pseudo}-${prop.replace(/^-/, '')}`,css.getPropertyValue(prop));}
 target.style.setProperty('--mes-ref-size',`${rect.width}px ${rect.height}px`);
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync);};
 if(window.ResizeObserver)new ResizeObserver(schedule).observe(source);
 window.addEventListener('resize',schedule,{passive:true});document.fonts?.ready.then(schedule);schedule();
})();
