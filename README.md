# Portal da Engenharia de Processos

**Classificação:** portal interno · **Visibilidade:** pública · **Versão de referência:** V98.43 · **Branch principal:** `main`

## Visão geral

Portal de navegação e consulta dos sistemas de Engenharia de Processos. Reúne módulos operacionais, com destaque para o MES, navegação por cidades/unidades/setores, consulta de dados, exportação para Excel e assistente de conhecimento.

## Funcionalidades

- Portal principal com navegação entre sistemas e atalhos operacionais.
- MES com mapa, localidades, unidades, setores, máquinas e postos.
- Assistente de consulta com recuperação local de conhecimento e conteúdos de treinamento.
- Exportação de consultas para Excel.
- Verificação de disponibilidade dos sistemas configurados.
- Navegação responsiva e identidade visual institucional.

## Tecnologias e arquitetura

HTML5, CSS3, JavaScript e servidor HTTP local em Python. O portal utiliza módulos separados para inicialização, interface, MES, mapa, filtros, exportação e assistente. Bibliotecas locais MapLibre GL e Leaflet são mantidas com seus arquivos de licença.

## Requisitos e execução

Requer Python 3. Execute na raiz:

```bash
python portal_server.py --open-browser
```

O servidor utiliza `portal.config.json` para verificações de disponibilidade. Na distribuição Git, esse arquivo de ambiente não deve conter endereços internos; utilize `portal.config.example.json` como modelo e crie a configuração local.

## Dados, segurança e privacidade

O código do portal está público. Dados operacionais MES, planilhas de produção, bancos, backups, logs, credenciais, configurações com endereços internos e materiais corporativos restritos permanecem fora do Git. Dados operacionais MES, planilhas de produção, bancos, arquivos de backup, logs, credenciais e uploads permanecem fora do Git. Em particular, `mes/data/` contém dados operacionais e não é versionado. Os materiais de treinamento e vídeos originais permanecem no repositório documental controlado pela organização; não incorporar mídia pesada ao Git comum. O servidor local não deve ser exposto à rede sem revisão de autenticação, acesso, firewall e configuração.

## Testes e documentação

A versão de referência V98.43 registra ajustes na identidade visual do ícone institucional e na interação da lista de setores do MES. Consulte `PROJECT_CONTEXT.md`, `BASELINE_MANIFEST.md`, `CHANGELOG.md` e os relatórios selecionados em `docs/`. A publicação no GitHub não equivale a nova homologação funcional ou visual.

## Estrutura principal

- `index.html`, `script.js`, `style.css`: aplicação principal.
- `portal-bootstrap.js`, `portal-intro.*`, `portal-polish.css`: inicialização e componentes de interface.
- `portal_server.py`: servidor HTTP e verificações de disponibilidade.
- `mes/`: interface, mapa, filtros, exportação e bibliotecas do MES.
- `assistente/`: consulta, recuperação e conteúdos do assistente.
- `docs/`: evidências e validações versionadas.
