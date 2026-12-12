# Portal da Engenharia de Processos

**Versão de referência:** V98.43 · 10/11/2026  
**Tecnologia:** HTML · CSS · JavaScript · Python (servidor local)  
**Uso:** portal interno da Engenharia de Processos.

## Visão geral

Portal de navegação e consulta dos sistemas de Engenharia de Processos. Reúne módulos operacionais, com destaque para o MES, navegação por cidades/unidades/setores, consulta de dados, exportação para Excel e assistente de conhecimento.

## Módulos

- **Portal principal:** navegação entre sistemas e atalhos operacionais.
- **MES:** mapa e navegação por localidade, unidade, setor, máquinas e postos.
- **Assistente:** consulta local com recuperação de conhecimento e conteúdos de treinamento.
- **Exportação:** geração de planilhas a partir das consultas disponíveis.
- **Disponibilidade:** verificação de saúde dos sistemas configurados em `portal.config.json`.

## Estrutura

- `index.html`, `script.js`, `style.css`: aplicação principal.
- `portal-bootstrap.js`, `portal-intro.js`, `portal-intro.css`, `portal-polish.css`: inicialização e componentes de interface.
- `portal_server.py`: servidor HTTP local e verificações de disponibilidade.
- `portal.config.json`: destinos utilizados nas verificações de saúde.
- `mes/`: interface, mapa, filtros, exportação e bibliotecas do MES.
- `assistente/`: consulta, recuperação e conteúdos do assistente.
- `PROJECT_CONTEXT.md`: contexto técnico consolidado.
- `BASELINE_MANIFEST.md`: histórico de baselines e preservação.
- `CHANGELOG.md`: histórico detalhado das versões.

## Execução local

Requer Python 3 instalado. Na pasta do projeto, execute:

```bash
python portal_server.py --open-browser
```

Se a opção de abertura automática não estiver disponível no ambiente, inicie o servidor sem ela e acesse o endereço local informado pelo terminal. O servidor utiliza `portal.config.json` para as verificações de disponibilidade.

## Dados e arquivos externos

O repositório versiona código e documentação técnica. Dados operacionais MES, planilhas de produção, bancos, logs, arquivos temporários, credenciais e mídia pesada não devem ser enviados ao Git.

A pasta `mes/data/` é mantida fora do repositório por conter dados operacionais. Os materiais de treinamento e vídeos originais permanecem no repositório de arquivos controlado pela organização; não incorporar vídeos grandes ao Git comum. Quando houver necessidade de versionar mídia, utilizar armazenamento apropriado ou Git LFS, após validar tamanho e política de retenção.

## Versão e validação

A versão de referência V98.43 registra ajustes na identidade visual do ícone institucional e na interação da lista de setores do MES. O histórico de versões e as evidências existentes estão documentados em `CHANGELOG.md`, `PROJECT_CONTEXT.md` e nos relatórios de `docs/`.

A publicação deste repositório não equivale a uma nova homologação funcional ou visual. Testes locais, integração com dados operacionais e homologação no navegador corporativo devem ser registrados separadamente.

---

**Repositório interno.** Não redistribuir fora dos ambientes autorizados pela organização.
