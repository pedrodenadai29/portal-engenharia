# RAG local extrativo — Assistente IA — V98.21

**Data:** 09/11/2026. **Abrangência:** conteúdo efetivamente publicado neste ZIP. **Fonte:** código e dados existentes, sem busca externa e sem credenciais.

## O que foi implementado

O módulo `assistente/rag.js` cria um índice invertido sobre o conteúdo estruturado e textual do Portal. Cada documento recebe domínio, título, texto, localização e referência navegável. As perguntas são normalizadas em português, com remoção de acentos, termos de parada e variantes morfológicas leves. A busca combina BM25 (relevância lexical ponderada por frequência e raridade), sinônimos dos temas do sistema, presença no título, domínio sugerido pela pergunta, cobertura dos termos e deduplicação dos resultados. A seleção retorna trechos **extraídos literalmente** das fontes e links acionáveis, sem gerar passos técnicos não comprovados.

O módulo `assistente/consulta.js` continua responsável por indicadores calculados sobre `MES_DATA`, resolução de cidade/unidade/CT, listagens de sistemas, macrofluxo, responsabilidades e roteamento do assistente. Consultas de treinamento podem usar o RAG priorizando a trilha identificada; buscas abertas usam o índice. O fluxo protege contra correspondências inadequadas (por exemplo, “versão de produção” não é o setor “Produção”).

## Cobertura verificada no snapshot V98.21

| Domínio | Entradas indexadas | Origem |
|---|---:|---|
| Sistemas | 5 | `window.SYSTEMS` |
| Estrutura e pessoas | 37 | `window.ORGANIZATION.roles` e ocupantes |
| Responsabilidades | 8 | `window.AREA_RESPONSIBILITIES` |
| Processos | 7 | `window.PROCESS_FLOW.steps` |
| Fluxo SAP | 22 | `window.SAP_FLOW_DETAILS` |
| Treinamentos | 3.110 | 9 temas, 60 materiais e 3.041 blocos de texto de DOCX/PPTX |
| MES | 1.402 | 1.385 registros, 13 unidades e 4 cidades |
| **Total** | **4.591** | Snapshot publicado no ZIP |

Além disso, o mecanismo é preparado para indexar textos auxiliares do DOM visível quando presentes no ciclo de inicialização normal. O quantitativo acima foi medido nos dados estruturados em ambiente Node, com o DOM residual indisponível; no navegador podem existir entradas textuais adicionais. Não há transcrição automática dos seis vídeos presentes nos materiais.

## Consulta, evidência e limites

- A extração usa referências para objetos do Portal (abrir sistemas, cargos, responsabilidades, processos, nós SAP e máquinas) e links para materiais originais na pasta `treinamentos`.
- Os arquivos Word/PowerPoint foram indexados a partir dos blocos textuais **já publicados** em `assistente/treinamentos.js`. Imagens, gráficos e áudio não são interpretados pelo mecanismo.
- O mecanismo é local e **não integra um modelo de linguagem generativo**. No sentido técnico estrito, é um componente de recuperação e síntese extrativa orientado por fontes, utilizável como camada de recuperação de uma arquitetura RAG completa no futuro. Não há embeddings vetoriais nem geração probabilística nesta versão. Esse desenho preserva a exigência anterior de não utilizar Ollama e manter execução local sem dependência de IA externa.
- Os dados históricos MES de implantação não são indexados como estado atual. A aba de histórico da exportação Excel é rotulada explicitamente como histórica.
- Os resultados refletem exclusivamente o que está publicado; se um campo, documento ou responsável não existir nas fontes, a resposta deve identificar a lacuna e/ou oferecer fontes relacionadas, não inventá-lo.
- Novos materiais exigem cadastro e publicação em `assistente/treinamentos.js`; dados MES exigem regeneração de `mes/data/mes-data.js` a partir do Excel fonte. Apenas copiar um arquivo ao diretório não o incorpora automaticamente ao índice.

## Verificação desta evolução

21 perguntas diversas foram executadas com os dados reais no runtime Node, incluindo consulta de código CT, ranking MES, SAP/GPF2, roteiro, lista técnica, variantes, vídeos, estrutura, responsabilidades, setores e visão geral do Portal. Nenhuma resposta vazia ou sem fonte ocorreu nesse conjunto. Isso não constitui prova de correção semântica de todas as perguntas; revisões de respostas e homologação com usuários permanecem necessárias.
