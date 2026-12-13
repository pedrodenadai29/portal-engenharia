# Portal da Engenharia de Processos

**Demonstração:** Portal local com demonstração de MES e registros sintéticos.

**Validações:** [GitHub Actions](https://github.com/pedrodenadai29/process-engineering-portal/actions)

## Visão geral

Portal de portfólio que reúne exemplos de sistemas, estrutura de engenharia, responsabilidades, fluxo de processo, uma demonstração de MES e um assistente de consulta local.

## Módulos

- Catálogo de projetos públicos com links para seus repositórios.
- Estrutura organizacional genérica, sem nomes ou contatos de colaboradores.
- Responsabilidades e etapas de processo em nível conceitual.
- Fluxo SAP de alto nível, sem transações ou regras corporativas específicas.
- MES demonstrativo com três cidades, três unidades e registros inteiramente sintéticos.
- Assistente local de consulta; materiais e vídeos corporativos não são distribuídos nesta versão.

## Tecnologias

HTML5, CSS3, JavaScript e servidor HTTP local em Python. O MES utiliza MapLibre GL, Leaflet e exportação XLSX. As bibliotecas locais permanecem acompanhadas de suas licenças.

## Execução local

Requer Python 3. Execute na raiz:

```bash
python portal_server.py --bind 127.0.0.1 --port 8000 --open-browser
```

Ou execute `iniciar-portal-local.bat` no Windows. O servidor é limitado a `127.0.0.1`.

## Configuração

O servidor utiliza `portal.config.json` quando presente. Na ausência desse arquivo, utiliza `portal.config.example.json`, que não contém destinos internos. Configurações locais não devem ser versionadas.

## Dados, segurança e privacidade

O inventário MES, as cidades, as unidades, os setores e os registros desta versão são sintéticos. Não estão incluídos dataset operacional, planilhas de produção, nomes de colaboradores, organograma real, vídeos de treinamento, documentos internos, endereços de rede, logs, backups ou credenciais. O servidor estático bloqueia arquivos ocultos, diretórios de backup, configurações locais e extensões usuais de segredos, bancos e logs. Esse filtro é uma proteção complementar, não uma autenticação nem uma garantia de isolamento de todos os dados locais. Não exponha o servidor de desenvolvimento à rede.

## Estrutura principal

- `index.html`, `script.js`, `style.css`: portal e interface.
- `portal_server.py`: servidor HTTP local e verificações opcionais.
- `mes/`: demonstração de inventário, mapa, filtros e exportação.
- `assistente/`: recuperação e consulta local.
- `docs/DATA_AND_ASSETS.md`: política de dados e recursos públicos.
- `PROJECT_CONTEXT.md`, `CHANGELOG.md` e `BASELINE_MANIFEST.md`: documentação pública.
