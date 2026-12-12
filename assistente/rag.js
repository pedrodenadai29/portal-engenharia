/* Portal V98.28 — RAG local EXTRATIVO: fontes reais, BM25, sinônimos, contexto e citações.
   Não existe modelo generativo, API externa, embeddings ou leitura de arquivos fora do catálogo. */
(() => {
  'use strict';
  const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[–—]/g,'-').replace(/[_/\\]+/g,' ').replace(/\s+/g,' ').trim();
  const stop=new Set('a o e de da do das dos em no na nos nas um uma uns umas os as ao aos pelo pela pelos pelas por para com que qual quais quanto quantos quantas como onde quem quando porque me nos mostre mostrar informe informar diga explicar explique realizar fazer preciso saber gostaria sobre mais menos maior menor tem tenho esta estao sao ser foi seja pode meu minha nossos posso voce voces ha ai ia portal sistema situacao status atual hoje favor exemplo tambem cada todos todas cada toda tudo existe existem quero encontrar localizar saber'.split(' '));
  const token=word=>{if(word.length>6) return word.replace(/(acoes|icoes|coes|cao|oes)$/,'cao').replace(/(amentos|imento)$/,'mento').replace(/(mente)$/,'').replace(/(ais|eis)$/,'al').replace(/(es|s)$/,'');return word;};
  const terms=text=>normalize(text).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w)).map(token);
  const unique=x=>[...new Set(x)];
  const safeLink=path=>String(path||'').split('/').map(encodeURIComponent).join('/');
  const src=(label,href='#',action)=>({label,href,...(action?{action}:{})});
  const cityLabel=value=>window.MES_LABELS?.city(value)??value;
  const unitLabel=value=>window.MES_LABELS?.unit(value)??value;
  const sectorLabel=value=>window.MES_LABELS?.sector(value)??value;
  const typeLabel=value=>window.MES_LABELS?.type(value)??value;
  const pointingLabel=value=>window.MES_LABELS?.pointing(value)??value;
  const sect=(name,id)=>src(name,'#'+id,{type:'section',section:id});
  const docText=value=>{
    if(value==null||typeof value==='boolean')return '';
    if(Array.isArray(value))return value.map(docText).filter(Boolean).join('; ');
    if(typeof value==='object')return Object.entries(value).filter(([key])=>!['url','id','icon','tone','color','orientation','level','index','status','statusLabel','featured','badgeTone','parentId','number','phase'].includes(key)).map(([,x])=>docText(x)).filter(Boolean).join('; ');
    return String(value);
  };
  const vocabulary=[
    ['roteiro','roteiros','roteamento','routing','operacao','operacoes','ca01','ca02'],
    ['centro trabalho','ct','work center','posto trabalho','cr01','cr02','cr03'],
    ['lista tecnica','listas tecnicas','bom','componentes','cs01','cs02'],
    ['versao producao','versoes producao','versao fabricacao'],
    ['classificacao','caracteristicas','caracteristica','classes','classe','configuracao variante','variant configuration'],
    ['materiais alternativos','material alternativo','intercambiavel','alternatividade'],
    ['subproduto','coproduto','refugo'],
    ['pedidos venda','pedido venda','ov','liberacao pedido'],
    ['maquina','maquinas','equipamento','equipamentos','posto','postos'],
    ['mes','teep','apontamento','apontamentos'],
    ['fabrica','fabricas','unidade','unidades','localidade'],
    ['engenharia processos','engenharia','processos industriais'],
    ['responsabilidade','responsabilidades','atribuicoes','atividades'],
    ['colaborador','pessoas','equipe','estrutura','organograma'],
    ['treinamentos','treinamento','instrucao trabalho','manual','procedimento','material treinamento'],
    ['fluxo sap','macrofluxo sap','sap','mrp','gpf1','gpf2'],
    ['sistemas','aplicacoes','ferramentas','softwares'],
    ['corte e dobra','corte dobra','corte/dobra'],
    ['planilha mes','baixar excel completo','exportar inventario','baixar inventario'],
    ['fonte mapa','fontes cartograficas','creditos mapa','openstreetmap','openfreemap','openmaptiles']
  ];
  const synonymGroups=vocabulary.map(group=>unique(group.flatMap(terms)));
  const synonymMap=new Map();
  for(const g of synonymGroups){for(const t of g){const candidates=g.filter(x=>x!==t);synonymMap.set(t,unique([...(synonymMap.get(t)||[]),...candidates]).slice(0,12));}}
  // Prioriza escopo afirmado pela pergunta, preservando documentos que existam fora dele.
  const sections={mes:/\bmes\b|teep|maquina|posto|apontamento|setor|fabrica|unidade|equipamento|\bct\b/,treinamentos:/treinamento|documento|instrucao|manual|passo a passo|procedimento|cadastro|como|tutorial|aula|avaliacao|material alternativo|lista tecnica|roteiro|versao producao/,estrutura:/equipe|pessoa|colaborador|supervisor|gerente|analista|organograma|quem|estrutura|funcao/,responsabilidades:/responsabilid|atribuic|atividades da engenharia|frentes de trabalho/,processos:/processos|etapas|demanda|priorizacao|industrializacao|padronizacao/, 'fluxo-sap':/fluxo sap|macrofluxo|gpf1|gpf2|mrp|faturamento|\bov\b/,sistemas:/sistema|aplicacao|ferramenta|gestao de chapas|diagnostico/};
  const procedural=/\bcomo\b|passo a passo|cadastro|cadastrar|criar|crie|montar|montagem|alterar|realizar|preencher|executar|instrucoes|orientacoes|procedimento|transacao|manter/;
  let cache=null;
  function build(){
    if(cache)return cache;
    const documents=[],posting=new Map(),frequencies=[];
    const add=(domain,kind,title,content,source,meta={})=>{
      const clean=String(content||'').replace(/\s+/g,' ').trim(),heading=String(title||'').trim();
      if(!clean||!heading)return;
      const id=documents.length,scope=meta.topicName||meta.sectionLabel||'';
      const headingTerms=terms(`${heading} ${scope} ${meta.aliases||''}`),bodyTerms=terms(clean),counts=new Map();
      for(const t of bodyTerms)counts.set(t,(counts.get(t)||0)+1);
      // Termos do título são materialmente mais relevantes que repetições em texto longo.
      for(const t of headingTerms)counts.set(t,(counts.get(t)||0)+3);
      const normTitle=normalize(heading+' '+scope),normContent=normalize(clean);
      documents.push({id,domain,kind,title:heading,content:clean,source,meta,normTitle,normContent,headingTerms:new Set(headingTerms),counts,length:bodyTerms.length+headingTerms.length*3});
      for(const [t,count] of counts){if(!posting.has(t))posting.set(t,[]);posting.get(t).push([id,count]);}
      frequencies.push(bodyTerms.length+headingTerms.length*3);
    };
    for(const system of window.SYSTEMS||[])add('sistemas','sistema',system.name,docText(system),src('Abrir '+system.name,'#sistemas',{type:'system',id:system.id}));
    for(const role of window.ORGANIZATION?.roles||[]){
      add('estrutura','cargo',role.title,docText(role),src('Ver '+role.title,'#estrutura',{type:'role-summary',id:role.id}));
      for(const [i,person] of (role.occupants||[]).entries())add('estrutura','pessoa',person.name||role.title,docText({...person,cargo:role.title}),src('Ver '+(person.name||role.title),'#estrutura',{type:'role',id:role.id,occupantIndex:i}));
    }
    for(const r of window.AREA_RESPONSIBILITIES||[])add('responsabilidades','responsabilidade',r.title||r.name,docText(r),src('Abrir '+r.title,'#responsabilidades',{type:'responsibility',id:r.id}));
    for(const r of window.PROCESS_FLOW?.steps||[])add('processos','processo',r.title,docText(r),src('Abrir '+r.title,'#processos',{type:'process',id:r.id}));
    for(const [id,r] of Object.entries(window.SAP_FLOW_DETAILS||{}))add('fluxo-sap','sap','Fluxo SAP — '+r.title,docText(r),src('Fluxo SAP · '+r.title,'#fluxo-sap',{type:'sap',id}));
    for(const r of window.TRAINING_TOPICS||[])add('treinamentos','tema',r.title,`${r.description||''} ${r.orientation||''}`,sect('Ver trilha '+r.title,'treinamentos'),{topic:r.id,topicName:r.title});
    const topics=new Map((window.TRAINING_TOPICS||[]).map(t=>[t.id,t.title]));
    for(const f of window.PORTAL_TRAINING_FILES||[]){
      const link=src(f.name,safeLink(f.path));
      const topic=topics.get(f.topic)||f.topic;
      add('treinamentos','material',f.name,`${topic}. ${f.name}. ${f.kind==='video'?'Vídeo de treinamento.':''}`,link,{topic:f.topic,topicName:topic,format:f.kind});
      for(const [i,b] of (f.blocks||[]).entries()){
        const text=String(b.text||'').trim();if(!text)continue;
        const context=`${topic} · ${f.name} · ${b.location}`;
        add('treinamentos','trecho',context,text,src(f.name+' · '+b.location,safeLink(f.path)),{topic:f.topic,topicName:topic,file:f.name,location:b.location,format:f.kind,block:i});
      }
    }
    // Verified operational guidance from the currently published Portal, not from
    // assumed external records. Each excerpt links to its relevant UI section.
    const mesRows=window.MES_DATA?.records||[];
    const mesUnits=window.MES_DATA?.units||[];
    const mesCities=window.MES_GEOGRAPHY?.cities||[];
    const corteRows=mesRows.filter(r=>r.sector==='Corte e Dobra');
    const guidance=[
      ['mes','Fontes cartográficas do mapa MES','O bot\u00e3o Fontes do mapa, no canto inferior direito, exibe os links cartogr\u00e1ficos usados no desenho: OpenFreeMap (mapa vetorial), OpenStreetMap (dados de base), OpenMapTiles (esquema vetorial) e IBGE (refer\u00eancias dos limites estaduais). No mapa simplificado, o link cartogr\u00e1fico exibido \u00e9 o do IBGE. O painel permanece aberto em cliques internos e fecha ao sair com o cursor. A localiza\u00e7\u00e3o dos pins \u00e9 aproximada por cidade.','mes'],
      ['mes','Exportar invent\u00e1rio MES em Excel',`O bot\u00e3o Baixar Excel completo exporta ${mesRows.length} registros de m\u00e1quinas e postos, mesmo com filtros ativos. O arquivo inclui quatro abas: Invent\u00e1rio MES, Resumo unidades, Resumo setores e LEIA-ME. O invent\u00e1rio possui 11 colunas operacionais, de A a K, sem as colunas t\u00e9cnicas de ID e origem.`, 'mes'],
      ['mes','Navegar por cidades, f\u00e1bricas e setores',`A se\u00e7\u00e3o MES re\u00fane ${mesCities.length} cidades, ${mesUnits.length} unidades e ${mesRows.length} registros de m\u00e1quinas e postos. Os cart\u00f5es de cidades e f\u00e1bricas permitem selecionar o recorte; Explorar os setores da sele\u00e7\u00e3o expande a rela\u00e7\u00e3o das m\u00e1quinas. Os cinco filtros (Cidade, Unidade, Setor, Tipo e Apontamento) abrem suas listas abaixo do campo e permitem rolar a p\u00e1gina; o filtro de Setor mostra op\u00e7\u00f5es em MAI\u00daSCULAS. Os nomes de cidades, unidades, tipos e apontamentos s\u00e3o formatados para leitura. Explorar os setores utiliza a rolagem principal da p\u00e1gina. As abrevia\u00e7\u00f5es confirmadas s\u00e3o exibidas por extenso, sem alterar o dado bruto.`, 'mes'],
      ['mes','Encontrar máquina e centro de trabalho CT','Na aba MES, selecione a cidade, unidade e setor e use o campo Pesquisar com o codigo do centro de trabalho, a descricao, o grupo ou o nome do setor. A lista de maquinas e postos mostra o CT e abre os detalhes do registro ao clicar no codigo.', 'mes'],
      ['mes','Setor Corte e Dobra padronizado',`As variantes Corte Dobra, CORTE E DOBRA e Corte e dobra foram consolidadas sob o nome Corte e Dobra. O invent\u00e1rio possui ${corteRows.length} m\u00e1quinas e postos nesse setor, distribu\u00eddos em ${new Set(corteRows.map(r=>r.unit)).size} unidades. N\u00e3o se deve somar novamente essas variantes como setores diferentes.`, 'mes'],
      ['sistemas','Pesquisa na barra superior','A pesquisa global na barra superior localiza sistemas, pessoas, processos, responsabilidades, Fluxo SAP e temas de treinamento. O painel de resultados separa t\u00f3pico e conte\u00fado, com barra de rolagem interna; a p\u00e1gina n\u00e3o deve se deslocar durante a digita\u00e7\u00e3o. Clique em um resultado para navegar ao item.', 'sistemas'],
      ['sistemas','Assistente IA com recupera\u00e7\u00e3o local','O Assistente IA recupera informa\u00e7\u00f5es publicadas no Portal sobre sistemas, estrutura, responsabilidades, processos, Fluxo SAP, invent\u00e1rio MES e materiais de treinamento. A pesquisa utiliza \u00edndice lexical local e cita fontes naveg\u00e1veis; n\u00e3o gera textos com modelo de linguagem, n\u00e3o consulta uma API externa e n\u00e3o transcreve automaticamente os v\u00eddeos.', 'sistemas']
    ];
    for(const [domain,title,content,sectionId] of guidance){
      add(domain,'orientacao',title,content,sect('Consultar '+(sectionId==='mes'?'MES':'Sistemas'),sectionId));
    }
    const cityMap=new Map((window.MES_GEOGRAPHY?.cities||[]).map(c=>[c.id,c]));
    const units=new Map((window.MES_DATA?.units||[]).map(u=>[u.id,u]));
    for(const c of window.MES_GEOGRAPHY?.cities||[]){
      const rows=(window.MES_DATA?.records||[]).filter(r=>r.city===c.id);
      add('mes','cidade',cityLabel(c.name),`${cityLabel(c.name)} ${c.uf||''}. ${rows.length} máquinas e postos, ${new Set(rows.map(r=>r.unit)).size} unidades e ${new Set(rows.map(r=>r.sector)).size} setores.`,src('Ver '+cityLabel(c.name),'#mes',{type:'mes',city:c.id}),{aliases:c.name});
    }
    for(const u of window.MES_DATA?.units||[]){
      const rows=(window.MES_DATA?.records||[]).filter(r=>r.unit===u.id), c=cityMap.get(u.city);
      add('mes','unidade',unitLabel(u.name),`${cityLabel(c?.name||u.city)}. ${rows.length} máquinas e postos; setores: ${unique(rows.map(r=>sectorLabel(r.sector))).join(', ')}.`,src('Ver '+unitLabel(u.name),'#mes',{type:'mes',city:u.city,unit:u.id}),{aliases:u.name+' '+unique(rows.map(r=>r.sector)).join(' ')});
    }
    for(const r of window.MES_DATA?.records||[]){
      const expandedDescription=window.MES_LABELS?.description?.(r.description)||r.description;
      const sectorName=sectorLabel(r.sector);
      const u=units.get(r.unit),c=cityMap.get(r.city),pointing=pointingLabel(r.pointing)||'Não informado';
      const description=`CT ${r.ct||'sem código'}. ${expandedDescription||''}. Grupo de máquina: ${r.gm||'não informado'}. Cidade: ${cityLabel(c?.name||r.city)}. Unidade: ${unitLabel(u?.name)||'não informada'}. Setor: ${sectorName}. Grupo de setor: ${sectorLabel(r.sectorGroup)||'não informado'}. Tipo: ${typeLabel(r.type)||'não informado'}. Apontamento: ${pointing}.${r.shed?' Galpão / fábrica: '+r.shed+'.':''}`;
      add('mes','registro',`Centro ${r.ct||'pendente'} · ${expandedDescription}`,description,src('Ver CT '+(r.ct||r.id),'#mes',{type:'mes',city:r.city,unit:r.unit,sector:r.sector,record:r.id}),{record:r.id,aliases:[u?.name,r.sector,r.description,c?.name].filter(Boolean).join(' ')});
    }
    // Subtítulos e explicações residuais publicados na interface, que não estão em objetos.
    for(const section of ['sistemas','estrutura','responsabilidades','processos','mes','fluxo-sap','treinamentos','sobre-portal']){
      const root=document.getElementById(section);if(!root)continue;
      const seen=new Set();let count=0;
      for(const el of root.querySelectorAll('h1,h2,h3,h4,p,li')){
        if(el.closest('.mes-records-table,.mes-sector-list,.mes-city-grid,.mes-unit-cards,.training-extracted,.ai-assistant-panel'))continue;
        const content=el.textContent.trim().replace(/\s+/g,' ');
        if(content.length<36||content.length>720||seen.has(content))continue;
        seen.add(content);
        add(section==='sobre-portal'?'sistemas':section,'interface',`Portal · ${section}`,content,sect('Abrir '+section,section));
        if(++count>=140)break;
      }
    }
    const lengthTotal=frequencies.reduce((sum,x)=>sum+x,0);
    cache={documents,posting,avgLength:lengthTotal/Math.max(1,documents.length),termList:[...posting.keys()],stats:Object.freeze({documents:documents.length,terms:posting.size,sections:documents.reduce((acc,d)=>(acc[d.domain]=(acc[d.domain]||0)+1,acc),{}),trainingFiles:(window.PORTAL_TRAINING_FILES||[]).length,mesRecords:(window.MES_DATA?.records||[]).length,createdAt:new Date().toISOString()})};
    return cache;
  }
  function prepare(){return build().stats;}
  function domainHints(q){return Object.entries(sections).filter(([,pattern])=>pattern.test(q)).map(([key])=>key);}
  function excerpt(document,queryTerms,max=330){
    const content=document.content;
    if(content.length<=max)return content;
    // Maior cobertura de termos em uma janela; sem reordenar ou inventar palavras.
    const normText=normalize(content),termsList=unique(queryTerms.filter(t=>t.length>2));
    let position=0,best=-1;
    const boundaries=[0];for(const m of normText.matchAll(/[.!?;:]\s+/g)){if(m.index+1<normText.length)boundaries.push(m.index+1);}
    for(const start of boundaries.slice(0,150)){
      const windowText=normText.slice(start,start+max);
      const score=termsList.reduce((sum,t)=>sum+(windowText.includes(t)?1:0),0);
      if(score>best){best=score;position=start;}
      if(best>=termsList.length&&best>0)break;
    }
    const raw=content.slice(position,position+max).trim();return (position?'…':'')+raw+(position+max<content.length?'…':'');
  }
  function rerank(query,options={}){
    const {documents,posting,avgLength,termList}=build();
    const q=normalize(query),queryTokens=unique(terms(query));
    if(!queryTokens.length)return [];
    const hints=options.domain?[options.domain]:domainHints(q);
    const matches=new Map(),coverage=new Map(),priority=new Set(queryTokens);
    // Weighted lexical and synonym matches. Synonyms cannot by themselves satisfy full coverage.
    const lookups=new Map();
    for(const t of queryTokens){lookups.set(t,1);for(const alias of synonymMap.get(t)||[])if(!priority.has(alias))lookups.set(alias,Math.max(lookups.get(alias)||0,.28));}
    for(const [t,weight] of lookups){
      let plist=posting.get(t)||[];
      if(!plist.length&&weight===1&&t.length>3){
        // Lightweight prefix matching for flexões raras, com limite de expansão.
        const alike=termList.filter(x=>x.length>3&&(x.startsWith(t)||t.startsWith(x))).slice(0,12);
        plist=alike.flatMap(x=>posting.get(x)||[]);
      }
      if(!plist.length)continue;
      const idf=Math.log(1+(documents.length-plist.length+.5)/(plist.length+.5));
      for(const [id,freq] of plist){
        const doc=documents[id];
        if(options.domain&&doc.domain!==options.domain)continue;
        if(options.topic&&doc.meta.topic!==options.topic)continue;
        const k1=1.3,b=.68,score=idf*(freq*(k1+1))/(freq+k1*(1-b+b*doc.length/avgLength));
        matches.set(id,(matches.get(id)||0)+weight*score);
        if(weight===1){if(!coverage.has(id))coverage.set(id,new Set());coverage.get(id).add(t);}
      }
    }
    const numeric=options.max||8;
    return [...matches.entries()].map(([id,value])=>{
      const d=documents[id],matched=coverage.get(id)||new Set(),cover=matched.size/queryTokens.length;
      if(matched.size===0||cover<(queryTokens.length>=4?.32:queryTokens.length===3?.34:.5))return null;
      const hintBoost=hints.includes(d.domain)?2:0;
      const titleMatch=queryTokens.filter(t=>d.headingTerms.has(t)).length;
      const exact=q.length>4&&d.normTitle.includes(q)?13:0;
      const location=(d.meta.location||'').toLowerCase();
      const how=procedural.test(q)&&d.domain==='treinamentos';
      const procBoost=how&&(d.meta.format==='instruction'?2:d.meta.format==='presentation'?1:0);
      const assessmentPenalty=!/avaliac|exercicio|questionario|prova/.test(q)&&/avalia|exercicio|questionario|prova/.test(normalize(d.meta.file||''))?-5:0;
      const statusPenalty=d.kind==='interface'?-3:0;
      const score=value+4*cover+hintBoost+titleMatch*2+exact+procBoost+statusPenalty+assessmentPenalty;
      return {...d,score,coverage:cover,matched:[...matched],source:d.source,location};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||b.coverage-a.coverage).slice(0,Math.max(12,numeric*5));
  }
  function retrieve(query,options={}){
    const sorted=rerank(query,options),top=options.max||4,chosen=[],seen=new Set(),perFile=new Map();
    for(const item of sorted){
      const textKey=normalize(item.content).slice(0,150),file=item.meta.file||item.title;
      if(seen.has(textKey))continue;
      if(item.kind==='trecho'&&(perFile.get(file)||0)>=3)continue;
      seen.add(textKey);perFile.set(file,(perFile.get(file)||0)+1);
      chosen.push(item);if(chosen.length===top)break;
    }
    return chosen;
  }
  function answer(query,options={}){
    const original=String(query||'').trim();if(!original)return null;
    const matched=retrieve(original,options);if(!matched.length)return null;
    const qTokens=terms(original);
    if(matched[0].coverage<(qTokens.length<=2?.5:.34))return null;
    // O resumo cita TRECHOS LITERAIS (sem alucinar passos ou dados não publicados).
    const body=matched.slice(0,options.max||4).map((r,i)=>{
      const location=r.meta.location?' · '+r.meta.location:'';
      const fragment=excerpt(r,qTokens,r.kind==='trecho'?360:285);
      return `${i+1}. ${r.kind==='registro'?'Inventário MES: ':''}${r.title}${location&&r.title.endsWith(location)?'':location}\n${fragment}`;
    }).join('\n\n');
    const found=matched.length===1?'Localizei uma referência no conteúdo publicado:':'Localizei estas referências no conteúdo publicado:';
    const refs=[];const links=new Set();
    for(const r of matched){
      const source=r.source;if(!source?.label)continue;
      const key=source.href+'|'+JSON.stringify(source.action||{});
      if(!links.has(key)){links.add(key);refs.push(source);} if(refs.length===5)break;
    }
    return {answer:`${found}\n\n${body}\n\nAs informações acima são extraídas das fontes do Portal. Use as referências para conferir o contexto completo.`,sources:refs,mode:'extrativo',coverage:matched[0].coverage};
  }
  // Montagem sob demanda: evita bloquear a interface MES nos quadros iniciais.
  // A primeira consulta prepara o corpus uma unica vez; as seguintes reutilizam o indice.
  window.PORTAL_RAG={prepare,retrieve,answer,version:'98.28',get stats(){return cache?.stats||null;}};
})();
