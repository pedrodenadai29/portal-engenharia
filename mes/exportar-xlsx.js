/* MES V98.25 - área visível restrita aos registros, nomes consistentes e fonte do Portal. */
(() => {
  'use strict';
  const encoder = new TextEncoder();
  const bytes = text => encoder.encode(String(text));
  const xml = value => String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const col = num => { let value = ''; while (num) { value = String.fromCharCode(65 + (num - 1) % 26) + value; num = Math.floor((num - 1) / 26); } return value; };
  const fmt = n => Number(n).toLocaleString('pt-BR');
  const unitLabel = value => window.MES_LABELS?.unit(value) ?? value;
  const sectorLabel = value => window.MES_LABELS?.sector(value) ?? value;
  const label = value => String(value || '').toLowerCase().trim() === 'semi.auto' ? 'Semi-automático' : (value || 'Não informado');
  const STRIPED = [4,5], NUMERIC = [6,7], CAUTION = [8,9];
  const cell = (value, row, column, style, numeric=false) => {
    const ref=col(column)+row, base=` r="${ref}" s="${style}"`;
    if (value === null || value === undefined || value === '') return `<c${base}/>`;
    if (numeric && typeof value === 'number' && Number.isFinite(value)) return `<c${base}><v>${value}</v></c>`;
    // Todas as identificações (inclusive CT numérico e códigos com zeros) ficam como TEXTO.
    return `<c${base} t="inlineStr"><is><t xml:space="preserve">${xml(value)}</t></is></c>`;
  };
  function worksheet({title,subtitle,note,columns,rows,widths,numberColumns=[],percentColumns=[],caution=false,filter=true,sectionRows=[]}) {
    const count=columns.length, last=col(count), ncols=new Set(numberColumns),pcols=new Set(percentColumns),sectionIndices=new Set(sectionRows);
    const intro=[
      `<row r="1" ht="39" customHeight="1">${cell(title,1,1,2)}</row>`,
      `<row r="2" ht="27" customHeight="1">${cell(subtitle,2,1,3)}</row>`,
      `<row r="3" ht="31" customHeight="1">${cell(note,3,1,caution?11:10)}</row>`,
      `<row r="4" ht="5" customHeight="1">${cell('',4,1,12)}</row>`,
      `<row r="5" ht="36" customHeight="1">${columns.map((h,i)=>cell(h,5,i+1,1)).join('')}</row>`
    ];
    const data=rows.map((entry,i)=>{
      const line=i+6, odd=i%2, section=sectionIndices.has(i), ht=section?30:22;
      return `<row r="${line}" ht="${ht}" customHeight="1">${entry.map((value,j)=>cell(value,line,j+1,section?12:(pcols.has(j)?[13,14]:ncols.has(j)?NUMERIC:caution?CAUTION:STRIPED)[odd],!section&&(ncols.has(j)||pcols.has(j)))).join('')}</row>`;
    });
    const wide=widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${Math.max(9,Math.min(85,w))}" customWidth="1"/>`).join('')+`<col min="${count+1}" max="16384" hidden="1"/>`;
    const merged=[`A1:${last}1`,`A2:${last}2`,`A3:${last}3`,`A4:${last}4`,...sectionRows.map(i=>`A${i+6}:${last}${i+6}`)];
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${last}${rows.length+5}"/>`+
    `<sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="5" topLeftCell="A6" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A6" sqref="A6"/></sheetView></sheetViews>`+
    `<sheetFormatPr defaultRowHeight="20" zeroHeight="1"/><cols>${wide}</cols><sheetData>${intro.join('')}${data.join('')}</sheetData>`+
    // Ordem SpreadsheetML/OOXML: autoFilter deve aparecer ANTES de mergeCells.
    // O inverso passava em parsers XML tolerantes, mas fazia o Excel reparar as cinco abas.
    (filter?`<autoFilter ref="A5:${last}${Math.max(rows.length+5,6)}"/>`:'')+
    `<mergeCells count="${merged.length}">${merged.map(ref=>`<mergeCell ref="${ref}"/>`).join('')}</mergeCells>`+
    `<pageMargins left="0.35" right="0.35" top="0.65" bottom="0.65" header="0.2" footer="0.2"/>`+
    `</worksheet>`;
  }
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
    `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`+
    `<fonts count="6">`+
    `<font><sz val="10"/><name val="Aptos"/><color rgb="FF233B4C"/></font>`+
    `<font><b/><sz val="10"/><name val="Aptos"/><color rgb="FFFFFFFF"/></font>`+
    `<font><b/><sz val="17"/><name val="Aptos Display"/><color rgb="FFFFFFFF"/></font>`+
    `<font><sz val="10"/><name val="Aptos"/><color rgb="FF456476"/></font>`+
    `<font><sz val="10"/><name val="Aptos"/><color rgb="FF14724C"/></font>`+
    `<font><sz val="10"/><name val="Aptos"/><color rgb="FFA45A22"/></font>`+
    `</fonts><fills count="8">`+
    `<fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FF18394F"/><bgColor indexed="64"/></patternFill></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FFE8F0F5"/><bgColor indexed="64"/></patternFill></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/><bgColor indexed="64"/></patternFill></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FFF5F9FC"/><bgColor indexed="64"/></patternFill></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FFE3000F"/><bgColor indexed="64"/></patternFill></fill>`+
    `<fill><patternFill patternType="solid"><fgColor rgb="FFFFF2E8"/><bgColor indexed="64"/></patternFill></fill>`+
    `</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>`+
    `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>`+
    `<cellXfs count="15">`+
    `<xf numFmtId="0" fontId="0" fillId="4" borderId="0" xfId="0"/>`+
    `<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>`+
    `<xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="0" fontId="3" fillId="3" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="0" fontId="4" fillId="4" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="0" fontId="4" fillId="5" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="3" fontId="0" fillId="4" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>`+
    `<xf numFmtId="3" fontId="0" fillId="5" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>`+
    `<xf numFmtId="0" fontId="5" fillId="4" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="0" fontId="5" fillId="5" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf>`+
    `<xf numFmtId="0" fontId="3" fillId="3" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>`+
    `<xf numFmtId="0" fontId="5" fillId="7" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>`+
    `<xf numFmtId="0" fontId="1" fillId="6" borderId="0" xfId="0"/>`+
    `<xf numFmtId="10" fontId="0" fillId="4" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>`+
    `<xf numFmtId="10" fontId="0" fillId="5" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>`+
    `</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>`+
    `</styleSheet>`;
  const crcTable=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
  const crc32=buffer=>{let c=0xffffffff;for(const b of buffer)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
  const write16=(v,i,n)=>new DataView(v.buffer,v.byteOffset,v.byteLength).setUint16(i,n,true);
  const write32=(v,i,n)=>new DataView(v.buffer,v.byteOffset,v.byteLength).setUint32(i,n>>>0,true);
  function zip(entries){
    let offset=0; const local=[],central=[];
    for(const [name,data] of entries){
      const path=bytes(name),content=bytes(data),checksum=crc32(content);
      const header=new Uint8Array(30+path.length+content.length);
      write32(header,0,0x04034b50);write16(header,4,20);write16(header,6,0x0800);write16(header,8,0);
      write32(header,14,checksum);write32(header,18,content.length);write32(header,22,content.length);write16(header,26,path.length);
      header.set(path,30);header.set(content,30+path.length);local.push(header);
      const dir=new Uint8Array(46+path.length);
      write32(dir,0,0x02014b50);write16(dir,4,20);write16(dir,6,20);write16(dir,8,0x0800);
      write32(dir,16,checksum);write32(dir,20,content.length);write32(dir,24,content.length);write16(dir,28,path.length);
      write32(dir,42,offset);dir.set(path,46);central.push(dir);offset+=header.length;
    }
    const centralLength=central.reduce((s,a)=>s+a.length,0),footer=new Uint8Array(22);
    write32(footer,0,0x06054b50);write16(footer,8,entries.length);write16(footer,10,entries.length);
    write32(footer,12,centralLength);write32(footer,16,offset);
    return new Blob([...local,...central,footer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  function build(data=window.MES_DATA,geo=window.MES_GEOGRAPHY){
    if(!data || !Array.isArray(data.records) || !Array.isArray(data.units))throw Error('Dados MES não disponíveis para exportação.');
    const geoCities=new Map((geo?.cities||[]).map(c=>[c.id,c]));
    const units=new Map(data.units.map(u=>[u.id,u]));
    const cities=new Map(data.records.map(r=>[r.city,r.city]));
    const cityName=id=>geoCities.get(id)?.name||String(id||'Não informado');
    const uf=id=>geoCities.get(id)?.uf||'';
    const unitName=id=>unitLabel(units.get(id)?.name||'Unidade não informada');
    const today=new Date(),stamp=today.toLocaleString('pt-BR');
    const tagline=`Inventário operacional · ${fmt(data.records.length)} máquinas e postos · ${fmt(data.units.length)} unidades`;
    const provenance=`Base: inventário MES publicado no Portal da Engenharia · Exportado em: ${stamp} · Códigos preservados como texto`;
    const ordered=[...data.records].sort((a,b)=>cityName(a.city).localeCompare(cityName(b.city),'pt-BR')||unitName(a.unit).localeCompare(unitName(b.unit),'pt-BR')||a.sector.localeCompare(b.sector,'pt-BR')||String(a.ct).localeCompare(String(b.ct),'pt-BR'));
    const inventory=ordered.map(r=>[r.ct||'',r.gm||'',r.description||'',cityName(r.city),uf(r.city),unitName(r.unit),sectorLabel(r.sector||''),r.sectorGroup||'',r.type||'Não informado',label(r.pointing),r.shed||'']);
    const groups=new Map();
    for(const r of data.records){
      const k=`${r.city}\u001f${r.unit}\u001f${r.sector}`;
      if(!groups.has(k))groups.set(k,{city:r.city,unit:r.unit,sector:r.sector,rows:[]});groups.get(k).rows.push(r);
    }
    const sectorSummary=[...groups.values()].sort((a,b)=>cityName(a.city).localeCompare(cityName(b.city),'pt-BR')||unitName(a.unit).localeCompare(unitName(b.unit),'pt-BR')||a.sector.localeCompare(b.sector,'pt-BR')).map(g=>{
      const r=g.rows;
      return [cityName(g.city),uf(g.city),unitName(g.unit),sectorLabel(g.sector),r.length,r.filter(x=>x.type==='Máquina').length,r.filter(x=>x.type==='Manual').length,r.filter(x=>!x.type).length,r.filter(x=>x.pointing==='Semi.auto').length,r.filter(x=>x.pointing==='Auto').length,r.filter(x=>x.pointing==='Ronda').length,r.filter(x=>x.pointing==='Operador').length,r.filter(x=>!['Semi.auto','Auto','Ronda','Operador'].includes(x.pointing)).length];
    });
    const unitSummary=[...data.units].sort((a,b)=>cityName(a.city).localeCompare(cityName(b.city),'pt-BR')||a.name.localeCompare(b.name,'pt-BR')).map(u=>{
      const rows=data.records.filter(r=>r.unit===u.id);
      return [cityName(u.city),uf(u.city),u.name,rows.length,new Set(rows.map(r=>r.sector)).size,rows.filter(r=>r.type==='Máquina').length,rows.filter(r=>r.type==='Manual').length,rows.filter(r=>!r.type).length,rows.filter(r=>r.pointing==='Semi.auto').length,rows.filter(r=>r.pointing==='Auto').length,rows.filter(r=>r.pointing==='Ronda').length,rows.filter(r=>r.pointing==='Operador').length,rows.filter(r=>!['Semi.auto','Auto','Ronda','Operador'].includes(r.pointing)).length];
    });
    // O exportador apresenta somente campos operacionais. IDs e referência de origem
    // continuam preservados em MES_DATA para integridade interna do Portal.
    const guide=[
      ['01  ·  INFORMAÇÕES GERAIS',''],
      ['Finalidade','Consulta do inventário de máquinas e postos apresentado na aba MES do Portal da Engenharia.'],
      ['Base consultada','Inventário de máquinas e postos publicado na aba MES do Portal da Engenharia.'],
      ['Importação da base',data.importedAt?new Date(data.importedAt).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}):'Não informada'],
      ['Exportado em',stamp],
      ['Quantidade de máquinas e postos',data.records.length],
      ['Unidades industriais',data.units.length],
      ['Cidades',cities.size],
      ['02  ·  ORGANIZAÇÃO DAS ABAS',''],
      ['Inventário MES','Relação de máquinas e postos, com centro de trabalho, grupo, descrição, cidade, unidade, setor, tipo, apontamento e galpão/fábrica.'],
      ['Resumo unidades','Quantidade de máquinas e postos por unidade e classificações operacionais.'],
      ['Resumo setores','Quantidade de máquinas e postos por unidade e setor. Setores com o mesmo nome, mas em unidades diferentes, são contabilizados separadamente.'],
      ['Abrangência','O arquivo sempre contém o inventário completo do Portal, independentemente dos filtros selecionados na tela.'],
      ['03  ·  COMO ATUALIZAR O INVENTÁRIO',''],
      ['Aba para edição','Edite somente o Inventário MES. As abas de resumo e este guia são informativos.'],
      ['Alterar um registro','Atualize os campos necessários na linha correspondente, preservando centro de trabalho, unidade e demais identificadores sempre que não forem objeto da mudança.'],
      ['Adicionar uma máquina ou posto','Acrescente uma linha completa ao Inventário MES, com os códigos e dados operacionais conhecidos.'],
      ['Remover uma máquina ou posto','Exclua a linha do Inventário MES. A exclusão no Portal dependerá de validação na próxima atualização.'],
      ['Enviar a planilha','Envie o arquivo com todas as linhas do inventário, e não apenas um conjunto filtrado. A ausência de uma linha em um recorte não comprova exclusão.'],
      ['Identificação dos registros','Os campos técnicos de ID e origem não aparecem no Excel. A comparação usará centros de trabalho, unidades e demais atributos; duplicidades e casos ambíguos exigem conferência manual.'],
      ['Preservação dos códigos','Mantenha centros de trabalho e grupos de máquina como texto, inclusive zeros à esquerda.'],
      ['Publicar alterações','Editar o Excel não modifica o Portal automaticamente. A atualização exige comparação, validação e entrega de uma nova versão do sistema.'],
      ['04  ·  NOTAS SOBRE OS DADOS',''],
      ['Apontamento semi-automático','A indicação "Semi-automático" é a apresentação padronizada do valor de origem "Semi.auto".'],
      ['Informações ausentes','Campos não preenchidos permanecem sem informação; o exportador não presume dados. Nos resumos, Apont.: outros / sem informação inclui registros sem apontamento e classificações não previstas nas quatro categorias principais.'],
      ['Histórico de implantação','Informações históricas de implantação não fazem parte desta exportação e permanecem preservadas na base interna do Portal.'],
      ['Padronização de setores','Corte e Dobra é a denominação única adotada para esse setor; os registros foram consolidados sem exclusão ou duplicação.']
    ];
    const documents=[
      {name:'Inventário MES',xml:worksheet({title:'INVENTÁRIO MES | MÁQUINAS E POSTOS',subtitle:tagline,note:provenance,columns:['Centro de trabalho','Grupo de máquina','Descrição da máquina / posto','Cidade','UF','Unidade','Setor','Grupo de setor','Tipo CT','Apontamento','Galpão / fábrica'],rows:inventory,widths:[22,25,56,28,8,38,40,35,24,24,28]})},
      {name:'Resumo unidades',xml:worksheet({title:'MES | RESUMO POR UNIDADE',subtitle:tagline,note:'Contagem dos registros operacionais publicados. Campos não informados são contabilizados separadamente.',columns:['Cidade','UF','Unidade','Máquinas e postos','Setores','Tipo: máquina','Tipo: manual','Tipo: não informado','Apont.: semi-automático','Apont.: automático','Apont.: ronda','Apont.: operador','Apont.: outros / sem informação'],rows:unitSummary,widths:[26,8,38,22,14,18,18,23,27,24,18,20,29],numberColumns:[3,4,5,6,7,8,9,10,11,12]})},
      {name:'Resumo setores',xml:worksheet({title:'MES | RESUMO POR SETOR',subtitle:`${fmt(groups.size)} combinações de unidade e setor`,note:'Agrupamento por unidade e setor, sem combinar setores de unidades diferentes.',columns:['Cidade','UF','Unidade','Setor','Máquinas e postos','Tipo: máquina','Tipo: manual','Tipo: não informado','Apont.: semi-automático','Apont.: automático','Apont.: ronda','Apont.: operador','Apont.: outros / sem informação'],rows:sectorSummary,widths:[26,8,39,42,22,18,18,23,27,24,18,20,29],numberColumns:[4,5,6,7,8,9,10,11,12]})},
      {name:'LEIA-ME',xml:worksheet({title:'FACCHINI | GUIA DO INVENTÁRIO MES',subtitle:'Orientações de leitura e atualização da planilha de máquinas e postos',note:'Para propor alterações no Portal, edite o Inventário MES e envie o arquivo completo para validação.',columns:['Tópico','Informações e orientações'],rows:guide,widths:[43,85],numberColumns:[5,6,7],filter:false,sectionRows:[0,8,13,22]})}
    ];
    const contentTypes=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>${documents.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`;
    const workbook=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${documents.map((d,i)=>`<sheet name="${xml(d.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
    const rel=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${documents.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${documents.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
    const entries=[
      ['[Content_Types].xml',contentTypes],['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>'],
      ['docProps/core.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:creator>Portal da Engenharia de Processos</dc:creator><dc:title>Inventário MES - máquinas e postos</dc:title><dcterms:created xsi:type="dcterms:W3CDTF">${today.toISOString()}</dcterms:created></cp:coreProperties>`],
      ['docProps/app.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Portal da Engenharia de Processos</Application></Properties>`],
      ['xl/workbook.xml',workbook],['xl/_rels/workbook.xml.rels',rel],['xl/styles.xml',styles],
      ...documents.map((d,i)=>[`xl/worksheets/sheet${i+1}.xml`,d.xml])
    ];
    return {blob:zip(entries),filename:`FACCHINI_Inventario_MES_${today.toISOString().slice(0,10)}.xlsx`,rows:data.records.length,sheets:documents.length};
  }
  function exportAll(){
    const {blob,filename}=build(),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  window.MES_EXPORT_XLSX={build,exportAll,version:'98.25'};
})();
