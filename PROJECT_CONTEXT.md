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

## Síntese desta entrega
- Botão "Voltar às localidades" com largura natural e leitura em uma linha, no mesmo padrão visual de "Voltar ao mapa".
- Contração do bloco "Explorar os setores da seleção" ajustada para igualar a fluidez da expansão.
- Favicon do portal refinado com vermelho mais claro e letra mais robusta para melhor leitura na interface do navegador.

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

# Estado vigente — Portal da Engenharia V98.29

**Recebido:** V98.28 completa. **Versão desta entrega:** V98.29 (09/11/2026). **Baseline auditável:** `docs/BASELINE_V9828_SHA256.json`. Não confundir os marcos anteriores abaixo com o estado entregue agora.

**Ajustes específicos:** `mes/mes-theme.css` remove a rolagem vertical dentro da tabela paginada e do host de setores, deixando a rolagem sob responsabilidade da página. Acrescenta margem de segurança para contorno de foco dos cartões, preservando o carregamento sob demanda. Na tabela, mantém todas as células centralizadas verticalmente, e aplica alinhamento horizontal à esquerda apenas às colunas 1 e 3. `index.html` e `portal-bootstrap.js` atualizam somente os sufixos de cache dos recursos.

**Conteúdo preservado:** 1.385 registros, 13 unidades, 220 registros de Corte e Dobra, 60 treinamentos e todos os vídeos originais. RAG, filtros, mapas, fluxo SAP, estrutura, responsabilidades e exportação XLSX permaneceram sem alterações de lógica ou dados.

**Validação:** 53 verificações funcionais específicas em Chromium e 28 verificações do RAG aprovado; arquivos e vídeos conferidos por SHA-256. Ver `docs/VALIDACAO_V9829.md`. Homologação em navegador e equipamento corporativo ainda pendente.

---

# Estado vigente - Portal da Engenharia V98.28

**Data:** 09/11/2026. **Recebido:** V98.27 completa (191 arquivos). **Em desenvolvimento:** V98.28. **Entrega planejada:** V98.28 completa. O sistema preserva todos os anexos de treinamento e seis videos originais. **Baseline por arquivo:** `docs/BASELINE_V9827_SHA256.json`.

**MES / interface:** `mes/mes-filter-ui.js` fornece menus visuais que sempre abrem abaixo dos cinco campos; preserva os `<select>` nativos ocultos como fonte oficial de valores e `change` para que a logica de filtragem continue identica. Os menus nao impedem a rolagem da pagina. `mes/mes-theme.css` remove o scroll interno de setores e centraliza os dados na tabela. `mes/mes-labels.js` fornece apresentacao consistente dos rotulos em MES e no RAG, mantendo a base operacional inalterada. O setor Corte e Dobra permanece canonizado em 220 registros.

**Mapa e fontes:** `mes/mes-map.js` mostra a atribuicao cartografica em painel curto e clicavel; o inventario MES nao e apontado como fornecedor do mapa. A geometria local/IBGE, OpenFreeMap, OpenStreetMap e OpenMapTiles aparecem somente nos modos de mapa em que se aplicam. O painel fecha ao retirar o cursor, mas nao ao clicar no seu interior. MapLibre de rede externo foi testado com instanciacao simulada usando CSS real.

**Assistente IA:** `assistente/rag.js` e `assistente/consulta.js` seguem como recuperacao local extrativa, com denominacoes exibidas padronizadas para cidade, unidade, setor, tipo e apontamento. A busca indexa tambem termos originais. Nao adicionamos LLM generativo ou atualizacao automatica por arquivo externo.

**Integridade:** 1.385 registros em 13 unidades, 220 registros de Corte e Dobra, 60 materiais publicados, seis videos e exportador XLSX originais intactos. Testes em `docs/VALIDACAO_V9828.md` e scripts `docs/validar-v9828.py` / `docs/validar-rag-v9828.cjs`.

**Limitacoes:** homologacao no equipamento corporativo, Microsoft Excel nativo e carregamento remoto real do mapa nao realizados.

---

# Estado vigente — Portal da Engenharia V98.27

**Data:** 09/11/2026. **Versão recebida:** V98.26 completa. **Versão desenvolvida e entregue:** V98.27. Não foi utilizada a edição com vídeos recomprimidos. **Baseline:** 183 arquivos originais, hashes em `docs/BASELINE_V9826_SHA256.json`; foram alterados somente os módulos diretamente afetados e a documentação.

**Correções funcionais:** o controle de fontes do mapa (`mes/mes-map.js`) recebe eventos reais de mouse no MapLibre/Leaflet, abre por ação explícita, permanece aberto ao clicar dentro e fecha ao sair com o cursor. A posição do botão não muda com a expansão. Os links apontam apenas para origens efetivamente utilizadas; os marcadores MES representam localidades aproximadas, não endereços de máquinas. O cabeçalho/pesquisa superior (`script.js` e `style.css`) não provoca rolagem vertical da página ao digitar nem pelas setas de seleção; preservadas as dimensões do dropdown e o scroll interno. Foram eliminados os filetes vermelhos decorativos dos modais sem retirar suas informações.

