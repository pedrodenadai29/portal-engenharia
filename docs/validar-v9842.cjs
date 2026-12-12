const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','mes','mes.js'),'utf8');
function extract(name){
  const token=`function ${name}(`, start=src.indexOf(token);
  assert(start>=0,`${name} not found`);
  const open=src.indexOf('){',start)+1, stack=[];
  let depth=0,end=-1;
  for(let i=open;i<src.length;i++){if(src[i]==='{') depth++; else if(src[i]==='}'){depth--; if(depth===0){end=i+1;break;}}}
  assert(end>open); return src.slice(start,end);
}
const groups=new Map(),triggers=new Map(),openedSectors=new Map(),events=[];
for(const name of ['CORTE E DOBRA','USINAGEM 1','ACABAMENTO']) {
  const group={name,classList:{set:new Set(),add(x){this.set.add(x)},remove(x){this.set.delete(x)}},querySelector(){return triggers.get(name)}};
  const trigger={name,attrs:{},setAttribute(k,v){this.attrs[k]=v},closest(){return group},getAttribute(){return `${name}-viewer`}};
  groups.set(name,group);triggers.set(name,trigger);
}
const sandbox={openedSectors, sectorOpenSequence:0, pageSizeForViewer:()=>8, events,
  createSectorViewer(name){const viewer={hidden:false,closest(){return groups.get(name)}};return {viewer,page:1,open:true}},
  renderSectorViewer(name){events.push('render:'+name)},
  updateSectorOpenInfo(){events.push('count:'+Array.from(openedSectors.values()).filter(e=>e.open).length)},
  animateSectorViewerOpen(entry){entry.viewer.hidden=false;events.push('open')},
  animateSectorViewerClose(entry,options){entry.viewer.hidden=true;events.push('close-'+options.instant)}
};
vm.createContext(sandbox);
vm.runInContext(`${extract('closeSectorViewer')}\n${extract('toggleSectorViewer')}\nthis.close=closeSectorViewer;this.toggle=toggleSectorViewer;`,sandbox);
function n(){return [...openedSectors.values()].filter(e=>e.open).length}
let tests=0;
assert.strictEqual(sandbox.toggle('CORTE E DOBRA',triggers.get('CORTE E DOBRA')),true);tests++;
assert.strictEqual(n(),1);tests++;
assert.strictEqual(sandbox.toggle('USINAGEM 1',triggers.get('USINAGEM 1')),true);tests++;
assert.strictEqual(n(),1);tests++;
assert.strictEqual(openedSectors.get('CORTE E DOBRA').viewer.hidden,true);tests++;
assert.strictEqual(triggers.get('CORTE E DOBRA').attrs['aria-expanded'],'false');tests++;
assert.strictEqual(triggers.get('USINAGEM 1').attrs['aria-expanded'],'true');tests++;
assert(events.includes('close-true'));tests++;
assert.strictEqual(sandbox.toggle('USINAGEM 1',triggers.get('USINAGEM 1')),false);tests++;
assert.strictEqual(n(),0);tests++;
assert(events.includes('close-false'));tests++;
assert.strictEqual(sandbox.toggle('ACABAMENTO',triggers.get('ACABAMENTO')),true);tests++;
assert.strictEqual(n(),1);tests++;
assert.strictEqual(triggers.get('ACABAMENTO').attrs['aria-expanded'],'true');tests++;
console.log(JSON.stringify({pass:tests, events,openSectors:n()},null,2));
