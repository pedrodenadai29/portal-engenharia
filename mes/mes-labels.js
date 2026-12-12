/* MES V98.28 - consistent presentation labels; raw MES records are unchanged. */
(() => {
  'use strict';
  const smallWords=new Set(['a','as','o','os','e','de','da','do','das','dos','em','na','no','nas','nos','para','com','por']);
  const acronymWords=new Set(['ICEC','MES','SAP','CT','PP','PCP','CNC','RFID','SR','FG','CS','TEEP','S4','II','III','IV','VI']);
  function title(value){
    const lower=String(value??'').toLocaleLowerCase('pt-BR');
    let first=true;
    return lower.replace(/[a-z\u00c0-\u00ff]+/gi,word=>{
      const upper=word.toLocaleUpperCase('pt-BR');
      const result=(!first&&smallWords.has(word))?word:acronymWords.has(upper)?upper:word[0].toLocaleUpperCase('pt-BR')+word.slice(1);
      first=false;
      return result;
    });
  }
  // Only terms with stable meaning in the MES inventory are expanded. Product-family codes
  // (SR, FG, CS, ISOL, RB, SK and similar) are left intact until validated by the user.
  const expansions=[
    [/(?<![\p{L}\p{N}])ACAB\.?\s*\/\s*BORR\.?(?![\p{L}\p{N}])/giu,'ACABAMENTO/BORRACHARIA'],
    [/(?<![\p{L}\p{N}])ACAB\.?(?![\p{L}\p{N}])/giu,'ACABAMENTO'],
    [/(?<![\p{L}\p{N}])BORR\.?(?![\p{L}\p{N}])/giu,'BORRACHARIA'],
    [/(?<![\p{L}\p{N}])HIDRA?\.?(?![\p{L}\p{N}])/giu,'HIDR\u00c1ULICA'],
    [/(?<![\p{L}\p{N}])MONT\.?(?![\p{L}\p{N}])/giu,'MONTAGEM'],
    [/(?<![\p{L}\p{N}])M[A\u00c1]QS\.?(?![\p{L}\p{N}])/giu,'M\u00c1QUINAS'],
    [/(?<![\p{L}\p{N}])M[A\u00c1]Q\.?(?![\p{L}\p{N}])/giu,'M\u00c1QUINA'],
    [/(?<![\p{L}\p{N}])P\u00c7S?\.?(?![\p{L}\p{N}])/giu,'PE\u00c7AS'],
    [/(?<![\p{L}\p{N}])COMP\.?(?![\p{L}\p{N}])/giu,'COMPONENTES'],
    [/(?<![\p{L}\p{N}])CONJ\.?(?![\p{L}\p{N}])/giu,'CONJUNTOS'],
    [/(?<![\p{L}\p{N}])CJ\.?(?![\p{L}\p{N}])/giu,'CONJUNTO'],
    [/(?<![\p{L}\p{N}])ALM\.?(?![\p{L}\p{N}])/giu,'ALMOXARIFADO'],
    [/(?<![\p{L}\p{N}])ACESS?\.?(?![\p{L}\p{N}])/giu,'ACESS\u00d3RIOS'],
    [/(?<![\p{L}\p{N}])EL\u00c9T?\.?(?![\p{L}\p{N}])/giu,'EL\u00c9TRICA'],
    [/(?<![\p{L}\p{N}])MOD\.?(?![\p{L}\p{N}])/giu,'MODELO'],
    [/(?<![\p{L}\p{N}])DOBR\.?(?![\p{L}\p{N}])/giu,'DOBRADEIRA'],
    [/(?<![\p{L}\p{N}])TQ\.?(?![\p{L}\p{N}])/giu,'TANQUE']
  ];
  function expand(value){
    let output=String(value??'');
    for(const [pattern,replacement] of expansions)output=output.replace(pattern,replacement);
    return output
      .replace(/\bPRE[\s-]+MONTAGEM\b/giu,'PR\u00c9-MONTAGEM')
      .replace(/\bRAPIDA\b/giu,'R\u00c1PIDA')
      .replace(/\bAGRICOLAS\b/giu,'AGR\u00cdCOLAS')
      .replace(/\bALUMINIO\b/giu,'ALUM\u00cdNIO')
      .replace(/\bELETROSTATICA\b/giu,'ELETROST\u00c1TICA')
      .replace(/\bHIDROSTATICO\b/giu,'HIDROST\u00c1TICO')
      .replace(/\bCONFERENCIA\b/giu,'CONFER\u00caNCIA')
      .replace(/\bCAMPONENTES\b/giu,'COMPONENTES');
  }
  function sector(value){
    const clean=String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim().replace(/\s+/g,' ');
    if(clean==='corte dobra'||clean==='corte e dobra')return 'Corte e Dobra';
    return title(expand(value));
  }
  window.MES_LABELS=Object.freeze({unit:title,sector,city:title,type:title,pointing:value=>String(value??'').trim().toLocaleLowerCase('pt-BR')==='semi.auto'?'Semi-automático':title(value),description:expand});
})();