**Assistente IA atualizado:** `assistente/rag.js` e `assistente/consulta.js` V98.27 incorporam orientações do fluxo MES e fontes de mapa/Excel, a padronização de Corte e Dobra (220 registros em oito unidades), sinônimos e descrições operacionais por extenso, e recuperação com referências. Não foi implementado LLM generativo, embedding vetorial ou ingestão automática de arquivos novos; trata-se de RAG local extrativo cuja base corresponde ao snapshot publicado.

**Integridade:** 1.385 máquinas/postos, 13 unidades, seis vídeos originais, 60 anexos, XLSX e dados internos intactos. Bibliotecas, servidores, fluxos e arquivo de configuração continuam na arquitetura V98.26.

**Testes:** `docs/validar-v9827.py` (229 checagens), `docs/validar-rag-v9821.cjs` (21 consultas), evidências em `docs/VALIDACAO_V9827.md`. Limitações: homologação em navegador/Windows corporativo e carregamento remoto do mapa ainda pendentes.

---

# Estado atual - Portal da Engenharia V98.26

**Versão recebida:** `facchini-portal-engenharia-processos-v98.25.zip` ORIGINAL (não o pacote com vídeos recomprimidos). **Versão desenvolvida:** V98.26. **Data:** 09/11/2026. A baseline integral de 177 arquivos está em `docs/BASELINE_V9825_SHA256.json`.

**Interface MES:** seletores e filtros preservados, exceto estilização do cabeçalho das cidades e exibição em MAIÚSCULAS no filtro de setores. `mes/mes-labels.js` agora permite expandir abreviações visíveis em nomes e descrições da exploração; o modelo interno permanece byte a byte original, para não invalidar chaves, registros, comparações, relatórios ou exportação. Siglas tecnológicas/famílias desconhecidas não foram expandidas por suposição.

**Créditos do mapa:** `mes/mes-map.js` incorpora um controle reutilizável fechado inicialmente, com links para cartografia e MES. Clique no painel expandido não o fecha; saída do mouse o fecha. O widget é usado tanto na camada vetorial MapLibre como no fallback Leaflet. A biblioteca cartográfica e a geometria continuam preservadas.

**Pesquisa global:** `script.js` posiciona o dropdown em até 760 px, `style.css` espaça título/conteúdo e impede scroll chaining com `overscroll-behavior-y:contain` e guarda de `wheel` nas extremidades. Busca e navegação por resultado mantidas.

**Integridade dos nomes:** 51 entradas de treinamento tiveram somente seus nomes de caminho recuperados do erro de codificação que existia no ZIP original; todos os 60 caminhos agora coincidem exatamente com o catálogo, incluindo seus hashes. Mapeamento em `docs/RECUPERACAO_NOMES_TREINAMENTOS_V9826.json`.

**Pacote:** baseado no ZIP original com todos os vídeos preservados exatamente (bytes e taxa de quadros); nenhum vídeo foi recodificado, removido ou trocado por arquivo de menor qualidade. Resumo e testes em `docs/VALIDACAO_V9826.md`.

---

# Estado atual — Portal da Engenharia V98.25

**Versão-base recebida e analisada:** `facchini-portal-engenharia-processos-v98.24.zip`. **Versão modificada e validada:** V98.25. **Data:** 09/11/2026. Baseline V98.24 (170 arquivos) catalogada em `docs/BASELINE_V9824_SHA256.json`.

**MES — dados:** o snapshot operacional `mes/data/mes-data.js` mantém os 1.385 registros e os mesmos IDs, unidades e centros. Houve alteração pontual em exatamente **220 valores do campo `sector`**: `CORTE DOBRA` (110), `CORTE E DOBRA` (79) e `Corte e dobra` (31) foram normalizados para **`Corte e Dobra`**. São oito unidades industriais; nenhuma máquina foi excluída nem duplicada. O Excel histórico original `mes/data/TEEP_GERAL.xlsx` permanece inalterado para rastreabilidade.

**Nomes:** módulo `mes/mes-labels.js` centraliza capitalização de nomes de unidades e setores para filtros, detalhamento, mapa e exportação. Preserva abreviações conhecidas (p.ex. `ICEC`) e conectivos em minúsculas (`e`, `de`, `do`); os identificadores internos não mudam. A lista expandida de setores continua **em maiúsculas** por decisão visual anterior. Singular/plural dos indicadores corrigido.

**Fontes do mapa:** `mes/mes-map.js` distingue a base operacional MES das informações cartográficas: pontos são posicionados aproximadamente por cidade e não representam coordenadas exatas de cada fábrica; os contornos estaduais vêm da base geográfica local com códigos de UF IBGE. Mapa vetorial usa OpenFreeMap e exibe os créditos licenciados fornecidos pelos tiles OpenMapTiles/OpenStreetMap. O painel da MapLibre continua contraído; o mapa simplificado Leaflet também ganhou painel compacto, fechado por padrão.

**Exportação:** `mes/exportar-xlsx.js` gera quatro folhas. Inventário: **A1:K1390**, exatamente 1.385 registros a partir da linha 6; as colunas L:XFD estão ocultas, assim como as linhas não preenchidas após o limite usado. Resumos: A:M, com categoria adicional **outros/sem informação** para apontamento (171 vazios e um `Indefinido`), evitando omissão nos totais. LEIA-ME: A:B. Todas as folhas têm dimensões específicas e linhas posteriores ocultadas por `zeroHeight` no OOXML. Referência explícita ao nome do XLSX histórico foi retirada do arquivo exportado, sem afetar a procedência técnica preservada internamente. A planilha continua editável: para novos registros, inserir linhas antes da última linha visível ou reexibir linhas conforme necessário.

