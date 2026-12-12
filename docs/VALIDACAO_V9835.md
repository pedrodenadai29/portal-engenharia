# Validação V98.35 — 10/11/2026

## Escopo e metodologia

- Base ZIP integral V98.34 verificada por CRC antes da alteração.
- Interface executada em **Chromium headless**, com carga real dos módulos locais e mapa externo simulado para estabilidade do ensaio.
- 29 verificações funcionais automatizadas em `docs/validar-v9835.py`; evidência em `docs/saida-testes-v9835/TESTES_V9835.json` e capturas para desktop e celular.
- **28 verificações do Assistente IA/RAG** executadas por `node docs/validar-rag-v9828.cjs`, sem modificações no índice ou nas fontes nesta rodada.
- Teste complementar de scroll com preferência normal (sem redução de movimento): ao selecionar **Mirassol**, o mapa ficou posicionado **15,6 px abaixo do cabeçalho**; a navegação por fábrica via `MES_PORTAL_NAVIGATE` continuou levando ao detalhamento aproximadamente **15,9 px abaixo do cabeçalho**.

## O que foi comprovado

1. Seleção de localidade superior atualiza os filtros e leva ao mapa, inclusive para “Todas as cidades”.
2. A lista de máquinas acompanha o setor no fluxo do documento: ao abrir, **a altura da página e a posição das linhas subsequentes aumentam**; ao fechar, retornam.
3. O setor de teste **USINAGEM 1** tem 195 registros, exibindo 8 por página em desktop, 6 em tablet e 4 no celular. Paginação, detalhes de máquina, fechamento por seta/Escape e rolagem da página continuam disponíveis.
4. Inventário operacional preservado: 1.385 registros, 13 unidades e 220 registros agrupados em “Corte e Dobra”.
5. Nenhum erro JavaScript durante as verificações; a expansão não introduziu overflow horizontal adicional.

## Desempenho e limites

Em 5 alternâncias locais do setor grande, a duração síncrona do clique ficou entre 0,2 e 0,9 ms, mas o intervalo máximo entre quadros ficou entre **183 e 217 ms**; o maior trabalho longo observado foi de aproximadamente 208 ms. Esse custo decorre do rearranjo da extensa página quando as opções seguintes precisam descer. Não há animação pesada de altura, nem geração de todas as 195 máquinas de uma vez.

O comportamento e a fluidez **não foram homologados no hardware corporativo**. Os resultados de testes locais não garantem desempenho idêntico em todos os dispositivos. O mapa vetorial online também não foi validado em rede corporativa nesta etapa.

## Arquivos e versões

Arquivos alterados: `mes/mes.js`, `mes/mes-theme.css`, `index.html`, `portal-bootstrap.js`, documentação de continuidade. Arquivos MES de dados, componentes de RAG, imagens e vídeos não foram modificados.

