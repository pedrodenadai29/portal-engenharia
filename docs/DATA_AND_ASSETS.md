# Dados e assets externos ao Git

Este repositório versiona o código-fonte, a configuração de exemplo e a documentação técnica. Os seguintes itens permanecem na pasta corporativa controlada e não são distribuídos pelo Git:

- `mes/data/mes-data.js` e `TEEP_GERAL.xlsx`: dataset MES e planilha operacional.
- `portal.config.json`: configuração local com destinos internos de health check. Crie uma cópia local de `portal.config.example.json`; não publique endereços internos.
- `AUDITORIA_DADOS.md`: relatório de auditoria com informações operacionais de origem.
- `treinamentos/`: materiais e vídeos originais de treinamento.
- `docs/saida-testes-*/`: saídas geradas por testes e screenshots temporários.
- Bancos, logs, backups, uploads, arquivos de acesso e credenciais.

A ausência desses arquivos no repositório é intencional. Para executar o sistema com dados corporativos, restaure os assets a partir da fonte autorizada e mantenha as permissões originais. Não substitua datasets reais por exemplos sem validar a compatibilidade do contrato de dados.