**Integrações preservadas:** dados dos 60 materiais publicados, IA/RAG extrativa local, Script principal, navegação, filtros não relacionados, bibliotecas, servidor Python e ativos audiovisuais permaneceram byte a byte iguais aos da V98.24. Parâmetro de cache das importações do navegador atualizado para `98.25.0`; `mes/mes-labels.js` é carregado antes do mapa, exportador e interface MES.

**Validação executada:** 69/69 checagens de regressão em Chromium, XML SpreadsheetML, openpyxl, hashes e contagens, além das 21 perguntas do conjunto RAG. Evidências: `docs/TESTES_V9825.json`, `docs/VALIDACAO_V9825.md`, `docs/INTEGRIDADE_V9825.json`. Pendente homologação em Microsoft Excel nativo, servidor corporativo e placa gráfica real.

---

# Estado atual — V98.24

**Versão efetivamente recebida:** V98.23 (`facchini-portal-engenharia-processos-v98.23.zip`). **Versão em desenvolvimento e entrega:** V98.24. **Data:** 09/11/2026. O ZIP V98.23 foi extraído integralmente e recebeu o manifesto de baseline `docs/BASELINE_V9823_SHA256.json`.

**Mudanças específicas:** a atribuição MapLibre (canto inferior direito do mapa) começa contraída, sem abertura por hover/foco, e mantém acesso por interação explícita; o total operacional de 1.385 máquinas/postos aparece à direita dos indicadores de seleção e antes do botão Excel, que fica alinhado à direita. A contagem de registros filtrados continua independente do total cadastrado.

**Preservação:** nenhuma alteração em `mes/data/mes-data.js`, `mes/data/TEEP_GERAL.xlsx`, `mes/exportar-xlsx.js`, `assistente/`, `treinamentos/` ou bibliotecas do mapa; navegação e filtros existentes permanecem com a mesma lógica. Consulte `docs/VALIDACAO_V9824.md`.

---

# Estado atual — V98.23

**Versão efetivamente recebida e analisada:** V98.22 (`facchini-portal-engenharia-processos-v98.22.zip`). **Versão implementada, validada e entregue:** V98.23. **Data:** 09/11/2026. A V98.22 foi preservada como baseline integral; os 1.385 registros, 13 unidades, ativos de treinamentos e mecanismo de RAG continuam intactos.

## Implementações da V98.23
- `mes/mes-theme.css`: painel “Navegue pelas cidades” com layout refinado, ícones e feedback visual em hover/foco/seleção. Cartões de fábricas e linhas da tabela com comportamento visual consistente, mantendo seleção sem rolagem involuntária. Respeita `prefers-reduced-motion`.
- `mes/mes.js`: dados da seleção de cidades e fábricas exibidos em cartões com hierarquia e indicação de seleção; nomes dos setores visualmente em letras maiúsculas sem alterar chaves/identificadores originais; legenda de exportação simplificada, sem “base integral”. Mantidos carregamento progressivo de setores, paginação e navegação.
- `mes/exportar-xlsx.js`: exportação XLSX local com quatro abas — Inventário MES, Resumo unidades, Resumo setores e LEIA-ME. Inventário com onze colunas (A:K), excluindo ID e colunas históricas; LEIA-ME reorganizado por seções, com orientações revisadas e sem autofiltro desnecessário.
- **Risco de correspondência:** a retirada do ID do Excel impede correspondência determinística por ID quando o arquivo volta editado. Para futuras atualizações, usar reconciliação supervisionada por centro de trabalho, unidade e atributos; divergências, duplicidades e exclusões exigem validação manual. IDs permanecem no snapshot original e não são publicados no arquivo Excel.
- **Preservação:** `mes/data/mes-data.js`, `mes/data/TEEP_GERAL.xlsx`, material de treinamento, RAG e recursos de navegação não foram alterados. Nenhuma API ou biblioteca adicional.
- **Validação:** 51/51 verificações em Chromium/Playwright/openpyxl, sendo 45 testes de interface, exportação e layout e 6 de hover real; quatro XML das abas e relacionamentos conferidos. Ver `docs/VALIDACAO_V9823.md`.

---

# Estado atual — V98.22

**Baseline efetiva:** `facchini-portal-engenharia-processos-v98.21.zip` (entrega anterior, 09/11/2026). **Versão desenvolvida e entregue nesta evolução:** V98.22. **Versão anterior entregue:** V98.21. A V98.22 corrige exclusivamente a conformidade da exportação XLSX, orientação para reconciliação futura e cache de recursos; preserva a arquitetura, as 1.385 máquinas/postos e o Assistente IA da V98.21.


