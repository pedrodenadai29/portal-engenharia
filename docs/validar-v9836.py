"""Regressao V98.36: navegacao pin->detalhe e visores simultaneos por setor."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,base64,re,hashlib
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs'/'saida-testes-v9836';OUT.mkdir(exist_ok=True)
source=(ROOT/'docs'/'validar-v9830.py').read_text(encoding='utf-8')
exec(source[source.index('def prepare(page):'):source.index('with sync_playwright()')])
checks=[]
def check(label,passed,detail=None):
    passed=bool(passed);checks.append({'label':label,'passed':passed,'detail':detail})
    print(('PASS' if passed else 'FAIL')+' | '+label+(f' => {detail}' if not passed else ''),flush=True)
    if not passed:raise AssertionError(label+': '+str(detail))
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
    page=browser.new_page(viewport={'width':1500,'height':900},reduced_motion='no-preference',accept_downloads=True)
    page.set_default_timeout(15000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    prepare(page)
    check('Dados MES: 1.385 registros',page.evaluate('MES_DATA.records.length===1385'))
    check('13 unidades preservadas',page.evaluate('MES_DATA.units.length===13'))
    check('Corte e Dobra consolidado (220)',page.evaluate("MES_DATA.records.filter(r=>r.sector==='Corte e Dobra').length===220"))
    check('Mapa com marcadores renderizados',page.locator('.leaflet-marker-icon').count()>=4)
    # Full navigation through a real marker -> floating factory menu -> factory button.
    page.evaluate("()=>{window.__scrollLog=[];const old=window.scrollTo.bind(window);window.scrollTo=(...args)=>{window.__scrollLog.push(args[0]);return old(...args)}}")
    page.locator('.mes-map-card').scroll_into_view_if_needed()
    page.locator('.leaflet-marker-icon').first.click()
    page.wait_for_function("!document.querySelector('.mes-place-panel').hidden")
    check('Pin abre lista real de fabricas',page.locator('.mes-place-panel .mes-place-unit').count()>=1)
    # Link click: test the real onUnit callback, normal motion preference.
    page.locator('.mes-place-panel .mes-place-unit').first.click()
    page.wait_for_timeout(180)
    firstNav=page.evaluate("()=>({calls:window.__scrollLog.slice(-2),top:document.getElementById('mesDetail').getBoundingClientRect().top,head:document.querySelector('.topbar').getBoundingClientRect().height,visible:!document.getElementById('mesDetail').hidden,selected:document.getElementById('mesDetailTitle').innerText,scroll:scrollY})")
    check('Mapa leva ao detalhamento da fabrica',firstNav['visible'] and firstNav['selected']!='Todos os centros de trabalho',firstNav)
    check('Navegacao do pin nao inicia animacao longa',firstNav['calls'] and firstNav['calls'][-1]['behavior']=='instant',firstNav)
    check('Posicao final abaixo do cabecalho sem atraso',abs(firstNav['top']-firstNav['head']-16)<20,firstNav)
    # Use the factory with 759 records to stress the sector listing.
    page.evaluate("()=>{const c=document.querySelector('#mesCity');c.value='votuporanga';c.dispatchEvent(new Event('change',{bubbles:true}));const u=document.querySelector('#mesUnit');u.value='u13';u.dispatchEvent(new Event('change',{bubbles:true}));}")
    page.locator('.mes-sectors-panel>summary').click()
    page.wait_for_function('document.querySelectorAll(".mes-sector-group").length===37')
    check('37 setores montados na unidade u13',page.locator('.mes-sector-group').count()==37)
    c=page.locator('.mes-sector-group').nth(4)
    d=page.locator('.mes-sector-group').nth(5)
    check('Dois setores distintos disponiveis',c.count()==1 and d.count()==1)
    c.locator('.mes-sector-trigger').click()
    cfirst=c.locator('.mes-sector-viewer')
    check('Primeiro setor abre dentro da linha',cfirst.is_visible() and cfirst.evaluate('e=>getComputedStyle(e).position')=='relative')
    firstId=cfirst.get_attribute('id')
    check('Primeiro tem identificador ARIA proprio',c.locator('.mes-sector-trigger').get_attribute('aria-controls')==firstId)
    d.locator('.mes-sector-trigger').click()
    check('Abrir segundo nao fecha primeiro',cfirst.is_visible() and d.locator('.mes-sector-viewer').is_visible())
    check('Dois gatilhos permanecem ativos',c.locator('.mes-sector-trigger').get_attribute('aria-expanded')=='true' and d.locator('.mes-sector-trigger').get_attribute('aria-expanded')=='true')
    check('Indicador mostra dois setores',page.locator('#mesSectorOpenInfo').inner_text()=='2 setores em exibição')
    check('Dois visores tem IDs distintos',firstId!=d.locator('.mes-sector-viewer').get_attribute('id'))
    check('Cada setor tem 8 cartoes no desktop',c.locator('.mes-sector-viewer-machine').count()==8 and d.locator('.mes-sector-viewer-machine').count()==8)
    a=d.locator('.mes-sector-viewer-page').inner_text()
    c.locator('button[data-sector-page="1"]').click()
    check('Paginacao do primeiro eh independente',c.locator('.mes-sector-viewer-page').inner_text().startswith('2 / ') and d.locator('.mes-sector-viewer-page').inner_text()==a)
    # Click outside -> both remain open. User asked for manual closing only.
    page.locator('#mesSelectionStats').click()
    check('Clique fora preserva setores abertos',cfirst.is_visible() and d.locator('.mes-sector-viewer').is_visible())
    d.locator('.mes-sector-trigger').click()
    check('Fechar segundo nao recolhe primeiro',cfirst.is_visible() and d.locator('.mes-sector-trigger').get_attribute('aria-expanded')=='false')
    check('Indicador decresce para um',page.locator('#mesSectorOpenInfo').inner_text()=='1 setor em exibição')
    d.locator('.mes-sector-trigger').click()
    check('Reabrir segundo preserva primeiro',cfirst.is_visible() and d.locator('.mes-sector-viewer').is_visible())
    check('Pagina individual do primeiro mantida',c.locator('.mes-sector-viewer-page').inner_text().startswith('2 / '))
    # machine detail from the opened list
    d.locator('.mes-sector-viewer-machine').first.click()
    check('Detalhe de maquina abre sem fechar listas',page.locator('#mesRecordDialog').evaluate('e=>e.open'))
    page.locator('#mesCloseDialog').click()
    check('Listas persistem ao fechar detalhe',cfirst.is_visible() and d.locator('.mes-sector-viewer').is_visible())
    page.keyboard.press('Escape')
    check('Escape fecha somente o ultimo visor',cfirst.is_visible() and not d.locator('.mes-sector-viewer').is_visible())
    # check the very large sector while another stays open
    heavy=page.locator('.mes-sector-group[data-sector="USINAGEM 1"]')
    heavy.locator('.mes-sector-trigger').click()
    check('USINAGEM 1 carrega no maximo 8 cartoes',heavy.locator('.mes-sector-viewer-machine').count()==8 and '195' in heavy.locator('.mes-sector-viewer-meta').inner_text())
    check('Setor anterior continua aberto com USINAGEM 1',cfirst.is_visible())
    # screenshots and responsive behavior
    page.screenshot(path=str(OUT/'multiplos-setores-desktop.png'))
    for w,expected in [(980,6),(390,4)]:
        page.set_viewport_size({'width':w,'height':860});page.wait_for_timeout(120)
        check(f'Viewer em {w}px usa {expected} cartoes',heavy.locator('.mes-sector-viewer-machine').count()==expected)
        check(f'Em {w}px permanece independente',cfirst.is_visible() and heavy.locator('.mes-sector-viewer').is_visible())
        if w==390:
            heavy.locator('.mes-sector-trigger').scroll_into_view_if_needed()
            page.wait_for_timeout(200)
            page.screenshot(path=str(OUT/'multiplos-setores-mobile.png'))
    # Escape picks the most recently reopened visor, not simply DOM order.
    c.locator('.mes-sector-trigger').click()
    c.locator('.mes-sector-trigger').click()
    page.keyboard.press('Escape')
    check('Escape prioriza o ultimo setor reaberto',not cfirst.is_visible() and heavy.locator('.mes-sector-viewer').is_visible())
    # invalidating scope invalidates all open panels; unrelated data remains unchanged
    page.evaluate("()=>{document.querySelector('#mesQuery').value='inexistente_de_teste';document.querySelector('#mesQuery').dispatchEvent(new Event('input',{bubbles:true}));}")
    check('Alterar filtro limpa os setores invalidos',page.locator('.mes-sector-group.is-active').count()==0 and page.locator('#mesSectorOpenInfo').inner_text()=='')
    check('Nenhum erro JavaScript de interface',not errors,errors)
    browser.close()
report={'version':'98.36','total':len(checks),'passed':sum(c['passed'] for c in checks),'checks':checks}
(OUT/'TESTES_V9836.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('RESULT',report['passed'],'/',report['total'])
