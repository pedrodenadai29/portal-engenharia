# Portal da Engenharia de Processos — V98.43

## V98.43 — 10/11/2026

**Base efetivamente recebida:** V98.42. **Versão desenvolvida:** V98.43. Escopo focado na padronização do ícone institucional e na ergonomia da lista de setores do MES.

- **Ícone institucional `F`:** refinado novamente para consolidar o padrão visual que será reutilizado nos demais sistemas. O desenho permanece sem fundo e com a letra em vermelho, porém com geometria mais dominante e leitura mais limpa.
- **Setores do MES:** o painel de máquinas e postos passou a abrir em **posição lateral/diagonal para a direita**, mantendo o efeito atual, mas liberando a faixa abaixo para facilitar a seleção do próximo setor.
- **Fechamento da lista:** agora a lista aberta pode ser recolhida clicando em **qualquer ponto da página fora do setor ativo**, além do próprio setor ou da abertura de outro.
- **Arquivos alterados:** `index.html`, `mes/mes.js`, `mes/mes-theme.css`, `script.js` e `portal-bootstrap.js` (versionamento atualizado para `98.43.0`).

---

# Portal da Engenharia de Processos — V98.42

## V98.42 — 10/11/2026

**Base efetivamente recebida:** V98.41. **Versão desenvolvida:** V98.42. Escopo focado em dois ajustes finais no MES e na identidade do ícone.

- **Ícone institucional `F`:** desenho ampliado para ocupar quase toda a área do ícone, com vermelho saturado e mais quente (`#FF0800`), mantendo somente a letra e transparência ao fundo.
- **Setores do MES:** permanece **somente 1 setor aberto por vez**. Ao selecionar outro, o anterior é ocultado imediatamente para evitar dois painéis visíveis, e o novo utiliza a animação progressiva já aprovada. O fechamento manual conserva a animação.
- **Arquivos alterados:** `index.html`, `mes/mes.js`, `script.js` e `portal-bootstrap.js` (versionamento atualizado para `98.42.0`).

---

# Portal da Engenharia de Processos — V98.41

## V98.41 — 10/11/2026

**Base efetivamente recebida:** V98.40. **Versão desenvolvida:** V98.41. Escopo focado em aliviar o travamento percebido na lista de setores do MES e em ampliar novamente o ícone institucional `F`.

- **Lista de setores do MES:** a abertura/fechamento do painel voltou ao modelo **ancorado em sobreposição**, sem empurrar os demais setores para baixo durante a animação. Isso reduz o custo de reflow e elimina o efeito de travamento relatado ao expandir/contrair um setor.
- **Animação do painel do setor:** a transição foi simplificada para **opacidade + deslocamento leve**, preservando suavidade sem interpolação de altura.
- **Ícone/Favicon do portal:** a letra **F** foi ampliada novamente e recebeu um vermelho mais vivo, mantendo o fundo inalterado.
- **Arquivos alterados:** `mes/mes.js`, `mes/mes-theme.css`, `index.html`, `script.js` e `portal-bootstrap.js` (cache/versionamento `98.41.0`).

---

# Portal da Engenharia de Processos — V98.40

## V98.40 — 10/11/2026

**Base efetivamente recebida:** ZIP completo V98.39. **Versão desenvolvida:** V98.40. Escopo restrito a ajuste do ícone institucional e refinamento da animação de contração na lista de setores do MES.

- **Ícone do portal/sistema:** a letra **F** foi ampliada levemente e recebeu um vermelho mais vivo para ficar mais próxima do padrão visual esperado, sem alterar o fundo.
- **Lista de máquinas por setor:** a **contração** do painel agora anima a altura real do bloco no fluxo da página. Com isso, os setores abaixo acompanham o recolhimento progressivamente, em vez de aguardarem o término da animação para então se reposicionar.
- **Sincronia visual:** expansão e contração passam a usar a mesma duração e a mesma curva de movimento, mantendo percepção uniforme na interação.
- **Arquivos de código modificados:** `mes/mes.js`, `index.html`, `portal-bootstrap.js` e `script.js` (metadados/cache `98.40.0`).

---

# Portal da Engenharia de Processos — V98.39

## V98.39 — 10/11/2026

**Base efetivamente recebida:** ZIP completo V98.38. **Versão desenvolvida:** V98.39. Escopo restrito a correções finas de interface no MES e identidade visual do portal.

- **Voltar às localidades:** o botão ao lado de "4 cidades · 13 unidades" agora preserva largura natural, texto em uma linha e proporção equivalente ao controle "Voltar ao mapa".
- **Explorar os setores da seleção:** a contração do painel passa a usar o mesmo tempo, deslocamento e curva de animação da expansão.
- **Ícone do portal/sistema:** favicon ajustado com vermelho mais vivo (`#E3000F`) e desenho mais robusto para melhorar leitura na lista do navegador.
- **Arquivos de código modificados:** `mes/mes.js`, `mes/mes-theme.css`, `index.html` e `portal-bootstrap.js` (cache `98.39.0`).

---

# Portal da Engenharia de Processos — V98.38

## V98.38 — 10/11/2026

**Base efetivamente recebida:** ZIP completo V98.37. **Versão desenvolvida:** V98.38. Escopo restrito a ajustes visuais e comportamentais do MES; dados MES, RAG, Excel, vídeos e materiais preservados.

- **Voltar às localidades:** o controle ao lado de “4 cidades · 13 unidades” agora segue o mesmo padrão visual de “Voltar ao mapa”, com ícone de mapa e texto visível. O símbolo deixa de usar a seta lateral.
- **Voltar ao mapa:** o ícone foi simplificado para manter apenas a representação do mapa, preservando o restante do botão.
- **Fontes do mapa:** caixa compactada para a largura do gatilho “Fontes do mapa”, evitando abrir um bloco largo com espaço em branco sobrando à esquerda.
- **Setores:** abertura mais progressiva e contração também animada, preservando múltiplos setores abertos, paginação individual e responsividade.
- **Arquivos de código modificados:** `mes/mes.js`, `mes/mes-theme.css` e `index.html` (cache `98.38.0`). Demais arquivos operacionais preservados.

