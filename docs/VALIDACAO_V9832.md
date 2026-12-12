# Validação V98.32 — 10/11/2026

## Baseline e escopo

- **Versão efetivamente recebida:** V98.31 completa, ZIP original, com 229 arquivos. Hashes preservados em `BASELINE_V9831_SHA256.json`.
- **Versão desenvolvida:** V98.32, evolução restrita da interface MES e dos créditos do mapa.
- **Código alterado:** `mes/mes.js`, `mes/mes-theme.css`, `index.html` e `portal-bootstrap.js` (sufixo de cache `98.32.0`).

## Correções

1. **Fontes do mapa:** área dos quatro hiperlinks cartográficos reduzida de 248px para 216px e diminuição do preenchimento interno. Nenhuma fonte ou URL foi removida; no mapa simplificado, permanece apenas IBGE, conforme a fonte real dessa camada.
2. **Exploração de setores:** painel passa a aparecer imediatamente **abaixo do setor escolhido**, dentro do seu contêiner, e não como janela modal/flutuante independente da lista. A lista é um **dropdown ancorado**, que se sobrepõe temporariamente às linhas seguintes, em vez de deslocar a página. Essa escolha é intencional para evitar a repintura causada pela alteração do tamanho de um documento muito longo. Clique na mesma seta, Escape ou clique fora fecham a lista.
3. **Paginação sob demanda:** até 8 máquinas por página no desktop, 6 em tablet e 4 em celular; todos os registros permanecem acessíveis. Os detalhes de cada máquina continuam abrindo na interface já existente. Rolagem principal liberada; nenhum scrollbar vertical foi introduzido na lista.

## Evidências e limites

- **51/51 verificações funcionais** em Chromium/Playwright, descritas em `docs/saida-testes-v9832/TESTES_V9832.json`; incluem setores grandes (195 registros), paginação, detalhes de máquina, fechamento com mouse e teclado, alternância de filtros, rolagem e larguras 1500px, 980px, 390px e 350px.
- **28/28 verificações de regressão do Assistente IA** (`node docs/validar-rag-v9828.cjs`); índice de 4.598 referências, sem alterações na lógica ou dados do RAG.
- **Medições locais finais:** maiores intervalos por quadro de 17–33ms em seis aberturas/fechamentos, sem tarefas longas registradas. A alternativa que deslocava as linhas apresentou aproximadamente 250–300ms nas medições comparativas. Detalhes em `PERFORMANCE_V9832.json`.
- **Integridade:** 221 arquivos idênticos aos da baseline e oito arquivos atualizados de código/documentação. Os seis vídeos e todos os conteúdos de treinamento, dados MES, Excel, bibliotecas e índices do Assistente IA foram mantidos sem alteração de bytes.
- **Homologação pendente:** hardware/navegador corporativo, mapas vetoriais online e carregamento integral pelo servidor corporativo. A validação da interface utilizou recursos locais carregados diretamente em Chromium; a tentativa de `file://` sofreu uma navegação que impediu a checagem do bootstrap completo.