## V98.22 — exportação Excel e rotina para atualização supervisionada
- Causa-raiz do erro de abertura no Microsoft Excel: `mes/exportar-xlsx.js` serializava `<mergeCells>` antes de `<autoFilter>` em todos os `sheet*.xml`. SpreadsheetML OOXML requer o inverso. O ZIP e a sintaxe XML estavam válidos, porém o conteúdo violava a sequência do esquema.
- O método `worksheet()` agora coloca `<autoFilter>` imediatamente após `<sheetData>` e antes de `<mergeCells>`, mantendo os mesmos estilos e dados. O HTML usa `?v=98.22.0` para evitar o código anterior em cache.
- `LEIA-ME` acrescentou instruções sobre reenvio da planilha integral; editar a planilha não persiste alterações no Portal. A aba autoritativa para comparação é `Inventário MES`, com chaves de identidade na coluna L, sem modificar M/N (origem histórica). Exclusões dependem de uma base integral, jamais de uma extração filtrada. Ver `docs/ATUALIZACAO_INVENTARIO_MES_V9822.md`.
- Validação: 35/35 checagens automatizadas Chromium; cinco folhas com sequência OOXML exigida, 1.385 IDs únicos, filtros, código texto, totais, células formatadas e controle de erros JS. Sem homologação em Microsoft Excel nativo/servidor industrial.

## MES — expansão, filtros e exportação
- `mes/mes.js`: o painel principal de setores só instancia seus grupos após abrir. A renderização é fatiada por `requestAnimationFrame` em até 10 resumos por quadro e os 24 primeiros botões de cada grupo só são criados após a abertura da respectiva linha. O fechamento agenda a remoção no período ocioso. Um listener delegado cobre os grupos; ao paginar o estado é preservado. Alterações de filtros invalidam exclusivamente a composição de setores, e os dados subjacentes não são modificados.
- `mes/mes-theme.css`: toolbar com indicador e botão de exportação, espaçamento de painel/paginação alinhado, regras de contenção CSS e tratamento responsivo.
- `mes/exportar-xlsx.js` (novo): exportador 100% local de XLSX OOXML/ZIP armazenado. Não depende de internet ou bibliotecas externas. A ação exporta **todos os 1.385 registros** do snapshot, mesmo com filtros ativos. São 5 abas: inventário, consolidação por unidade, por setor, histórico dos campos originais e dicionário. IDs, CTs e códigos são texto, com Excel filtrável e células formatadas. Os percentuais da fonte antiga permanecem com rotulagem histórica, não atual.

## Assistente IA — RAG extrativo verificável
- `assistente/rag.js` (novo) recupera fontes reais usando índice invertido, BM25, normalização, termos alternativos, priorização contextual e trechos. Indexa: Sistemas (5), Estrutura (37), Responsabilidades (8), Processos (7), Fluxo SAP (22), Treinamentos (3.110 entidades, contendo todos os 3.041 blocos de texto e 60 materiais), MES (1.402: registros, unidades e cidades). **Total: 4.591 entradas** sobre o snapshot publicado, sem integração com fontes externas.
- `assistente/consulta.js`: preserva o módulo de contagens MES e respostas determinísticas, acrescendo RAG para pesquisas abertas e treinamento procedural, com referências acionáveis à seção, objeto ou arquivo original; corrige ambiguidade `produção`/`versão de produção`.
- Trata-se de recuperação de informação com **síntese extrativa**, não geração livre por LLM. Não responde por inferência além das fontes; vídeos não são transcritos, documentos não publicados não são lidos e conteúdo histórico MES não é apresentado como estado operacional atual. O corpus se atualiza ao republicar o pacote e atualizar os dados de origem.

## Integridade e evidências
- `index.html` e `portal-bootstrap.js` carregam o módulo de exportação antes do MES e o novo recuperador antes do Assistente, mantendo a ordem de inicialização da V98.20. `script.js` preserva os handlers de navegação/referência, atualizando apenas mensagens/identidade do assistente.
- Dados e documentos existentes preservados. A consulta de códigos/nomes e a exportação seguem diretamente as fontes `MES_DATA`, `MES_GEOGRAPHY` e objetos de conteúdo já publicados.
- Baseline `docs/BASELINE_V9820_SHA256.json`; validação `docs/VALIDACAO_V9821.md`, resultados `docs/TESTES_V9821.json`, detalhes `docs/RAG_LOCAL_V9821.md` e integridade `docs/INTEGRIDADE_V9821.json`.
- Validação Chromium realizada com recursos reais carregados em memória (política de acesso bloqueou `file://` e HTTP no navegador do ambiente de testes), inclusive desktop e celular. Também foram testados os 21 exemplos de consultas no runtime Node e o arquivo XLSX real com openpyxl. Ficam pendentes homologação em servidor e dispositivos reais, mapa remoto e avaliação de desempenho em hardware físico.

---

# Estado atual — V98.20

**Base recebida:** V98.19 (ZIP original disponibilizado em 06/11/2026). **Nova versão de trabalho:** V98.20 (09/11/2026). Esta entrega substitui a V98.19 como baseline operacional após sua aceitação.