---

# Portal da Engenharia de Processos — V98.37

## V98.37 — 10/11/2026

**Base efetivamente recebida:** ZIP completo V98.36. **Versão desenvolvida:** V98.37. Escopo restrito a navegação MES e visualização dos setores; dados MES, RAG, Excel, vídeos e materiais preservados.

- **Voltar ao mapa:** botão da área de detalhamento com ícone vetorial de mapa, melhor hierarquia, hover e foco acessível.
- **Voltar às localidades:** botão com seta ao lado de “4 cidades · 13 unidades” no cabeçalho do mapa; leva à navegação por cidades sem alterar os filtros vigentes.
- **Rolagem do pin até a fábrica:** retorno à rolagem progressiva nativa do navegador, com mapa atualizado somente após a navegação para reduzir concorrência com WebGL. Preferência por movimento reduzido mantém salto imediato. O destino é posicionado abaixo do cabeçalho.
- **Expansão dos setores:** efeito leve de aparecimento (opacidade e deslocamento), sem animar altura; cada setor conserva seu painel e paginação e vários setores podem ficar abertos.
- **Arquivos de código modificados:** `mes/mes.js`, `mes/mes-theme.css`, `style.css`, `index.html` e `portal-bootstrap.js` (cache `98.37.0`). Os demais arquivos operacionais permanecem idênticos à baseline.
- **Limitação:** a fluidez depende do computador e do mapa online; testes em Chromium local não substituem a homologação no navegador corporativo.

---

# Portal da Engenharia de Processos — histórico técnico

## V98.36 — 10/11/2026

**Base efetivamente recebida:** V98.35 completa. **Versão implementada:** V98.36.

- **Navegação mapa → fábrica:** ao selecionar uma unidade no pin, o Portal atualiza os filtros e vai diretamente ao detalhamento, com posicionamento abaixo do cabeçalho. O caminho evita percorrer com scroll suave milhares de pixels e interrompe a animação simultânea de zoom do mapa. Para distâncias curtas, a navegação do restante do Portal mantém o movimento suave.
- **Setores independentes:** cada setor mantém seu próprio visor inline, aberto abaixo da linha correspondente, sem fechar os anteriores ao abrir outro. O indicador contabiliza os setores visíveis; a mesma seta recolhe apenas aquele setor. Clique fora não recolhe automaticamente. Escape recolhe o último setor aberto, mantendo os demais; recolher o bloco pai ou alterar filtros limpa a seleção inválida.
- **Paginação e responsividade:** cada setor conserva sua página individual e reutiliza os cartões existentes; mantém lotes de 8 (desktop), 6 (tablet) e 4 (celular), sem renderizar centenas de máquinas de uma vez. Abertura dos detalhes individuais preservada.

**Escopo de código:** `mes/mes.js`, `mes/mes-map.js`, `index.html` e `portal-bootstrap.js` (cache `98.36.0`). Nenhuma alteração em dados MES, Excel, RAG, CSS global, treinamentos ou vídeos.

**Validação:** 35/35 verificações em Chromium com clique real no pin, paginação independente, múltiplos setores abertos e responsividade; 28/28 verificações de regressão do Assistente IA. Comparação em Chromium após 180 ms da seleção de fábrica: a V98.35 ainda apresentava o topo do detalhamento a aproximadamente 938 px do topo da janela, enquanto a V98.36 já estava a 99 px (offset esperado do cabeçalho). Homologação no navegador corporativo ainda pendente. Relatório em `docs/VALIDACAO_V9836.md`.

---

# Portal da Engenharia de Processos — V98.35

## V98.35 — 10/11/2026

**Base efetivamente recebida:** V98.34, completa e íntegra. **Versão desenvolvida e entregue:** V98.35.

**MES — Exploração dos setores:** as máquinas e postos são exibidos imediatamente abaixo do setor acionado, **ocupando espaço real no fluxo da página** e deslocando para baixo os setores e blocos seguintes. O painel deixa de se sobrepor às opções. Preservados os cartões, apenas a seta indicativa, a paginação (8 desktop / 6 tablet / 4 celular), os detalhes por máquina, a seleção por filtros e a rolagem da página. Não há animação de altura nem geração simultânea de centenas de cartões.

**MES — Navegue pelas cidades:** escolher uma localidade no painel superior, incluindo “Todas as cidades”, atualiza o filtro e o mapa e **desloca a página até o cartão cartográfico**, respeitando o cabeçalho fixo e a preferência de movimento reduzido do navegador. Cliques em fábricas via pin continuam levando ao detalhamento das máquinas, sem passar antes pelo mapa.

**Alterações de código:** `mes/mes.js`, `mes/mes-theme.css`; `index.html`, `portal-bootstrap.js` para atualizar o cache a `98.35.0`. Dados MES, exportação Excel, RAG, treinamentos, vídeos e demais funcionalidades permanecem sem alteração.

**Validações:** 29/29 verificações funcionais em Chromium (incluindo viewport 390/980/1500 px), 28/28 verificações do RAG e dois testes adicionais de navegação animada. A abertura no setor USINAGEM 1 com 195 registros apresentou pausas de quadro de até **217 ms** nas cinco medições locais: a montagem síncrona dos cartões foi curta, porém ainda existe custo de rearranjo do documento ao deslocar as linhas. A fluidez no equipamento do usuário deve ser homologada; não afirmar ausência universal de travamentos. Testes e evidências em `docs/VALIDACAO_V9835.md`.

---

# Portal da Engenharia — V98.34 (10/11/2026)

**Base recebida:** V98.33 integral. **Versão desta entrega:** V98.34. Todos os dados, treinamentos e vídeos são os da baseline.

**Topo e Fullscreen:** ícone do site redesenhado para exibir apenas o “F” vermelho, em escala maior e sem fundo. No Fullscreen, o botão alterna para “Sair” sem manter halo/campos acinzentados atrás do controle.

**Assistente IA:** composição do campo de digitação recalibrada com grade simples, altura fixa inicial e alinhamento central do texto, placeholder e caret, preservando o crescimento automático em múltiplas linhas.

