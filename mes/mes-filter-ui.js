/* V98.28 - Accessible filter menus anchored BELOW the fields; native selects remain the source of truth. */
(() => {
  'use strict';
  const ids=['mesCity','mesUnit','mesSector','mesType','mesPointing'];
  const controls=new Map();let opened=null;
  function close(control,restoreFocus=false){
    if(!control)return;
    control.menu.hidden=true;control.field.classList.remove('is-open');
    control.trigger.setAttribute('aria-expanded','false');
    if(opened===control)opened=null;
    if(restoreFocus)control.trigger.focus({preventScroll:true});
  }
  function syncOne(control){
    const {select,trigger,label,menu}=control;
    const selected=select.options[select.selectedIndex];
    const value=selected?.textContent||select.options[0]?.textContent||'Selecione';
    trigger.querySelector('span').textContent=value;
    trigger.setAttribute('aria-label',`${label.textContent}: ${value}`);
    trigger.disabled=select.disabled;
    if(!menu.hidden){close(control);}
  }
  function sync(){for(const control of controls.values())syncOne(control);}
  function focusOption(control,index){
    const options=[...control.menu.querySelectorAll('[role="option"]')];
    const target=options[(index+options.length)%options.length];if(!target)return;
    target.focus({preventScroll:true});
    const list=control.menu,inside=target.getBoundingClientRect(),bounds=list.getBoundingClientRect();
    if(inside.bottom>bounds.bottom)list.scrollTop+=inside.bottom-bounds.bottom+4;
    else if(inside.top<bounds.top)list.scrollTop-=bounds.top-inside.top+4;
  }
  function open(control,moveFocus=false){
    if(opened&&opened!==control)close(opened);
    const {select,menu,field,trigger}=control;
    if(select.disabled)return;
    menu.replaceChildren();
    for(const [index,option] of [...select.options].entries()){
      const button=document.createElement('button');button.type='button';
      button.setAttribute('role','option');button.dataset.index=String(index);
      button.setAttribute('aria-selected',String(select.selectedIndex===index));
      button.textContent=option.textContent;button.disabled=option.disabled;
      button.addEventListener('click',event=>{
        event.preventDefault();select.selectedIndex=index;
        // Preserve the existing MES filtering pipeline and its dependent renderers.
        select.dispatchEvent(new Event('change',{bubbles:true}));
        sync();close(control,true);
      });
      menu.append(button);
    }
    menu.hidden=false;field.classList.add('is-open');
    trigger.setAttribute('aria-expanded','true');opened=control;
    if(moveFocus)focusOption(control,Math.max(0,select.selectedIndex));
  }
  for(const id of ids){
    const select=document.getElementById(id);if(!select)continue;
    const old=select.parentElement;
    const name=[...old.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE).map(node=>node.textContent).join(' ').trim();
    const field=document.createElement('div');field.className='mes-filter-field';
    const label=document.createElement('label');label.textContent=name;label.id=id+'Label';
    const trigger=document.createElement('button');trigger.type='button';trigger.id=id+'Proxy';
    trigger.className='mes-filter-trigger';trigger.setAttribute('aria-haspopup','listbox');
    trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-labelledby',label.id);
    trigger.innerHTML='<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    const menu=document.createElement('div');menu.className='mes-filter-menu';
    menu.id=id+'Options';menu.setAttribute('role','listbox');menu.setAttribute('aria-labelledby',label.id);menu.hidden=true;
    trigger.setAttribute('aria-controls',menu.id);
    old.replaceWith(field);field.append(label,select,trigger,menu);
    select.classList.add('mes-filter-native');select.setAttribute('aria-hidden','true');select.tabIndex=-1;
    const control={select,field,label,trigger,menu};controls.set(id,control);
    trigger.addEventListener('click',()=>{
      if(menu.hidden)open(control);else close(control);
    });
    trigger.addEventListener('keydown',event=>{
      if(['ArrowDown','ArrowUp','Enter',' '].includes(event.key)){
        event.preventDefault();open(control,true);
        if(event.key==='ArrowUp')focusOption(control,Math.max(0,select.selectedIndex-1));
      }else if(event.key==='Escape'&&!menu.hidden){event.preventDefault();close(control,true);}
    });
    menu.addEventListener('keydown',event=>{
      const buttons=[...menu.querySelectorAll('[role="option"]')];const at=buttons.indexOf(document.activeElement);
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){
        event.preventDefault();focusOption(control,at+(event.key==='ArrowDown'?1:-1));
      }else if(event.key==='Home'||event.key==='End'){
        event.preventDefault();focusOption(control,event.key==='Home'?0:buttons.length-1);
      }else if(event.key==='Escape'){
        event.preventDefault();close(control,true);
      }else if(event.key==='Tab')close(control);
    });
  }
  document.addEventListener('pointerdown',event=>{
    if(opened&&!opened.field.contains(event.target))close(opened);
  },true);
  // Never prevent the wheel event: the document remains scrollable even when a menu is open.
  window.MES_FILTERS=Object.freeze({sync,closeAll:()=>close(opened),ids:[...controls.keys()]});
  sync();
})();
