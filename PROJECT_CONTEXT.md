# Project Context — Portal da Engenharia de Processos

## Objetivo

Portal público de portfólio para apresentar soluções digitais, conceitos de engenharia de processos, um fluxo SAP de alto nível, um inventário MES sintético e um assistente local.

## Arquitetura

- Frontend estático em HTML, CSS e JavaScript.
- Servidor HTTP local em Python.
- MES com dados sintéticos, mapa, filtros, consulta e exportação XLSX.
- Assistente local com recuperação de conteúdo embarcado e dados da demonstração.
- Configuração opcional em `portal.config.json`, mantida fora do Git.

## Dados públicos

A estrutura organizacional é genérica e não contém nomes de pessoas. O catálogo de sistemas aponta somente para repositórios públicos. O MES utiliza três cidades, três unidades e registros fictícios, sem correspondência com instalações ou ativos reais.

## Conteúdo excluído

A publicação não inclui inventário MES corporativo, planilhas operacionais, vídeos ou materiais internos de treinamento, organograma real, contatos pessoais, URLs internas, IPs privados, configurações de infraestrutura, logs, backups ou credenciais.

## Execução

Execute `python portal_server.py --bind 127.0.0.1 --port 8000 --open-browser` ou utilize `iniciar-portal-local.bat`. O servidor deve permanecer restrito a localhost.