**Implementação:** `index.html`, `style.css`, `portal-bootstrap.js` (versão de cache `98.34.0`). Nenhum dado MES, treinamento, vídeo ou índice RAG foi alterado.

**Validação local:** revisão estática do HTML/CSS/JS e empacotamento atualizado. Homologação visual final em ambiente corporativo permanece pendente.

---

# Portal da Engenharia — V98.31 (09/11/2026)

**Base efetivamente recebida:** ZIP completo V98.30, sem recodificação de vídeos. **Versão entregue:** V98.31.

**Correção de desempenho do MES:** o clique sobre um setor não expande mais 24 cartões dentro da extensa página. A lista de setores permanece estática e uma janela flutuante não modal exibe as máquinas selecionadas, com paginação e botão de fechamento. O setor ativo recebe destaque e seta girada; removidos os textos “Expandir” e “Expandido”. O indicador de setor em exibição está posicionado fora do fluxo para não alterar a altura do documento. A rolagem da página continua liberada.

**Escopo preservado:** dados e filtros MES, tabela de máquinas, mapa, Excel, outras abas, Assistente IA, 60 materiais de treinamento e seis vídeos originais. Nenhum banco de dados ou estrutura de persistência foi alterado.

**Código modificado:** `mes/mes.js`, `mes/mes-theme.css`, `index.html` e `portal-bootstrap.js` (cache `98.31.0`). Manifests e evidências disponíveis em `docs/BASELINE_V9830_SHA256.json`, `docs/PERFORMANCE_V9831.json`, `docs/VALIDACAO_V9831.md` e `docs/TESTES_V9831.json`.

**Verificação:** 51/51 testes de interface e 28/28 verificações do RAG. A homologação em equipamentos corporativos permanece pendente.

---

# Portal da Engenharia - V98.30 (09/11/2026)

**Base efetivamente recebida:** V98.29 completa (208 arquivos). **Versao desenvolvida e entregue:** V98.30.

**MES, exploracao de setores:** o primeiro lote (ate 24 maquinas) e montado antes do estado nativo `details` mudar. Isso elimina a abertura vazia seguida de surgimento dos cartoes no frame seguinte. O grupo conserva seus cartoes depois de recolhido, deixando a reabertura imediata. Ha uma transicao curta com `::details-content` e respeito a `prefers-reduced-motion`, mantendo a alternativa nativa quando o navegador nao suporta esse recurso. Os grupos nao usam `content-visibility:auto` para evitar reflow atrasado ao clicar. Indicadores de estado `Expandir` / `Expandido`, seta direcional e contador global de setores abertos. O botao `Mostrar mais` continua controlando lotes adicionais, sem renderizar centenas de equipamentos automaticamente.

**MES, tabela:** o codigo do centro de trabalho esta a esquerda da descricao dentro da coluna 1, ambos na mesma linha. Na coluna 3, nome da unidade esta ao lado do setor. Fontes, larguras e estilos foram ajustados; colunas 2, 4 e 5 continuam centralizadas. Na versao mobile o card da coluna 3 usa a largura disponivel para manter ambos os textos lado a lado. IDs e dados originais nao foram alterados.

**Arquivos de codigo alterados:** `mes/mes.js`, `mes/mes-theme.css`; `index.html`, `portal-bootstrap.js` (cache 98.30.0). A documentacao e os testes acompanham o pacote.

**Validacao:** 43 de 43 verificacoes direcionadas em Chromium; 28 de 28 verificacoes do Assistente IA, com 4.598 referencias indexadas. Dados operacionais, treinamentos e videos conferidos via SHA-256, com registros em `docs/INTEGRIDADE_V9830.json`. Homologacao em hardware e navegador corporativos permanece pendente.

---

# V98.29 — 09/11/2026

**Baseline efetivamente recebida:** V98.28 completa, de `facchini-portal-engenharia-processos-v98.28.zip`. Alteração pontual de CSS; não houve reestruturação, atualização de dados ou recodificação dos vídeos.

- **Tabela MES:** máquina/posto e unidade/setor alinhados horizontalmente à esquerda; grupo de máquina, tipo e apontamento permanecem centralizados. Todos continuam centralizados verticalmente. O mesmo comportamento foi verificado nas versões responsivas.
- **Rolagem vertical:** removidos limites de altura e rolagens verticais internas remanescentes em `#mesSectorGroups` e `.mes-records-wrap`. A tabela mantém paginação de 30 registros; os setores continuam com carregamento progressivo, sem bloquear a rolagem do documento.
- **Contorno dos cartões:** acrescentado espaçamento interno ao grid de máquinas dos setores; grupos abertos deixam de usar recorte de pintura, mantendo a otimização visual nos grupos fechados. O primeiro cartão pode exibir o foco vermelho sem corte no limite esquerdo.
- **Cache:** recursos do `index.html` e `portal-bootstrap.js` passam a carregar com sufixo `98.29.0`, evitando estilos antigos armazenados no navegador.
- **Verificação:** 53/53 verificações Playwright/Chromium, incluindo roda do mouse real em listas e tabela, medidas de altura/rolagem, desktop, 950 px e 390 px, sem erros de JavaScript nesses cenários. 28/28 verificações do RAG mantido. `docs/VALIDACAO_V9829.md`.
- **Preservação:** os arquivos MES de dados, códigos de máquinas, anexos, 60 materiais de treinamento, vídeos originais, RAG, exportador Excel e mapa não foram modificados.

---

# V98.28 - 09/11/2026

**Baseline recebida:** V98.27 completa, com 191 arquivos. Pacote principal baseado diretamente no ZIP V98.27, sem uso de versoes compactadas/recomprimidas. Manifesto em `docs/BASELINE_V9827_SHA256.json`.