## MES: layout e interação atuais
- A base operacional possui **1.385 máquinas e postos**, distribuídos em **13 unidades** e **quatro cidades**. A interface exibe somente um indicador consolidado de máquinas e postos; contadores de pontos ou tablets não competem com ele. Os valores de implantação contidos na fonte continuam históricos.
- Cartões de cidade, incluindo **Todas as cidades**, ficam numa faixa acima do mapa. A cartografia ocupa toda a largura da área MES. A seleção de cidade ou unidade pelos cartões/filtros apenas atualiza o estado, sem rolagem automática.
- Os marcadores geográficos abrem painel de fábricas; escolher uma fábrica do painel chama `MES_PORTAL_NAVIGATE` e desloca **diretamente ao detalhamento**, uma única vez. O fechamento do painel ao tirar o cursor dele é imediato; a travessia entre pin e painel mantém tolerância curta de 180 ms para não perder o alvo.
- No módulo MES, o apontamento armazenado como `Semi.auto` aparece **“Semi-automático”** em filtros, setores, tabela, diálogo, busca e respostas do assistente. O conteúdo bruto não sofre substituição.
- `renderDetail()` atualiza tabela e paginação sem remontar os setores enquanto os filtros permanecerem iguais. `updateSectorGroups()` invalida a lista apenas quando cidade/unidade/setor/tipo/apontamento/busca mudam. Os botões dos setores são instanciados em lotes de **até 36**, com comando **Mostrar mais**; fechamento descarrega os itens para reduzir DOM. O detalhamento preserva todos os registros ao filtrar, paginar ou carregar lotes.
- `updateUnitCards()` mantém os cartões de unidade enquanto a cidade não mudar. O assistente informa o total operacional sem repetir contadores equivalentes de tablets/pontos e sugere “Máquinas por cidade”.

## Preservação, dependências e rastreabilidade
`mes/data/mes-data.js`, `mes/data/TEEP_GERAL.xlsx`, assets cartográficos, bibliotecas, treinamentos (60 materiais) e fontes existentes não foram alterados. Não há alteração de dados, autenticação, API, banco, nova dependência ou estrutura externa. A aplicação permanece SPA HTML/CSS/JS com servidor local opcional para disponibilizar os ativos.

**Arquivos principais impactados:** `mes/mes.js`, `mes/mes-map.js`, `mes/mes-theme.css`, `assistente/consulta.js`, `index.html`, `portal-bootstrap.js`, `script.js`, `README.md`, `CHANGELOG.md`, `PROJECT_CONTEXT.md` e novos registros de validação em `docs/`.

**Controle técnico:** `docs/BASELINE_V9819_SHA256.json`, `docs/INTEGRIDADE_V9820.json`, `docs/TESTES_V9820.json` e `docs/VALIDACAO_V9820.md`. A execução de navegador simulou carga local de recursos HTML/CSS/JS para validar MES sem acesso a servidor HTTP, cujo carregamento integral de rede não foi homologado neste ambiente.

---

# Estado atual — V98.19

Base recebida e última entrega anterior: V98.18. Versão desta evolução: V98.19, de 06/11/2026.

## MES em operação
A implantação foi declarada concluída pelo responsável pelo portal. O módulo passa a ser uma consulta do inventário por cidade, unidade, setor, tipo de centro de trabalho e apontamento. Os 1.385 registros incluem máquinas e postos manuais, distribuídos em 13 unidades; nenhum registro é descartado por avaliações antigas.

Foram removidos da interface os percentuais de conclusão, cobertura tablets/pontos, barras de progresso, Curva S/planejado × realizado, prontidão, critérios, filtros de status e avaliações das linhas, grupos de setor e diálogo. O detalhamento mantém código CT, descrição, grupo de máquina, unidade, setor, tipo, apontamento, grupo de setor e galpão quando existentes. Quantidades absolutas de tablets permanecem como informadas na base; não se infere um tablet por máquina.

`mes/data/mes-data.js` e `TEEP_GERAL.xlsx` permanecem intactos. Percentuais, avaliações, datas e observações da implantação são históricos da fonte e não representam pendências atuais. Não foram sobrescritos por valores inventados de 100%. Treinamentos, geografia, bibliotecas e abertura permanecem preservados.

## Seleção e navegação
`selectCity` atualiza o mapa e revela os dados abaixo, sem `scrollTo` nem transferência de foco para o detalhamento. A seleção de fábrica pelo painel do mapa e pelos cartões também preserva a posição da página. Os cartões de cidade são atualizados sem recriar seus elementos, conservando o foco e a posição da lista.

O mapa conta todos os registros da unidade; deixou de excluir registros por critérios de implantação. `MES_PORTAL_NAVIGATE` continua destinado à navegação explícita do Assistente e mantém um único destino direto para o detalhamento. Referências antigas a componentes removidos passam a abrir a seção correspondente; o histórico da conversa é preservado. A margem da navegação usa apenas a parte visível da barra superior, inclusive quando ela sai da tela no celular.

## Arquivos e dependências
- `mes/mes.js`: renderização do inventário, filtros, tabela paginada, modal e seleção sem rolagem.
- `mes/mes-map.js`: totais e cartões do painel cartográfico sem conformidade histórica.
- `mes/mes.css`: leitura das cinco colunas operacionais.
- `assistente/consulta.js`: consulta do inventário e resposta de implantação concluída para perguntas antigas de progresso.
- `index.html`: título MES, sugestões do assistente e versão dos recursos.
- `script.js`: índice da busca, metadados e destino alternativo para referências antigas.
- `portal-bootstrap.js`: versão dos recursos; sequência de inicialização preservada.

Não há migração de armazenamento nem nova dependência de execução. A arquitetura continua HTML/CSS/JavaScript e dados locais somente para consulta. A referência da evolução recebida está em `docs/BASELINE_V9818_SHA256.json`.

Validação desta versão: `docs/VALIDACAO_V9819.md` e `docs/TESTES_V9819.json`. Os registros abaixo são históricos e podem descrever comportamentos substituídos nesta revisão.

---

# Estado atual — V98.18

Base: V98.17 entregue nesta conversa. Esta revisão é restrita ao Assistente IA e à navegação acionada pelas referências das respostas.

