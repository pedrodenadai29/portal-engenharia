# Validação da V98.36 — 10/11/2026

**Base recebida:** V98.35 integral (245 arquivos). **Versão em desenvolvimento:** V98.36.

## Correções

- **Navegação mapa → fábrica:** ao selecionar uma unidade no pin, o Portal atualiza os filtros e vai diretamente ao detalhamento, com posicionamento abaixo do cabeçalho. O caminho evita percorrer com scroll suave milhares de pixels e interrompe a animação simultânea de zoom do mapa. Para distâncias curtas, a navegação do restante do Portal mantém o movimento suave.
- **Setores independentes:** cada setor mantém seu próprio visor inline, aberto abaixo da linha correspondente, sem fechar os anteriores ao abrir outro. O indicador contabiliza os setores visíveis; a mesma seta recolhe apenas aquele setor. Clique fora não recolhe automaticamente. Escape recolhe o último setor aberto, mantendo os demais; recolher o bloco pai ou alterar filtros limpa a seleção inválida.
- **Paginação e responsividade:** cada setor conserva sua página individual e reutiliza os cartões existentes; mantém lotes de 8 (desktop), 6 (tablet) e 4 (celular), sem renderizar centenas de máquinas de uma vez. Abertura dos detalhes individuais preservada.

## Testes executados

- `docs/validar-v9836.py`: **35 de 35** verificações aprovadas em Chromium, usando preferências normais de movimento e cliques reais no pin/na fábrica.
- `node docs/validar-rag-v9828.cjs`: **28 de 28** verificações aprovadas no Assistente IA, preservando 4.598 referências e 1.385 registros MES.
- `node --check mes/mes.js` e `node --check mes/mes-map.js`: sem erros de sintaxe.
- Foram conferidas interfaces de **1.500, 980 e 390 px**, incluindo vários visores abertos, paginação independente, fechamento por setor, Escape, detalhes e troca de filtros.

## Comparação de navegação (Chromium, seleção de uma unidade com movimento normal)

| Situação | Posição do detalhamento em relação à janela após 180 ms | Tipo de rolagem |
|---|---:|---|
| V98.35 | 937.9 px | suave, ainda em andamento |
| V98.36 | 98.9 px | imediata, destino alcançado |

O destino esperado fica cerca de 99 px abaixo do topo, para liberar o cabeçalho. Essas medições foram obtidas em ambiente local de testes com mapa simplificado, **não representam uma garantia universal de FPS no hardware corporativo**.

## Preservação da baseline

- Arquivos recebidos: **245**; preservados byte a byte antes de adicionar documentos: **238**.
- Arquivos existentes modificados: CHANGELOG.md, PROJECT_CONTEXT.md, README.md, index.html, mes/mes-map.js, mes/mes.js, portal-bootstrap.js.
- Nenhum arquivo da versão-base foi eliminado.
- Vídeos, planilha de dados, materiais dos treinamentos e módulos RAG não foram editados.

**Pendente:** homologação no navegador e hardware corporativos e com o mapa vetorial remoto real.