- **Fontes do mapa:** novo botao com icone de informacao e painel de links cartograficos, sem referencia ao inventario operacional MES. Fontes clicaveis: OpenFreeMap, OpenStreetMap, OpenMapTiles e IBGE na camada vetorial; IBGE no mapa simplificado. Abre por clique, mantem painel aberto ao clicar nos links e fecha quando o ponteiro sai do controle; Escape disponivel. Eventos e geometria verificados em navegadores.
- **Scroll dos setores:** removida a barra vertical aninhada da lista de setores; o rolamento normal da pagina permanece disponivel. O carregamento progressivo dos registros nao foi eliminado.
- **Tabela MES:** celulas e dados da lista centralizados vertical e horizontalmente, com ajustes responsivos.
- **Filtros MES:** cinco menus proprios para Cidade, Unidade, Setor, Tipo e Apontamento, posicionados abaixo de seus respectivos campos. Mantidos os elementos `<select>` originais como fonte de estado e eventos. A rolagem da pagina nao e bloqueada por menus abertos. Setor segue em letras maiusculas conforme decisao do usuario.
- **RAG e apresentacao:** graficos, filtros e Assistente IA utilizam as mesmas funcoes de formatacao para nomes de cidades, unidades, setores, tipos, apontamento e descricoes; nomes brutos e grafias antigas continuam disponiveis como aliases de busca. Indice local extrativo atualizado conforme o snapshot MES, incluindo a consolidacao Corte e Dobra (220 registros). Mantidas 60 fontes publicadas de treinamentos.
- **Cache:** sufixos atualizados para 98.28 e carregador acrescenta `mes/mes-filter-ui.js` apos o modulo MES existente.
- **Dados originais:** nenhum registro, identificador, anexo de treinamento, video, base MES, biblioteca do mapa ou exportador Excel foi modificado.

**Testes:** 56 verificacoes Playwright/Chromium e 28 verificacoes do RAG (21 perguntas de regressao e 7 assercoes adicionais). Integridade dos 191 arquivos originais e de todos os seis videos verificada por hash SHA-256. Evidencias em `docs/VALIDACAO_V9828.md`.

---

# V98.27 — 09/11/2026

**Baseline efetiva:** V98.26 completa, com 183 arquivos, seis vídeos originais e 60 materiais de treinamento. Manifesto SHA-256 da versão recebida: `docs/BASELINE_V9826_SHA256.json`.

- **Tooltip de fontes do mapa:** corrigido o controle MapLibre, que não recebia eventos reais de ponteiro por ausência da classe de controle esperada pela biblioteca. O botão agora abre um painel curto com hiperlinks para as fontes reais (Inventário MES, OpenFreeMap, OpenStreetMap, OpenMapTiles; no mapa simplificado, Inventário MES e códigos IBGE). Cliques dentro não fecham o painel; a saída do cursor fecha. O botão permanece na mesma posição enquanto a caixa abre, eliminando perda involuntária de hover. Preservada a abertura por teclado e os créditos cartográficos.
- **Pesquisa superior:** corrigido o salto da página ao digitar, causado pela interação entre cabeçalho sticky e o campo de busca com resultados dinâmicos. Durante a edição, o cabeçalho é estabilizado com espaçador de mesma altura e devolvido ao estado original quando perde foco. Setas de navegação deslocam apenas a lista interna, não a página.
- **Detalhes decorativos nos modais:** desativada a pequena faixa vermelha superior esquerda dos cinco modais padronizados (`.dialog-shell::before`), preservando cabeçalhos, botões e conteúdo.
- **Assistente IA / RAG local:** revisadas as fontes de mapa, regras atuais de MES e filtros, navegação por cidade/fábrica/setor, quatro abas Excel, nomenclatura canônica de Corte e Dobra (220 registros em oito unidades), texto de máquinas com abreviações expandidas e orientações de pesquisa superior/CT. Mantidos índice local extrativo, referências rastreáveis, dados originais e dependências existentes; sem transcrição automática de vídeos nem consulta a serviços externos.
- **Cache/versão:** atualização dos sufixos de recursos, identificação e versões dos módulos Assistente/RAG para `98.27`.
- **Preservação:** nenhuma alteração no snapshot MES, arquivos de treinamento, vídeos, planilha histórica, exportador Excel ou bibliotecas cartográficas. Todos os seis vídeos têm hash idêntico à baseline V98.26.

**Validação:** 229 verificações automatizadas de integridade, interface em Chromium e eventos de mouse/teclado, além de 21 consultas regressivas de RAG sem falhas. O teste vetorial utilizou o CSS real MapLibre com instância simulada; não confirma disponibilidade de tiles remotos nem homologação corporativa. Evidências em `docs/VALIDACAO_V9827.md`, `docs/saida-testes-v9827/TESTES_V9827.json` e `docs/validar-v9827.py`.

---

# V98.26 - 09/11/2026

**Base recebida:** ZIP original integral V98.25, com 177 arquivos. Os seis vídeos foram preservados sem recodificação ou redução da taxa de quadros.

- **Navegação por cidades:** retirada a faixa vermelha superior e o pequeno filete vertical vermelho do cabeçalho; os estados selecionados continuam destacados nos botões.
- **Fontes do mapa:** substituído o controle nativo expansível MapLibre e a variante Leaflet por painel local compacto. O botão abre links para fontes; clique dentro do painel não fecha; mover o cursor para fora fecha. Tecla Esc também fecha para acessibilidade. Apresenta apenas hyperlinks curtos, com atribuição aos provedores cartográficos e acesso ao inventário MES.
- **Explorar os setores:** nomes e descrições apresentam abreviações industriais inequívocas por extenso. As chaves de filtro e descrições originais da base não foram alteradas. Siglas de produto não documentadas seguem intactas.
- **Filtro Setor:** opções novamente em MAIÚSCULAS, compatíveis com os títulos da exploração dos setores.
- **Busca superior:** resultados ampliados de 470 para até 760 px, colunas com divisor e espaçamento regular; o rolamento interno não transfere o movimento ao documento quando atinge os limites.
- **Cache:** recursos CSS/JS atualizados para `98.26.0` no carregador e HTML.
- **Integridade dos caminhos de treinamento:** recuperada a acentuação dos nomes de 51 arquivos que estavam codificados incorretamente no ZIP original. Os conteúdos continuam idênticos (SHA-256), os 60 arquivos agora coincidem com o catálogo e nenhum vídeo foi recodificado.
- **Sem alterações de dados:** 1.385 registros MES, 13 unidades, arquivos históricos, conteúdos de treinamento, vídeos e exportador XLSX permanecem preservados.