O catálogo de perguntas rápidas passou de 4 para 11 sugestões. Todas foram executadas contra os dados publicados e retornaram respostas específicas, sem cair na resposta genérica. A faixa continua horizontal, mas não usa mais `scroll-snap`, que deslocava o início em 16 px. Ao abrir o painel, `scrollLeft` é restaurado para zero imediatamente, no próximo frame e antes do foco no campo.

As referências do Assistente agora usam o mesmo cálculo de cabeçalho das abas. Ações de seção chamam `scrollToSection`; sistemas, responsabilidades, processos, etapas SAP, cargos e alvos específicos usam destino direto com 24 px de margem; pessoas abrem seu diálogo após alinhar Estrutura. O botão da Curva S aponta para `#mesEvolution`, não apenas para o início do MES. O estado ativo do cabeçalho é consolidado ao terminar a navegação.

`MES_PORTAL_NAVIGATE` não passa mais pelo mapa. O detalhamento é exibido, o layout é consolidado em um frame e ocorre um único `scrollTo` direto para `#mesDetail`, com 16 px abaixo do cabeçalho. A ancoragem automática fica temporariamente suspensa e o foco/modal é aplicado depois da rolagem suave, para não interromper o movimento.

Validação: `docs/VALIDACAO_V9818.md`, `docs/TESTES_V9818.json` e `docs/TESTES_V9818_SMOOTH.json`. Baseline com hashes: `docs/BASELINE_V9817_SHA256.json`. Dados MES, materiais de treinamento, geografia e bibliotecas foram preservados.

---

# Estado atual — V98.17

Base: V98.16 entregue nesta conversa. A correção trata exclusivamente da ordem visual de abertura e da entrada progressiva do hero.

`html.portal-opening` existe desde o HTML e aplica uma proteção de visibilidade antes dos recursos externos. O overlay `portalIntro` não possui mais `hidden` inicialmente. Suas animações ficam pausadas até `portal-intro--running`. O evento `animationstart` da saída aplica `portal-revealing`, removendo a proteção e iniciando a entrada de título, descrição, ações, indicadores e olho sob o fade da splash. O evento de término continua disparando a inicialização escalonada da V98.15. O watchdog e a recuperação do bootstrap liberam a cobertura em falhas de inicialização.

A entrada usa somente opacity e transform, com duração nominal de 640ms e atrasos de até 120ms. Começa em opacidade 0,2 sob a cobertura ainda opaca, para evitar conteúdo totalmente vazio caso um quadro atrase. Não depende de `initReveal`. A regra de pausa geral é sobreposta apenas nos cinco elementos de entrada. Os rotores internos do olho continuam com seu movimento próprio. Movimento reduzido dispensa os efeitos. A proteção também tem uma alternativa noscript para não ocultar permanentemente o conteúdo estático.

O reset de hash e de posição agora acontece antes da revelação, além do reset histórico em script.js. Os indicadores iniciais 05/08/07 continuam sendo sincronizados por renderMetrics depois da carga.

Validação: docs/VALIDACAO_V9817.md e docs/TESTES_V9817.json. Baseline com hashes em docs/BASELINE_V9816_SHA256.json. Dados MES, treinamentos, geografia, bibliotecas e busca permanecem idênticos à V98.16. Histórico anterior abaixo.

---

# Estado atual — V98.16

Base exclusiva: V98.15 entregue nesta conversa. Revisão pontual da passagem da abertura para o hero. `hero-copy` e `hero-visual` estão visíveis desde o HTML, atrás do overlay opaco, sem as classes `reveal`/`reveal-delay`. Não recolocar essas classes nesses dois contêineres: elas causavam o intervalo em branco enquanto o bootstrap aguardava os scripts.

Os números 05/08/07 são a fotografia inicial dos dados publicados; `renderMetrics` continua calculando os totais ao carregar. Em futuras alterações dos cadastros, atualizar também estes três valores iniciais no HTML. O evento de conclusão da abertura aplica `portal-intro-finished`, liberando os rotores CSS do hero imediatamente. A inicialização pesada continua após a abertura, como na V98.15; disponibilidade das interações completas continua vinculada a `PORTAL_READY`.

Testes executados em Chromium: cenário normal, atraso artificial de 4 segundos na entrega de script.js e móvel 390×844 com movimento reduzido. No instante de conclusão da abertura, ambos os lados apresentaram opacidade 1 e indicadores 05/08/07, inclusive com `PORTAL_READY=false`. Rotores em execução no modo normal e pausados com movimento reduzido. Captura visual inspecionada. Sintaxe de portal-intro.js, portal-bootstrap.js e script.js aprovada. JSON: docs/TESTES_V9816.json. Nenhuma medição nova de FPS é declarada.

Baseline SHA-256 em docs/BASELINE_V9815_SHA256.json. Dados MES, treinamentos, bibliotecas, fontes e lógica de busca preservados byte a byte. Histórico anterior abaixo.

---

# Estado atual — V98.15

Esta revisão parte exclusivamente de `facchini-portal-engenharia-processos-v98.14.zip`. Corrige a dispensa por clique e reduz custos concorrentes da abertura e dos fundos. O desenho da abertura, os dados MES, os materiais e a busca determinística da V98.14 estão preservados.

