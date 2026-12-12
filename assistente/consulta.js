/* Portal V98.28 — métricas MES e respostas dirigidas + RAG local de fontes.
   Recuperação híbrida e síntese EXTRATIVA, sem LLM ou API externa. */
(()=>{'use strict';
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
const stop=new Set('a o e de da do das dos em no na nos nas um uma os as ao aos por para com que qual quais quanto quantos quantas como onde quem me mostre mostrar informe informar diga explicar explique realizar fazer preciso saber gostaria sobre mais menos maior menor tem tenho esta estao sao ser foi seja pode meu minha existe existem ha ai ia portal sistema situacao status atual hoje'.split(' '));
const stem=t=>t.length>5?t.replace(/(coes|cao|oes)$/,'cao').replace(/(mente)$/,'').replace(/(ais|eis|is|os|as|es|s)$/,''):t;
const words=v=>[...new Set(norm(v).split(/[^a-z0-9]+/).filter(t=>t.length>1&&!stop.has(t)).map(stem))];
const fmt=v=>Number(v).toLocaleString('pt-BR');
const unitLabel=v=>window.MES_LABELS?.unit(v)??v;
const cityLabel=v=>window.MES_LABELS?.city(v)??v;
const sectorLabel=v=>window.MES_LABELS?.sector(v)??v;
const typeLabel=v=>window.MES_LABELS?.type(v)??v;
const descriptionLabel=v=>window.MES_LABELS?.description(v)??v;
const pointingLabel=v=>window.MES_LABELS?.pointing(v)??(norm(v)==='semi.auto'?'Semi-automático':v);
const source=(label,href='#',action=null)=>({label,href,...(action?{action}:{})});
const reply=(answer,sources=[])=>({answer,sources});
const section=(label,id)=>source(label,'#'+id,{type:'section',section:id});
const mesSource=(label,target={})=>source(label,'#mes',{type:'mes',...target});
const trainingSource=f=>source(f.name,f.path.split('/').map(encodeURIComponent).join('/'));
const queryAliases={
  'sap':['fluxo sap','macrofluxo','mrp','gpf1','gpf2','lista tecnica','lt sap'],
  'responsabilidades':['responsabilidade','atribuicao','atribuicoes','papel da engenharia','o que a engenharia faz'],
  'estrutura':['estrutura','organograma','equipe','colaborador','pessoa','cargo','coordenador','supervisor','analista'],
  'processos':['processo','fluxo de processo','etapa','implantacao','estabilizacao','padronizacao'],
  'sistemas':['sistema','aplicacao','ferramenta','software','gpf2','sap','mes','teep'],
  'treinamentos':['treinamento','instrucao','it','manual','avaliacao','apresentacao','curso','procedimento','passo a passo'],
  'mes':['mes','teep','maquina','centro de trabalho','tablet','apontamento','infraestrutura','suporte','cadastro teep','utilizacao','tipo','setor','unidade']
};
const topics={
'cadastro-roteiro':['roteiro','roteamento','ca01','ca02','ybp6','ybp1','ybp3','cadastro de roteiro'],
'centro-trabalho':['centro de trabalho','centros de trabalho','cr01','cr02','cr03'],
'listas-tecnicas':['lista tecnica','listas tecnicas','bom','cs01','cs02','cs03'],
'versao-producao':['versao de producao','versoes de producao'],
'materiais-alternativos':['material alternativo','materiais alternativos'],
'cadastro-subproduto':['subproduto','refugo'],
'gerenciamento-documentos':['documento','documentos','cv01n','cv02n'],
'configuracoes-variante':['variante','variantes','caracteristica','caracteristicas','classe','classes'],
'tratativas-pedidos-vendas':['pedido de venda','pedidos de vendas','liberacao de pedido']
};
const omit=new Set(['id','url','icon','color','orientation','index','number','status','statusLabel','accent','featured','parentId','level','phase','tone','badgeTone']);
const flatten=v=>v==null||typeof v==='boolean'?'':Array.isArray(v)?v.map(flatten).filter(Boolean).join('\n'):typeof v==='object'?Object.entries(v).filter(([k])=>!omit.has(k)).map(([,x])=>flatten(x)).filter(Boolean).join('\n'):String(v);
const containsPhrase=(q,value)=>{const x=norm(value);return x&&q.includes(x)};
const allMesSources=[section('Consultar MES','mes')];
let indexCache=null;

function actionSource(kind,item,label){
 if(kind==='system')return source(label||item.name,'#sistemas',{type:'system',id:item.id});
 if(kind==='responsibility')return source(label||item.title,'#responsabilidades',{type:'responsibility',id:item.id});
 if(kind==='process')return source(label||item.title,'#processos',{type:'process',id:item.id});
 if(kind==='sap')return source(label||item.title,'#fluxo-sap',{type:'sap',id:item.id});
 if(kind==='role')return source(label||item.title,'#estrutura',{type:'role-summary',id:item.id});
 return section(label||'Abrir referência',kind);
}

function build(){
 if(indexCache)return indexCache;
 const out=[];
 const add=(title,text,sectionId,src,extra={})=>{
  const clean=String(text||'').trim(); if(!clean)return;
  const corpus=norm(title+' '+clean+' '+(extra.aliases||[]).join(' '));
  out.push({title, text:clean, section:sectionId, source:src||section('Abrir '+sectionId,sectionId), corpus, terms:new Set(words(corpus)), titleTerms:new Set(words(title)), ...extra});
 };
 for(const s of window.SYSTEMS||[])add(s.name,flatten(s),'sistemas',actionSource('system',s),{kind:'system',id:s.id});
 for(const r of window.ORGANIZATION?.roles||[]){
  add(r.title,flatten(r),'estrutura',actionSource('role',r),{kind:'role',id:r.id});
  (r.occupants||[]).forEach((p,i)=>add(p.name||r.title,flatten({...p,role:r.title}),'estrutura',source('Abrir '+(p.name||r.title),'#estrutura',{type:'role',id:r.id,occupantIndex:i}),{kind:'person',id:r.id+'-'+i}));
 }
 for(const r of window.AREA_RESPONSIBILITIES||[])add(r.title||r.name||'Responsabilidade',flatten(r),'responsabilidades',actionSource('responsibility',r),{kind:'responsibility',id:r.id});
 for(const r of window.PROCESS_FLOW?.steps||[])add(r.title,flatten(r),'processos',actionSource('process',r),{kind:'process',id:r.id});
 for(const [id,r] of Object.entries(window.SAP_FLOW_DETAILS||{}))add('Fluxo SAP · '+r.title,flatten(r),'fluxo-sap',source('Abrir '+r.title,'#fluxo-sap',{type:'sap',id}),{kind:'sap',id});
 for(const r of window.TRAINING_TOPICS||[])add(r.title,`${r.description||''}\n${r.orientation||''}`,'treinamentos',section('Abrir treinamentos','treinamentos'),{kind:'training-topic',id:r.id});
 for(const f of window.PORTAL_TRAINING_FILES||[]){
  add(f.name,f.name,'treinamentos',trainingSource(f),{topic:f.topic,kind:f.kind,id:f.id});
  for(const b of f.blocks||[])add(f.name+' · '+b.location,b.text,'treinamentos',trainingSource(f),{topic:f.topic,kind:f.kind,id:f.id});
 }
 const units=new Map((window.MES_DATA?.units||[]).map(u=>[u.id,u]));
 for(const r of window.MES_DATA?.records||[]){
  const u=units.get(r.unit);
  add(`${r.ct||'Código pendente'} · ${descriptionLabel(r.description)}`,`${unitLabel(u?.name)||''} · ${sectorLabel(r.sector)}\nGrupo: ${r.gm||'Não informado'}; tipo: ${typeLabel(r.type)||'Não informado'}; apontamento: ${pointingLabel(r.pointing)||'Não informado'}${r.shed?'\nGalpão/fábrica: '+r.shed:''}`,'mes',mesSource('Abrir registro '+(r.ct||r.description),{city:r.city,unit:r.unit,sector:r.sector,record:r.id}),{kind:'mes-record',id:r.id,aliases:[r.description,r.sector,u?.name].filter(Boolean)});
 }
 // Conteúdo textual residual do DOM, cobrindo subtítulos e explicações não presentes nos objetos JS.
 for(const id of ['sistemas','estrutura','responsabilidades','processos','mes','fluxo-sap','treinamentos']){
  const root=document.getElementById(id); if(!root)continue;
  for(const el of root.querySelectorAll('h1,h2,h3,h4,p,li,small,span')){
   const t=el.textContent.trim(); if(t.length>=35)add('Portal · '+id,t,id,section('Abrir '+id,id),{kind:'dom'});
  }
 }
 indexCache=out; return out;
}

function resolveMes(q){
 const d=window.MES_DATA;if(!d)return null;
 const cities=window.MES_GEOGRAPHY?.cities||d.cities||[];
 const cityAliases=new Map();
 for(const c of cities){cityAliases.set(norm(c.name),c);cityAliases.set(norm(c.id),c);}
 const rio=cities.find(c=>c.id==='rio-preto'); if(rio){['rio preto','sao jose do rio preto','sj rio preto','sjrp'].forEach(a=>cityAliases.set(a,rio));}
 const aparecida=cities.find(c=>c.id==='aparecida'); if(aparecida)['aparecida','aparecida do taboado'].forEach(a=>cityAliases.set(a,aparecida));
 let city=[...cityAliases.entries()].filter(([a])=>q.includes(a)).sort((a,b)=>b[0].length-a[0].length)[0]?.[1]||null;

 const unitAliases=[];
 for(const u of d.units||[]){
  const aliases=new Set([norm(u.name)]);
  const nname=norm(u.name);
  if(nname.includes('icec'))aliases.add('icec');
  if(nname.includes('zaping'))aliases.add('zaping');
  if(nname.includes('roseira'))aliases.add('roseira');
  const m=nname.match(/unidade\s+([ivx]+|\d+)/);if(m){aliases.add('unidade '+m[1]);aliases.add('fabrica '+m[1]);}
  unitAliases.push({unit:u,aliases:[...aliases]});
 }
 let unitHits=unitAliases.filter(x=>x.aliases.some(a=>q.includes(a)));
 if(city)unitHits=unitHits.filter(x=>x.unit.city===city.id);
 // Nomes especiais são únicos e têm precedência sobre "unidade" genérica.
 unitHits.sort((a,b)=>Math.max(...b.aliases.filter(x=>q.includes(x)).map(x=>x.length),0)-Math.max(...a.aliases.filter(x=>q.includes(x)).map(x=>x.length),0));
 let unit=unitHits.length===1?unitHits[0].unit:null;
 if(unit&&!city)city=cities.find(c=>c.id===unit.city)||null;

 let base=d.records.filter(r=>(!city||r.city===city.id)&&(!unit||r.unit===unit.id));
 const sectors=[...new Set(base.map(r=>r.sector).filter(Boolean))];
 const askingSector=/\bmes\b|teep|maquina|posto|setor|fabrica|unidade|centro de trabalho|equipamento|soldagem|pintura|corte|dobra/.test(q);
 const sector=askingSector?(sectors.filter(s=>q.includes(norm(s))||(norm(s)==='corte e dobra'&&/corte\s*(?:e\s*|\/\s*)?dobra/.test(q))).sort((a,b)=>b.length-a.length)[0]||null):null;
 if(sector)base=base.filter(r=>r.sector===sector);
 const codeRows=d.records.filter(r=>[r.ct,r.gm].filter(Boolean).some(v=>new RegExp('(?:^|[^a-z0-9])'+norm(v).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:$|[^a-z0-9])').test(q)));
 return {d,cities,city,unit,unitHits,sector,rows:base,codeRows};
}

function mes(q){
 const ctx=resolveMes(q);if(!ctx)return null;
 const {d,cities,city,unit,unitHits,sector,rows,codeRows}=ctx;
 const mesVocabulary=/\bmes\b|teep|maquina|fabrica|unidade|setor|tablet|apontamento|prontidao|infraestrutura|suporte|implantacao|curva|realizado|planejado|conclusao|progresso|registro|centro de trabalho|utilizacao|situacao|cenario|estado atual/;
 const hasEntity=!!(city||unit||sector||codeRows.length);
 if(!mesVocabulary.test(q)&&!hasEntity)return null;

 if(unitHits.length>1&&!unit)return reply('Há mais de uma unidade compatível com a identificação informada. Acrescente a cidade ou o nome completo da unidade.\n'+unitHits.map(x=>'• '+unitLabel(x.unit.name)).join('\n'),unitHits.slice(0,6).map(x=>mesSource(unitLabel(x.unit.name),{city:x.unit.city,unit:x.unit.id})));
 const unitsInScope=(d.units||[]).filter(u=>(!city||u.city===city.id)&&(!unit||u.id===unit.id));
 const scopeName=[unit?unitLabel(unit.name):city?cityLabel(city.name):'Base MES completa',sector?sectorLabel(sector):null].filter(Boolean).join(' · ');
 const refs=unit?[mesSource('Abrir '+unitLabel(unit.name),{city:unit.city,unit:unit.id,sector:sector||''})]:city?[mesSource('Abrir '+cityLabel(city.name),{city:city.id,sector:sector||''})]:allMesSources;
 const sectorNames=[...new Set(rows.map(r=>r.sector).filter(Boolean))];

 // A conclusão foi confirmada pelo responsável. A fonte de implantação é histórica:
 // seus percentuais e avaliações não representam a situação operacional atual.
 if(/curva|planejado|realizado|evolucao|conclusao|progresso|cobertura|prontidao|criterio|pendente|pendencia|conform|adequac|sem (?:tablet|suporte|infraestrutura|cadastro)/.test(q)){
  return reply('A implantação do MES foi concluída e as pendências foram sanadas. A consulta atual apresenta o inventário de máquinas, postos, unidades, setores e tipos de apontamento.',refs);
 }
 if(codeRows.length&&!/quant|total|mais|menos|maior|menor|ranking/.test(q)){
  const recordRefs=[];
  const text=codeRows.slice(0,8).map(r=>{
   const u=d.units.find(x=>x.id===r.unit);
   recordRefs.push(mesSource('Abrir '+(r.ct||r.description),{city:r.city,unit:r.unit,sector:r.sector,record:r.id}));
   return `${r.ct||'Sem código informado'} · ${descriptionLabel(r.description)}\n${unitLabel(u?.name)||'Unidade não informada'} · ${sectorLabel(r.sector)}\nGrupo de máquina: ${r.gm||'Não informado'}\nTipo: ${typeLabel(r.type)||'Não informado'} · Apontamento: ${pointingLabel(r.pointing)||'Não informado'}${r.shed?'\nGalpão/fábrica: '+r.shed:''}`;
  }).join('\n\n');
  return reply(text+(codeRows.length>8?'\n\nHá outras ocorrências no MES.':''),recordRefs);
 }
 if(/situacao|como esta|estado atual|cenario|visao geral|resumo|status/.test(q)){
  return reply(`${scopeName}\n${fmt(rows.length)} registros de máquinas e postos.\n${new Set(rows.map(r=>r.unit)).size} unidades no recorte.\nSetores: ${sectorNames.length?sectorNames.map(sectorLabel).join(', '):'não informados'}.\nA implantação do MES está concluída.`,refs);
 }
 if(/quais.*tipos?|tipos?.*(?:maquina|apontamento)/.test(q)){
  const distribution=key=>[...new Set(rows.map(r=>r[key]||'Não informado'))].map(value=>'• '+(key==='pointing'?pointingLabel(value):typeLabel(value))+': '+fmt(rows.filter(r=>(r[key]||'Não informado')===value).length)).join('\n');
  return reply(`${scopeName}\nTipos de centro de trabalho:\n${distribution('type')}\n\nTipos de apontamento:\n${distribution('pointing')}`,refs);
 }
 if(/quant|total|numero|qtd|quais/.test(q)&&/cidade/.test(q)&&!/maquina|registro/.test(q))return reply(`${cities.length} cidades cadastradas: ${cities.map(c=>cityLabel(c.name)).join(', ')}.`,allMesSources);
 if(/quant|total|numero|qtd|quais/.test(q)&&/fabrica|unidade/.test(q)&&!/maquina|registro/.test(q))return reply(`${scopeName}\n${unitsInScope.length} unidades cadastradas.\n${unitsInScope.map(u=>'• '+unitLabel(u.name)).join('\n')}`,unitsInScope.map(u=>mesSource(unitLabel(u.name),{city:u.city,unit:u.id})));
 if(/quant|total|numero|qtd|quais/.test(q)&&/setor/.test(q)&&!/maquina|registro/.test(q))return reply(`${scopeName}\n${sectorNames.length} setores no recorte: ${sectorNames.map(sectorLabel).join(', ')}.`,refs);

 // Quando o termo identifica uma família de setores (ex. SOLDAGEM), lista os nomes
 // realmente cadastrados sem atribuir por suposição uma fábrica exclusiva.
 if(!sector&&/setor|soldagem|pintura|corte|dobra|montagem|usinagem/.test(q)&&/qual|quais|localiz|encontr|onde/.test(q)){
   const ignored=new Set(['setor','setores','mes','teep','fabrica','fabricas','unidade','unidades','maquina','maquinas','posto','postos','cidade','votuporanga','mirassol','preto','jose','aparecida','taboado','rio','qual','quais','onde','encontro','encontrar','localizar']);
   const keys=words(q).filter(t=>t.length>3&&!ignored.has(t));
   const hitNames=sectorNames.filter(name=>keys.some(t=>words(name).some(w=>w===t||w.startsWith(t)||t.startsWith(w))));
   if(hitNames.length){
     const details=hitNames.slice(0,25).map(name=>({name,count:rows.filter(r=>r.sector===name).length,unitIds:[...new Set(rows.filter(r=>r.sector===name).map(r=>r.unit))]}));
     return reply(`${scopeName}\nSetores relacionados à pesquisa (${hitNames.length}):\n`+details.map(x=>`• ${sectorLabel(x.name)}: ${fmt(x.count)} registros`).join('\n'),details.slice(0,8).map(x=>{const uu=x.unitIds.length===1?d.units.find(u=>u.id===x.unitIds[0]):null;return mesSource('Ver setor '+sectorLabel(x.name),{city:uu?.city||city?.id||'',unit:uu?.id||'',sector:x.name});}));
   }
 }
 if(/tablet|pontos? de apontamento/.test(q)){
  if(/mais|menos|maior|menor|ranking/.test(q)){
   const ranked=unitsInScope.map(u=>({u,value:d.records.filter(r=>r.unit===u.id).length})).sort((a,b)=>/menos|menor/.test(q)?a.value-b.value:b.value-a.value);
   return reply('Máquinas e postos por unidade (referência operacional para apontamento TEEP):\n'+ranked.map((r,i)=>`${i+1}. ${unitLabel(r.u.name)}: ${fmt(r.value)}`).join('\n'),ranked.slice(0,8).map(r=>mesSource(unitLabel(r.u.name),{city:r.u.city,unit:r.u.id})));
  }
  return reply(`${scopeName}\n${fmt(rows.length)} máquinas e postos cadastrados. A operação prevê um tablet e um ponto de apontamento por máquina/posto; portanto, o Portal não apresenta contadores duplicados de tablets ou pontos. Os totais históricos da planilha permanecem preservados na fonte.`,refs);
 }

 // O inventário inclui todos os registros, sem filtro por avaliações de implantação.
 let selected=rows;
 if(/tipo maquina|classificad.*maquina/.test(q))selected=rows.filter(r=>norm(r.type)==='maquina');
 if(/tipo manual|postos? manuais/.test(q))selected=rows.filter(r=>norm(r.type)==='manual');
 if(/mais|menos|maior|menor|ranking|por fabrica|por unidade|por cidade|por setor/.test(q)){
  const group=/cidade/.test(q)&&!/fabrica|unidade/.test(q)?'city':/setor/.test(q)&&!/fabrica|unidade/.test(q)?'sector':'unit';
  const keys=group==='unit'?unitsInScope.map(u=>u.id):group==='city'?[...new Set(rows.map(r=>r.city))]:[...new Set(rows.map(r=>r.sector))];
  const ranked=keys.map(id=>({id,count:selected.filter(r=>r[group]===id).length})).sort((a,b)=>(/menos|menor/.test(q)?a.count-b.count:b.count-a.count)||String(a.id).localeCompare(String(b.id)));
  const name=id=>group==='unit'?unitLabel(d.units.find(u=>u.id===id)?.name):group==='city'?cityLabel(cities.find(c=>c.id===id)?.name):sectorLabel(id);
  const rankedSources=group==='unit'?ranked.slice(0,8).map(r=>{const u=d.units.find(x=>x.id===r.id);return u?mesSource(unitLabel(u.name),{city:u.city,unit:u.id}):section('Abrir MES','mes')}):refs;
  return reply(`${scopeName}\nRegistros de máquinas e postos:\n`+ranked.slice(0,13).map((r,i)=>`${i+1}. ${name(r.id)||r.id}: ${fmt(r.count)}`).join('\n')+(ranked.length>13?`\nExibindo 13 de ${ranked.length} grupos.`:''),rankedSources);
 }
 if(/quant|total|numero|qtd|monitorad|em uso/.test(q))return reply(`${scopeName}\n${fmt(selected.length)} registros de máquinas e postos.\n${fmt(rows.length)} registros ao todo no recorte.`,refs);
 return hasEntity?reply(`${scopeName}\nForam localizados ${fmt(rows.length)} registros no MES. Posso consultar máquinas, postos, unidades, setores, tipos ou formas de apontamento.`,refs):null;
}

function training(q){
 const videoRequest=/videos?|aulas? gravadas?/.test(q)&&/quais|lista|disponive|publicad|existe|tem|onde|ver/.test(q);
 if(videoRequest){
  const videos=(window.PORTAL_TRAINING_FILES||[]).filter(f=>f.kind==='video');
  return reply(`Vídeos de treinamento publicados (${videos.length}):\n`+videos.map(v=>`• ${v.name}`).join('\n'),videos.map(trainingSource));
 }
 if(/quais.*treinamento|treinamento.*disponive|lista.*treinamento/.test(q))return reply('Treinamentos do portal:\n'+(window.TRAINING_TOPICS||[]).map(t=>{const n=(window.PORTAL_TRAINING_FILES||[]).filter(f=>f.topic===t.id).length;return '• '+t.title+' — '+(n?n+' materiais':'sem material publicado');}).join('\n'),[section('Abrir treinamentos','treinamentos')]);
 const procedural=/como|passo a passo|montar|montagem|cadastrar|criar|alterar|procedimento|treinamento|instrucao|manual|transacao|transacao/;
 const matches=Object.entries(topics).map(([id,a])=>({id,score:a.reduce((n,x)=>n+(q.includes(x)?x.length:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 if(!matches.length||(!procedural.test(q)&&!matches.some(x=>x.score>8)))return null;
 const topic=matches[0].id,meta=window.TRAINING_TOPICS?.find(t=>t.id===topic),files=(window.PORTAL_TRAINING_FILES||[]).filter(f=>f.topic===topic),file=files.find(f=>f.kind==='instruction'&&f.blocks?.length)||files.find(f=>f.blocks?.length);
 if(/quais|lista|catalogo|materiais|arquivos|documentos/.test(q)&&/trilha|treinamento|publicados|materiais|arquivos|documentos/.test(q)){
   return reply(`Materiais publicados em ${meta?.title||topic} (${files.length}):\n`+files.map(f=>`• ${f.name}`).join('\n'),[...files.map(trainingSource),section('Abrir treinamentos','treinamentos')]);
 }
 const grounded=window.PORTAL_RAG?.answer(q,{domain:'treinamentos',topic,max:4});if(grounded)return grounded;
 if(!file)return reply(`O portal apresenta o tema “${meta?.title||topic}”, mas não há material textual disponível para descrever essa atividade com segurança.`,[section('Abrir treinamentos','treinamentos'),...files.slice(0,3).map(trainingSource)]);
 const allBlocks=file.blocks||[];
 let start=allBlocks.findIndex(b=>norm(b.text).includes('descricao das atividades'));
 let useful=allBlocks.slice(start>=0?start+1:0).filter(b=>b.text&&b.text.length>70&&!/objetivoobjetivo|campo de aplicacao|referencia|responsabilidade|sistema modulo atividade/.test(norm(b.text)));
 if(!useful.length) useful=allBlocks.filter(b=>b.text&&b.text.length>70);
 const specific=words(q).filter(t=>t.length>4&&!words(meta?.title||'').includes(t));
 if(specific.length){const hits=useful.map(b=>({b,score:specific.filter(t=>words(b.text).includes(t)||norm(b.text).includes(t)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.b);if(hits.length)useful=hits;}
 const chosen=useful.slice(0,6);
 return reply(`Segundo o material publicado de ${meta?.title||topic}:\n\n`+chosen.map((b,i)=>`${i+1}. ${b.text}\n(${b.location})`).join('\n\n')+'\n\nUse o documento de referência para validar a sequência completa e as telas ilustradas.',[trainingSource(file),section('Abrir treinamentos','treinamentos')]);
}

function directGeneral(q){
 if(/como funciona.*portal|portal.*como funciona|o que e.*portal|visao geral.*portal/.test(q)){
  return reply(`O Portal da Engenharia de Processos organiza ${window.SYSTEMS?.length||0} sistemas, ${window.AREA_RESPONSIBILITIES?.length||0} frentes de responsabilidade e ${window.PROCESS_FLOW?.steps?.length||0} etapas do fluxo de processos. Também disponibiliza a estrutura da área, o macrofluxo SAP, os dados operacionais MES e os materiais publicados na trilha de treinamentos.`,[section('Sistemas','sistemas'),section('Estrutura','estrutura'),section('Responsabilidades','responsabilidades'),section('Processos','processos'),section('MES','mes'),section('Fluxo SAP','fluxo-sap'),section('Treinamentos','treinamentos')]);
 }
 if(/(?:explique|resuma|resumo|como funciona).*fluxo sap|fluxo sap.*(?:explique|resuma|resumo|como funciona)/.test(q))return reply('Macrofluxo SAP publicado:\n'+Object.entries(window.SAP_FLOW_DETAILS||{}).map(([id,r])=>`• ${r.title}: ${r.summary}${r.next?' '+r.next:''}`).join('\n'),[section('Abrir Fluxo SAP','fluxo-sap')]);
 if(/(?:quais|principais|resuma|resumo|o que).*responsabilidade|responsabilidade.*engenharia/.test(q))return reply('Responsabilidades publicadas da Engenharia de Processos:\n\n'+(window.AREA_RESPONSIBILITIES||[]).map(r=>`${r.title}\n${r.summary||r.description||r.text||''}`).join('\n\n'),[section('Abrir responsabilidades','responsabilidades')]);
 if(/quais.*sistemas|sistemas.*disponive|central.*aplicac/.test(q))return reply('Sistemas publicados no Portal:\n'+(window.SYSTEMS||[]).map(s=>`• ${s.name}: ${s.description}`).join('\n'),(window.SYSTEMS||[]).slice(0,8).map(s=>actionSource('system',s)));
 if(/quais.*processos|etapas.*processo|fluxo.*processo/.test(q))return reply('Etapas do fluxo de Engenharia de Processos:\n'+(window.PROCESS_FLOW?.steps||[]).map(s=>`• ${s.number} — ${s.title}: ${s.summary}`).join('\n'),[section('Abrir Processos','processos')]);
 if(/quem/.test(q)){
  const terms=words(q).filter(t=>t!=='responsavel');
  for(const role of window.ORGANIZATION?.roles||[])for(const [i,p] of (role.occupants||[]).entries()){
   const corpus=words([p.name,p.label,p.location,p.focus,role.title].filter(Boolean).join(' '));
   if(terms.length&&terms.every(t=>corpus.includes(t)))return reply(`${p.name} — ${role.title}\n${[p.label,p.location,p.focus,p.email,p.phone].filter(Boolean).join('\n')}\n${role.summary||''}`,[source('Abrir '+p.name,'#estrutura',{type:'role',id:role.id,occupantIndex:i})]);
  }
 }
 return null;
}

function semanticSearch(q){
 let terms=words(q); if(!terms.length)return null;
 const sectionHints=new Set();
 for(const [sectionId,aliases] of Object.entries(queryAliases))if(aliases.some(a=>q.includes(a)))sectionHints.add(sectionId);
 const ranked=build().map(e=>{
  const matched=terms.filter(t=>e.terms.has(t)||[...e.terms].some(x=>x.startsWith(t)||t.startsWith(x)));
  const exactTitle=norm(e.title)&&q.includes(norm(e.title));
  const phraseBoost=exactTitle?18:0;
  const titleBoost=matched.reduce((s,t)=>s+([...e.titleTerms].some(x=>x===t||x.startsWith(t)||t.startsWith(x))?3:0),0);
  const sectionBoost=sectionHints.has(e.section)?4:0;
  const coverage=matched.length/Math.max(1,terms.length);
  const score=matched.length*2+titleBoost+phraseBoost+sectionBoost+(e.kind==='instruction'?1:0)-(e.kind==='assessment'?1:0);
  return {...e,matched,coverage,score};
 }).filter(e=>e.score>=4&&(e.coverage>=.34||e.score>=10)).sort((a,b)=>b.score-a.score||b.coverage-a.coverage);
 const unique=[];
 for(const e of ranked){if(!unique.some(r=>r.title===e.title&&r.text===e.text)){unique.push(e);if(unique.length===5)break;}}
 if(!unique.length)return null;
 return reply('Encontrei estas referências mais relacionadas no Portal:\n\n'+unique.map(e=>`${e.title}\n${e.text.length>650?e.text.slice(0,647)+'...':e.text}`).join('\n\n'),unique.map(e=>e.source));
}

function ask(query){
 const q=norm(query).trim();if(!q)return reply('Informe o assunto que deseja consultar.');
 // MES vem primeiro quando há entidades/indicadores MES; isso permite "Como está a situação na ICEC?".
 const metric=mes(q);if(metric)return metric;
 const direct=directGeneral(q);if(direct)return direct;
 if(/quem|responsavel/.test(q)&&/roteiro|cadastro|industrializ/.test(q)){
   const r=(window.AREA_RESPONSIBILITIES||[]).find(x=>/roteiros? sap/.test(norm(x.title)));
   if(r)return reply(`No Portal, o assunto está associado à frente “${r.title}”.\n${r.text||r.summary||''}\n\nO cadastro da frente não identifica um responsável nominal exclusivo para cada roteiro; consulte a estrutura da área para localizar os ocupantes dos papéis relacionados.`,[actionSource('responsibility',r),section('Estrutura da área','estrutura')]);
 }
 const procedure=training(q);if(procedure)return procedure;
 const retrieved=window.PORTAL_RAG?.answer(query,{max:4});if(retrieved)return retrieved;
 const semantic=semanticSearch(q);if(semantic)return semantic;
 return reply('Não localizei uma correspondência segura para essa pergunta no conteúdo publicado. Tente informar um nome de sistema, processo, responsabilidade, pessoa, cidade, unidade, setor, máquina/código, indicador MES ou tema de treinamento.',[section('Sistemas','sistemas'),section('MES','mes'),section('Treinamentos','treinamentos')]);
}
window.PORTAL_ASSISTANT={ask,index:()=>window.PORTAL_RAG?.prepare()||build(),version:'98.28'};
})();