**Validação:** verificar `docs/VALIDACAO_V9826.md` e `docs/TESTES_V9826.json`.

## V98.25 — 09/11/2026
- Mapa MES: revisados os créditos conforme as origens efetivas. Inventário MES interno, localizações aproximadas de cidades (não endereços de fábricas) e geometria estadual local com códigos de UF do IBGE são identificados separadamente da camada vetorial OpenFreeMap/OpenMapTiles/OpenStreetMap. Os controles de créditos, no mapa vetorial e no simplificado Leaflet, ficam fechados por padrão.
- Padronização de **220 registros** no snapshot: `CORTE DOBRA` (110), `CORTE E DOBRA` (79) e `Corte e dobra` (31) passam a `Corte e Dobra`. Preservados todos os 1.385 registros, 13 unidades, seus IDs e códigos. Arquivo histórico XLSX original intacto.
- Filtros Unidade e Setor: grafia com iniciais maiúsculas, siglas preservadas e conectivos em minúsculas. Um único setor `Corte e Dobra` no filtro, nas consultas e no Excel. A lista expandida de setores mantém títulos em maiúsculas, conforme padrão solicitado anteriormente.
- Indicadores: `1.385 máquinas e postos` recebe exatamente a mesma fonte, tamanho, cor e peso dos contadores de unidades/setores. Pluralização corrigida (por exemplo, `1 unidade` / `1 setor`).
- Exportador XLSX: retirado nome `TEEP_GERAL` da superfície visível do Excel. Inventário termina em K1390 e oculta colunas/linhas posteriores; demais abas ocultam regiões sem dados após suas áreas úteis. Resumos passam a incluir todos os apontamentos, com `Outros / sem informação` (171 vazios e 1 indefinido) para fechar as contagens.
- Arquivos alterados/criados: `mes/data/mes-data.js`, `mes/mes-labels.js` (novo), `mes/mes.js`, `mes/mes-map.js`, `mes/mes-theme.css`, `mes/exportar-xlsx.js`, `index.html`, `portal-bootstrap.js`, README e documentação de controle.
- Validação: 69/69 checagens em Chromium e openpyxl, além de 21 consultas regressivas do Assistente IA. Fontes primárias e scripts de IA/treinamentos preservados; homologação no Microsoft Excel corporativo permanece pendente.

---

# Histórico de evolução

## V98.24 — 09/11/2026
- Mapa MES: créditos/atribuições do canto inferior direito ficam **contraídos ao iniciar o mapa**. Eliminada a expansão automática pelo hover ou foco; a abertura permanece disponível pelo botão nativo (clique ou teclado). O painel pode ser fechado ao sair dele ou com Escape; preservados os vínculos de atribuição.
- Linha do inventário MES: indicador **1.385 máquinas e postos** movido para imediatamente após a contagem de setores; representa o total cadastrado, mesmo com filtros ativos. O botão **Baixar Excel completo** foi isolado e alinhado ao canto direito da linha, com adaptação responsiva.
- Arquivos alterados: `mes/mes-map.js`, `mes/mes.js`, `mes/mes-theme.css`, `index.html`, `portal-bootstrap.js`, README e documentação. Os dados, exportador XLSX, treinamento, IA/RAG, bibliotecas cartográficas e demais dependências não foram modificados.
- Baseline preservada por SHA-256 em `docs/BASELINE_V9823_SHA256.json`.
- Verificações executadas e limitações registradas em `docs/VALIDACAO_V9824.md` e `docs/TESTES_V9824.json`.


## V98.23 — 09/11/2026
- Navegação por cidades: novo acabamento para o painel, faixa de destaque, ícones, cartões com hierarquia de títulos/contagens, borda e elevação em hover e seleção acessível por `aria-pressed`; ajustes responsivos para desktop e celular.
- Seleção de fábricas e registros: cartões de unidade alinhados ao novo design, com indicadores visuais, hover/foco/seleção e refinamento do hover nas linhas do inventário; destaque nos botões de fábrica do painel de mapa. Sem alteração dos fluxos de clique ou rolagem.
- `mes/mes.js`: removido “base integral” da linha auxiliar do botão Excel; os títulos do painel “Explorar os setores da seleção” passam a aparecer em MAIÚSCULAS, mantendo os valores originais de filtro e dados intactos. Contadores com singular/plural corrigidos.
- `mes/exportar-xlsx.js`: inventário com 11 colunas operacionais (retiradas ID do registro, Aba da origem e Linha origem), exclusão da aba Histórico da fonte. Mantidas quatro abas: Inventário MES, Resumo unidades, Resumo setores e LEIA-ME. Guia reorganizado em quatro seções com redação revisada e orientação de reconciliação sem identificadores técnicos expostos.
- IDs e dados históricos **não foram apagados da base interna**: permanecem em `mes/data/mes-data.js` e `TEEP_GERAL.xlsx`. A remoção dos identificadores do Excel exige reconciliação supervisionada para alterações e exclusões futuras; não há importador automático e não se presume equivalência de registros ambíguos.
- `index.html`: cache de recursos atualizado para `v=98.23.0`. Nenhuma dependência externa nova; preservados o Assistente IA/RAG, os treinamentos, os mapas, os arquivos fonte e todos os 1.385 registros em 13 unidades.
- **Validação:** 51 verificações com Chromium/Playwright e openpyxl, incluindo hover real, seleção, renderização desktop/mobile, abas e ordem OOXML, conteúdo do inventário e ausência de exceções JavaScript. Homologação em Excel Microsoft nativo e equipamento corporativo permanece pendente.
- Registros: `docs/BASELINE_V9822_SHA256.json`, `docs/ATUALIZACAO_INVENTARIO_MES_V9823.md`, `docs/VALIDACAO_V9823.md`, `docs/TESTES_V9823.json` e `docs/INTEGRIDADE_V9823.json`.