Novidade estrutural: `portal-bootstrap.js` substitui as dez tags de execução imediata por carregamento ordenado após `portal:intro-complete`. Os arquivos são preloaded durante a abertura. `script.js` expõe `PORTAL_INITIALIZED`, aguardado pelo bootstrap antes de liberar o portal. Não recolocar os dez scripts de aplicação diretamente no HTML junto do bootstrap, pois isso duplicaria sua execução.

Detalhes, evidências e limites: `docs/VALIDACAO_V9815.md`, `docs/MEDICOES_V9815.json` e `docs/BASELINE_V9814_SHA256.json`. Validação funcional realizada em Chromium com GPU em software; desempenho em GPU física permanece dependente do equipamento. Os registros abaixo descrevem o histórico recebido da V98.14, não a validação desta revisão.

---

# Portal da Engenharia de Processos — V98.14

## Base desta revisão
Baseline desta revisão: entrega V98.13. Manifesto: `docs/BASELINE_V9813_SHA256.json`. A V98.14 preserva os dados MES, planilha TEEP, catálogo de treinamentos e regras V98.13; evolui desempenho da abertura, comportamento de recarga, filtros MES e o mecanismo local do Assistente IA.

## Arquitetura atual
- index.html, script.js e style.css: navegação, sistemas, estrutura, responsabilidades, processos, fluxo SAP e treinamentos.
- portal-polish.css: ajustes visuais desta revisão, incluindo estrutura, prévia textual, indicadores e hover do MES.
- portal-intro.css e portal-intro.js: abertura procedural própria em WebGL 1, sem vídeo externo. V98.14 reduz custo de fragment shader e renderiza em resolução interna adaptativa (aprox. 0,60–0,82x) para ganhar fluidez; fallback CSS permanece. O título recebeu acabamento técnico moderno sem texto adicional. Apresentação nominal de 2440ms + 320ms de fade.
- mes/mes.js, mes/mes.css, mes/mes-theme.css: consulta de indicadores, unidades, setores, registros e curva. Regra 1:1 máquina/ponto preservada. V98.14 permite selecionar setor mesmo com Todas as unidades e expõe navegação interna precisa para referências do Assistente.
- mes/mes-map.js, mapa.config.js, assets/geografia.js, vendor: cartografia regional, inicialização imediata, créditos e marcadores. Internet/WebGL necessários para mapa detalhado; alternativa local mantida.
- mes/data/mes-data.js e TEEP_GERAL.xlsx: base publicada e planilha de origem preservadas sem reescrita. `summary.points` conserva os valores históricos da aba RESULTADO GERAL, mas a interface V98.13 deriva os pontos operacionais do detalhamento para cumprir a regra 1:1 com as máquinas exibidas.
- treinamentos/: 60 arquivos originais em nove tópicos, servidos diretamente pelo portal.
- assistente/treinamentos.js: catálogo persistente com caminhos exatos, hashes e 3.041 blocos textuais extraídos de DOCX/PPTX. PDFs/imagens/vídeos não são transcritos; prévia textual não reproduz imagens e formatação Office.
- assistente/consulta.js: mecanismo local determinístico híbrido (entidades + intenções + índice textual). Indexa todas as áreas publicadas e os blocos textuais de treinamentos, reconhece aliases e entidades MES e retorna referências acionáveis para itens específicos. Não utiliza LLM nem API externa.
- portal_server.py e portal.config.json: arquivos estáticos e saúde dos sistemas; sem endpoints para editar MES ou excluir materiais.

## Publicação dos treinamentos
O catálogo é carregado antes do assistente e de script.js. Materiais da pasta permanecem após recarregar, em todos os computadores que acessam esta distribuição. Não há banco. Novos arquivos colocados manualmente na pasta precisam também ser incluídos no catálogo; o navegador não varre diretórios automaticamente. Anexar material na interface continua temporário para a sessão; não grava no servidor. Não existe botão de exclusão.

## Limpeza
Ver docs/LIMPEZA.md. Mantidas licenças, dependências cartográficas, materiais e fonte Excel. Relatórios históricos e componentes de edição/upload desativados saíram da distribuição.

## Verificação desta entrega
- `node --check`: `portal-intro.js`, `script.js`, `mes/mes.js` e `assistente/consulta.js` sem erro de sintaxe.
- 6 consultas funcionais do Assistente executadas em runtime Node com os dados reais publicados: situação ICEC, código de máquina, Fluxo SAP, Responsabilidades, São José do Rio Preto e procedimento de cadastro de roteiro.
- 8 verificações estáticas aprovadas: setor com Todas as unidades, navegação MES para o Assistente, reset de hash/scroll, referências precisas, scrollbar horizontal, otimização do shader, cache V98.14 e existência dos scripts referenciados.
- `TEEP_GERAL.xlsx`, `mes-data.js` e `assistente/treinamentos.js` conferidos por SHA-256 e idênticos à V98.13.
- Tentativa de validação integrada no Chromium do ambiente falhou por bloqueio de acesso a localhost; uma tentativa `file://` também não conseguiu inicializar EGL/ANGLE no modo headless. Portanto, a melhoria de fluidez foi validada por redução objetiva de custo de shader e sintaxe, mas o frame pacing real deve ser observado no navegador final do usuário.