## V98.22 — 09/11/2026
- **Correção de compatibilidade do Excel:** ajustada a ordem dos elementos `autoFilter` e `mergeCells` nas cinco planilhas XML geradas pelo exportador `mes/exportar-xlsx.js`. A V98.21 criava um ZIP com XML sintaticamente válido, mas fora da sequência exigida pelo SpreadsheetML, provocando o aviso de reparação do Microsoft Excel.
- Mantidas as cinco abas, seus campos, todos os 1.385 registros, 13 unidades, códigos CT como texto, filtros, cabeçalhos, painéis congelados, dados históricos e funcionamento local/offline.
- Aba LEIA-ME complementada com o fluxo de reconciliação de inventário editado: identificação estável, inclusão com ID vazio, remoção de linha em snapshot completo, preservação de rastreabilidade e verificação de duplicatas.
- `index.html`: atualizados os sufixos de versão dos recursos (`v=98.22.0`) para evitar reutilização do exportador V98.21 em cache.
- Validações: 35 verificações automatizadas de interface e exportação no Chromium, inspeção da ordem OOXML em todas as abas, integridade ZIP, leitura e estilos com `openpyxl`, manutenção das contagens e ausência de erros JavaScript em desktop e celular. **Não foi realizado teste de abertura no Microsoft Excel instalado no computador do usuário.**
- Documentação: `docs/VALIDACAO_V9822.md`, `docs/ATUALIZACAO_INVENTARIO_MES_V9822.md`, `docs/BASELINE_V9821_SHA256.json`, `docs/INTEGRIDADE_V9822.json` e teste reproduzível `docs/validar-v9822.py`.
- Sem mudanças nos arquivos de dados MES, conteúdo do assistente RAG, materiais de treinamento, mapas ou rotas de navegação.

## V98.21 — 09/11/2026
- Destravamento visual da expansão “Explorar os setores da seleção”: cabeçalhos dos setores passam a ser montados em lotes de 10 por quadro somente quando o painel abre; um único listener acompanha a expansão, e conteúdos fechados são liberados no tempo ocioso. Lotes internos ajustados para 24 máquinas e paginação preserva o estado de expansão.
- Espaçamento entre o painel de setores e “Exibindo 1–30 de ...” reduzido, preservando os demais ritmos do MES.
- Botão “Baixar Excel completo” adicionado ao detalhamento MES. Gera arquivo XLSX local com inventário integral (1.385 registros), resumo das 13 unidades, resumo por unidade/setor, dados históricos identificados e dicionário de origem. Exportação independente dos filtros; códigos preservados como texto, planilha estilizada, autofiltros e painéis congelados. Não usa bibliotecas de terceiros nem altera a base.
- Assistente IA ampliado para RAG local extrativo com indexação invertida, BM25, sinônimos, evidências e links acionáveis; 4.591 referências indexadas em sete domínios, incluindo 3.041 blocos de treinamento e todos os registros MES. Respostas analíticas MES, navegação original e respostas direcionadas permanecem disponíveis. Vídeos permanecem catalogados sem transcrição; não há modelo generativo nem API externa.
- Busca refinada para evitar a interpretação errada de “versão de produção” como um setor MES; consultas a materiais e vídeos publicados, responsabilidade por roteiros e descrição geral do Portal receberam tratamento contextual.
- Executados 27 testes de interação e exportação (Chromium, desktop e celular), mais 21 consultas de relevância do assistente em runtime Node; XLSX conferido com openpyxl, com 1.385 linhas, 5 abas, filtros, estilos, códigos e campos históricos. Não foram medidos FPS ou homologados o servidor corporativo/GPU e o mapa externo.
- Integridade: planilha `TEEP_GERAL.xlsx`, `mes-data.js`, treinamento original, ativos e bibliotecas preservados byte a byte. Baseline `docs/BASELINE_V9820_SHA256.json`, evidências `docs/VALIDACAO_V9821.md`, documentação `docs/RAG_LOCAL_V9821.md`.

## V98.20 — 09/11/2026
- MES: removidos os contadores duplicados de pontos de apontamento e de tablets instalados da visão operacional; indicador de inventário consolidado em 1.385 máquinas/postos e 13 unidades.
- Navegação por quatro cidades transferida para uma faixa de cartões compactos acima do mapa; o mapa usa agora toda a largura disponível. A escolha de cidade mantém a posição vertical.
- A seleção de fábrica no painel do pin executa um único deslocamento direto para a lista detalhada, enquanto os cartões/filtros continuam sem rolagem automática.
- O painel do pin fecha imediatamente ao retirar o cursor dele; conserva tolerância curta entre pin e painel para permitir a travessia do mouse.
- Rótulo operacional “Semi.auto” substituído por “Semi-automático” em filtros, lista, detalhes, busca e respostas do assistente, preservando os dados de origem.
- Setores longos passam a renderizar até 36 máquinas por lote, com “Mostrar mais”; abrir/fechar remove apenas conteúdo quando necessário. A paginação da tabela preserva os elementos e o estado de expansão dos setores, evitando recriações desnecessárias.
- Revisitada a resposta do assistente para evitar indicadores operacionais redundantes e substituir a sugestão “Tablets instalados” por “Máquinas por cidade”.
- Dados MES, planilha histórica, geografia, bibliotecas, treinamento, navegação geral e abertura do portal preservados. Registros e validação em `docs/BASELINE_V9819_SHA256.json` e `docs/VALIDACAO_V9820.md`.

## V98.19 — 06/11/2026
- MES convertido em inventário operacional por unidade, preservando todos os 1.385 registros e as 13 unidades.
- Removidos progresso/conclusão, cobertura de instalação, evolução planejada/realizada e prontidão; a implantação foi confirmada como concluída.
- Retirados critérios, conformidade, atendimento e pendências da tabela, filtros, setores, cartões, modal e respostas atuais do assistente.
- Filtros de tipo e apontamento substituem os filtros de implantação. Tabela em cinco colunas: máquina/posto, grupo, unidade/setor, tipo e apontamento.
- Seleção de cidade/fábrica atualiza o mapa e o inventário mantendo a posição da página; acesso direto pelo assistente continua disponível.
- Totais do painel do mapa passam a incluir todos os registros, sem filtragem por avaliações históricas.
- Sugestões de pendências/evolução substituídas por unidades, tipos/apontamentos e máquinas por setor. Perguntas antigas informam a conclusão e abrem a consulta atual.
- Referências antigas a elementos removidos recebem destino alternativo na seção correspondente, preservando o histórico local. O cálculo da navegação considera somente a parte visível do cabeçalho no celular.
- Dados MES/Excel, 60 materiais de treinamento, geografia, bibliotecas e abertura preservados. Detalhamento da validação em docs/VALIDACAO_V9819.md.

## V98.18 — 02/10/2026
- Sugestões rápidas ampliadas de 4 para 11, cobrindo MES, ICEC, pendências, tablets, evolução, roteiro, Fluxo SAP, responsabilidades, processos, sistemas e treinamentos.
- Barra horizontal das sugestões volta rigorosamente a `scrollLeft = 0` a cada abertura; removido `scroll-snap` que impunha deslocamento residual de 16 px.
- Referências de respostas unificadas com a navegação precisa do portal; Fluxo SAP termina 24 px abaixo do cabeçalho e mantém a aba correta ativa.
- Ações individuais de sistemas, responsabilidades, processos, SAP, cargos e pessoas receberam destinos explícitos; Curva S ganhou alvo próprio.
- Navegação de unidades MES reduzida a um único movimento direto ao detalhamento, sem passagem pelo mapa; foco e modal aguardam o fim da rolagem suave.
- Testes em Chromium com movimento reduzido e movimento suave aprovados, incluindo 11 consultas rápidas, posição horizontal, Fluxo SAP, sistema, Curva S e unidade MES. Nenhuma exceção JavaScript observada.

## V98.17 — 02/10/2026
- Removido o flash do portal anterior à splash: cobertura visível desde o HTML, CSS crítico no head e conteúdo protegido até o início da transição.
- O relógio da animação começa apenas após inicialização; cobertura permanece opaca enquanto o documento é preparado.
- Entrada progressiva do título, descrição, botões, indicadores e olho, sobreposta ao fade de saída; animação de 640ms com pequenos intervalos de 40/80/120ms.
- Ajustada a precedência das regras de pausa para que a entrada não aguarde os scripts da aplicação.
- Reset de hash/posição antecipado para revelar sempre o início; acesso com movimento reduzido mantido.
- Chromium: carregamento normal, parser atrasado em 1,2s e movimento reduzido aprovados; nenhum flash detectado nos quadros amostrados, conteúdo não vazio na saída e nenhuma exceção JS. Dados preservados.

## V98.16 — 01/10/2026
- Corrigido intervalo visual vazio entre splash e primeira seção: texto e olho deixam de depender de `initReveal` e do IntersectionObserver da aplicação.
- Indicadores 05/08/07 já publicados no HTML; `renderMetrics` continua sincronizando com os dados carregados.
- Rotores CSS da primeira seção retomam no mesmo ciclo de remoção da abertura; outras seções mantêm a inicialização escalonada da V98.15.
- Duração e desenho da abertura, bloqueio de clique, navegação e dados preservados.
- Chromium: visibilidade na saída validada com carga normal, script principal atrasado artificialmente e viewport móvel com movimento reduzido; sem exceções JS. Evidências em docs/TESTES_V9816.json.

## V98.15 — 01/10/2026
- Abertura não pode mais ser pulada por clique, toque, Enter, Tab ou Escape; movimento reduzido preservado.
- Fallback CSS desligado durante WebGL; blur redundante removido; orçamento de pixels e ajuste limitado pela cadência observada.
- Scripts baixados antecipadamente e executados depois da abertura; inicialização dividida em oito etapas; animações do portal pausadas durante a preparação.
- Scroll com composição por opacity/transform, legenda digital atualizada somente por mudança de etapa, simulação do organograma e decoração condicionadas à visibilidade.
- Dados, materiais, bibliotecas e busca da V98.14 preservados. Metadados de versão atualizados.
- Chromium: testes de clique, saída, navegação, dados, fallback, movimento reduzido e perda de contexto aprovados. Buffer 4K conferido. Medições e limitações registradas em docs/VALIDACAO_V9815.md; não há promessa de 60fps em qualquer hardware.

## V98.14 — 01/10/2026
- Abertura WebGL otimizada para reduzir stuttering: shader simplificado, `mediump`, remoção de grain/FBM múltiplo e resolução interna adaptativa de aproximadamente 0,60–0,82x, preservando o visual fluido.
- Título `ENGENHARIA DE PROCESSOS` modernizado com acabamento metálico sutil, linhas técnicas laterais e marcadores de canto; nenhuma mensagem adicional foi incluída.
- Recarregar/abrir o Portal agora remove hash residual e retorna ao início/primeira seção, com `history.scrollRestoration = manual`.
- MES: filtro `Setor` permanece habilitado com `Todas as unidades`; a lista de setores é calculada sobre o recorte de cidade/unidade e pode filtrar transversalmente várias unidades.
- Assistente local refeito em busca híbrida determinística: resolução de cidades, unidades especiais (ICEC, ZAPING, ROSEIRA), setores e códigos; intenções MES; índice textual de Sistemas, Estrutura, Responsabilidades, Processos, Fluxo SAP, Treinamentos e registros MES.
- Perguntas de situação/status MES passam a retornar resumo operacional completo do recorte. Exemplo validado: ICEC retorna 9 registros/pontos, 9 tablets, 100% de conclusão informada e conformidade por critério.
- Referências do Assistente agora podem executar navegação precisa: unidade/registro MES, sistema, responsabilidade, etapa de processo, etapa SAP e pessoa. Registro MES abre diretamente o detalhe correspondente.
- Treinamentos: perguntas procedurais priorizam a seção `Descrição das atividades`, reduzindo respostas genéricas de objetivo/cabeçalho.
- Sugestões do Assistente ganharam scrollbar horizontal visível e compatível com mouse/touch.
- `TEEP_GERAL.xlsx`, `mes-data.js` e `assistente/treinamentos.js` preservados byte a byte em relação à V98.13.
- Sintaxe dos JS alterados validada; 6 consultas funcionais do Assistente e 8 verificações estáticas/integridade concluídas. Chromium integrado não conseguiu acessar localhost neste ambiente e o backend gráfico headless falhou ao inicializar EGL, portanto a medição visual real de frame pacing permanece pendente em equipamento de usuário.