## V98.10 — correções e auditoria
- renderTrainingDetail chama explicitamente a prévia vazia após desenhar a lista. A região training-detail-scroll contém introdução e materiais; cabeçalho permanece fora da rolagem. Catálogo e conteúdo: altura clamp(620px,82vh,820px); em telas até 700px, 600px. Não há crescimento com o número de anexos.
- Fundo inicial claro, texto contrastante; prévia de 440px (380px no celular), conteúdo com rolagem própria.
- 18.005 campos A:M, 1.385 associações de setor, 13 linhas consolidadas, totais e 22 períodos conferidos. Três descrições vazias possuem placeholder explícito. Nenhuma divergência de importação.
- 84 registros antes agrupados como parcialmente conformes possuíam apenas respostas positivas e ausentes: agora avaliação incompleta. 76 registros sem resposta válida possuem assessmentMissing=true (antes apenas 28); 89 têm avaliação parcial. 1.010 respostas negativas preservadas.
- Resumo final: 896 completos, 257 parciais com inadequação confirmada, 72 com inadequação e sem conformidade confirmada, 160 com avaliação incompleta/ausente. Fonte não alterada; não inferida conformidade a partir de descrição ou observação.
- 18 verificações simuladas aprovadas, incluindo ciclo do vídeo e fallback. Sintaxe, referências, hashes e integridade ZIP conferidos. Download de Chromium falhou por conteúdo inválido no ambiente: inspeção visual final, reprodução real em navegador e medição de fluidez ainda pendentes. O arquivo MP4 foi inspecionado por metadados e frame.

## V98.11 — abertura e refinamento de Treinamentos
- Substituído o vídeo anterior por desenho técnico 2D em Full HD/30 fps, duração exata de 3 s, sem áudio. Prompt e método de execução: docs/PROMPT_ABERTURA_V9811.md. Não houve geração de vídeo por IA.
- Navegação usa a posição de layout do cabeçalho de cada seção, desconsiderando transforms de entrada, com distância uniforme de 24px abaixo da barra fixa.
- Eliminada soma de margens antigas com gaps novos; conteúdo com intervalos de 10px, cabeçalho compacto e textos legíveis.
- overscroll-behavior-y:contain apenas em training-detail-scroll; catálogo e página mantêm comportamento próprio.
- Itens inativos com fundo azul-cinza, bordas mais definidas e texto escuro. Estado selecionado preservado, foco visível.
- 21 testes simulados passaram; sintaxe JS validada; vídeo inspecionado por frame e FFprobe (1920 × 1080, 30 fps, 3 s). Materiais, índice do assistente e dados MES idênticos à V98.10. ZIP íntegro.
- Limitação: testes DOM/CSS não substituem verificação visual e gestos de rolagem no navegador real, indisponível neste ambiente.

## V98.14 — fluidez, filtros e Assistente local
A abertura mantém o conceito procedural da V98.13, mas usa um shader mais barato e resolução interna adaptativa para reduzir carga de GPU. O título permanece como única mensagem e recebeu moldura/linhas técnicas discretas.

A navegação inicial agora é determinística: ao carregar/recarregar, hash e restauração de rolagem são neutralizados e o Portal volta ao início.

No MES, `Setor` deixa de depender da escolha de uma unidade e pode filtrar o conjunto de Todas as unidades. O Assistente passa a resolver entidades MES (incluindo ICEC) e produzir resumos de situação. O índice local incorpora Sistemas, pessoas/estrutura, Responsabilidades, Processos, Fluxo SAP, Treinamentos e registros MES. Botões de referência carregam metadados de ação para navegar ao item exato quando existe alvo específico.

## V98.13 — abertura fluida e regra de pontos MES
A referência Envato é tratada exclusivamente como direção visual. A abertura não baixa nem incorpora o vídeo original: o fundo é calculado em tempo real por shader WebGL local, com duas fitas orgânicas principais, refração/realce simulados e fallback CSS. O canvas limita a densidade de pixels em dispositivos de toque para reduzir custo de GPU.

No MES, a regra de negócio informada nesta revisão estabelece correspondência 1:1 entre a quantidade apresentada como máquinas documentadas e pontos de apontamento TEEP. Assim, os cartões gerais, de cidades e de unidades derivam `pontos` da mesma coleção detalhada usada para a contagem de máquinas. Tablets e percentual de conclusão continuam vindo do consolidado da planilha. Os antigos valores `summary.points` não foram apagados nem reescritos para preservar rastreabilidade da fonte.

## V98.12 — navegação e abertura
O Fluxo SAP usa .sap-flow-heading, ausente no seletor anterior. Seções com content-visibility:auto usavam altura provisória de 900px, alterando o destino de MES durante a primeira rolagem. Ao navegar, as seções diferidas anteriores e a seção de destino passam a usar suas alturas reais; o cabeçalho é medido sem transform de entrada. O destino considera a borda inferior real da barra mais 24px. O ajuste limitado a 2,5s corrige alterações tardias e cessa imediatamente quando o usuário interage.

Splash: adaptação do Constellation map (SVG Animation Lab, MIT). Sete linhas e sete nós, sem canvas, vídeo, biblioteca externa, filtros ou loop JavaScript de animação. Fundo radial estático, nós #E3000F e única mensagem Engenharia de Processos. Evento animationend do fade encerra; fallback em 2880ms impede overlay permanente. Os tempos são nominais do navegador; não se promete 60fps em todo equipamento.

Validação corrente: consultar docs/VALIDACAO_V9812.md; seções históricas acima descrevem exclusivamente versões anteriores.