## V98.13 — 01/10/2026
- Abertura refeita como animação procedural própria em WebGL, usando motion backgrounds fluidos apenas como direção visual. Nenhum vídeo, player ou código da Envato é incorporado.
- Efeito fluido local em tons grafite, aço e vermelho, com fallback CSS, resolução adaptativa para desktop/mobile, dispensa por clique/teclado e respeito a `prefers-reduced-motion`.
- A única mensagem da abertura passa a ser `ENGENHARIA DE PROCESSOS`; apresentação nominal de 2,44 s + 0,32 s de fade.
- Regra MES revisada: o Portal passa a exibir 1 ponto de apontamento TEEP para cada máquina/registro documentado no detalhamento; por isso as contagens de máquinas e pontos são iguais nos cartões de cidade e unidade.
- A coluna histórica `Pontos de Apontamento Levantados` da aba `RESULTADO GERAL` permanece preservada em `mes-data.js` e no XLSX somente para rastreabilidade da fonte; não é mais usada como contagem operacional exibida de pontos.
- Assistente local atualizado para responder pontos segundo a mesma regra; tablets e conclusão continuam oriundos do consolidado informado.
- Baseline V98.12 registrada em `docs/BASELINE_V9812_SHA256.json`.
- 12 verificações da revisão concluídas sem falhas finais; WebGL renderizado em Chromium isolado, igualdade máquina/ponto conferida em 4 cidades e 13 unidades.

## V98.12 — 01/10/2026
- Correção do destino de navegação de MES e Fluxo SAP: cabeçalho específico do SAP reconhecido e alturas reais das seções anteriores resolvidas antes da rolagem. Distância comum de 24px da barra.
- Ajuste final após mudanças tardias de layout; gestos manuais cancelam o alinhamento automático.
- Vídeo substituído por Splash Screen SVG/CSS derivada de referência MIT, com fundo #050505, nós #E3000F e texto Engenharia de Processos.
- Apresentação de 2400ms e fade-out posterior de 280ms; ocultação via JavaScript e fallback.
- Materiais de treinamento, dados MES e assistente preservados.
- Resultados de validação em docs/TESTES_V9812.json e docs/VALIDACAO_V9812.md.


## V98.11 — 29/09/2026
- Abertura técnica 2D programada em Full HD, 3 s, com prompt documentado.
- Navegação alinhada ao cabeçalho das seções com intervalo uniforme.
- Painel de treinamento compactado, rolagem interna contida e catálogo com contraste reforçado.
- 21 testes simulados aprovados; dados e materiais preservados.


## V98.10 — 29/09/2026
- Prévia inicial restaurada ao abrir/trocar treinamento.
- Catálogo e conteúdo com altura estável e rolagem vertical interna.
- Vídeo de abertura fornecido integrado sem alteração, com liberação automática e tratamento de falhas.
- Auditoria independente de campos, setores, consolidação e curva; classificação de prontidão e flags de avaliação corrigidas sem modificar respostas originais.
- 18 verificações simuladas aprovadas. Relatórios detalhados em docs/AUDITORIA_V9810.*.


## V98.9 — 29/09/2026
- Base: ZIP recebido nesta data.
- 60 materiais publicados de forma permanente e índice textual regenerado.
- Abertura técnica SVG/CSS breve; hover nos indicadores e critérios MES.
- Estrutura compactada; abas e período da curva na mesma linha.
- Prévia textual com contraste, tamanho e espaçamento de leitura revisados.
- Limpeza de duplicatas e componentes desativados conforme docs/LIMPEZA.md.
- 10 cenários simulados aprovados, dados e materiais preservados.


## V98.8 — 28/09/2026
- Retirada da exclusão de anexos conforme solicitação; banco de dados permanece fora do escopo.
- Redução do espaço entre títulos e percentuais dos cinco critérios de preparação.
- Abas, período, indicadores e legenda reunidos em cinco colunas responsivas.
- 13 cenários simulados aprovados; dados preservados.

## V98.7 — 28/09/2026
- Mapa regional carregado na abertura e camada de destaque limitada a SP/MS.
- Créditos cartográficos com interação por hover e foco.
- Acabamento comum aos blocos MES e evolução reduzida proporcionalmente.
- Removidos os 54 materiais pré-carregados e seu índice textual, mantendo tópicos.
- Botão Excluir visível nos anexos, atualização da contagem e limpeza da prévia.
- Retirado comentário sobre modelo generativo no assistente.
- Dados MES e planilha preservados; 11 cenários simulados aprovados. Fluidez real pendente.

## V98.6 — 28/09/2026
- Retirada integral de edição manual MES e rotas de gravação; Excel volta a ser a única fonte de atualização.
- Auditoria independente de todos os registros, unidades, setores e indicadores; inconsistências do Excel preservadas e documentadas.
- Novo acabamento dos cartões MES, curva S e painel flutuante do mapa.
- Reutilização de marcadores, redução de custo de renderização/cache e atualização do cursor por quadro.
- Assistente local com cálculos MES, recuperação de conteúdo de todas as seções e textos de treinamentos. serviço de geração de texto retirado.
- 54 materiais vinculados permanentemente, com prévia textual para DOCX/PPTX.
- Limpeza de arquivos obsoletos e documentação consolidada.

## Baseline V98.5
Mapa nacional com painel de unidades, curva interativa, classificação de conformidade e edição manual. A edição manual foi substituída pelo fluxo de atualização exclusivamente por Excel nesta versão.
