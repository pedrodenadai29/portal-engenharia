# Validação V98.37 — 10/11/2026

**Base efetiva:** V98.36 completa, auditada em `BASELINE_V9836_SHA256.json`. **Nova versão:** V98.37.

## Mudanças verificadas

1. O cabeçalho do mapa exibe um novo botão com ícone “Voltar às localidades” ao lado do indicador de cidades/unidades; no desktop e no celular o clique retorna ao seletor sem alterar o filtro ativo.
2. O cabeçalho de detalhamento exibe o botão “Voltar ao mapa” com símbolo cartográfico e nome acessível.
3. A escolha de fábrica por pin usa rolagem progressiva nativa (`behavior: smooth`) com atualização do mapa após terminar o movimento, evitando animações de câmera concorrentes. O alvo aparece abaixo do cabeçalho fixo. `prefers-reduced-motion: reduce` mantém a navegação imediata.
4. O painel individual de cada setor abre com transição de opacidade e pequeno deslocamento vertical, sem animar a altura. Permanece no fluxo abaixo da linha, mantém somente a página visível (8/6/4 máquinas conforme viewport), a navegação por páginas e vários setores abertos simultaneamente.

## Evidências

- **Interface:** 33/33 testes aprovados no Chromium local. Ver `saida-testes-v9837/TESTES_V9837.json`.
- **Navegação:** múltiplos eventos intermediários durante o movimento; destino correto após a rolagem. Maior intervalo observado entre quadros: **66,7 ms**; nenhum intervalo superior a 100 ms durante a janela de observação. Estes números pertencem a uma simulação local e não são garantia de desempenho em outras máquinas.
- **RAG:** 28/28 verificações de regressão aprovadas; nenhum arquivo do assistente alterado.
- **Integridade:** nenhuma exclusão da baseline, dados, 60 materiais e vídeos originais preservados byte a byte. Ver `INTEGRIDADE_V9837.json`.
- **Capturas:** `saida-testes-v9837/map-head-desktop.png`, `detail-head-desktop.png`, `map-head-mobile.png`, `detail-head-mobile.png`, `setores-abertos-desktop.png`, `setores-abertos-mobile.png`.

## Limites de validação

Os testes usam Chromium com os arquivos locais do Portal e mapa simplificado via Leaflet; a camada MapLibre/WebGL real e o comportamento no hardware corporativo permanecem pendentes de homologação. A rolagem depende do motor do navegador e da carga da máquina e não pode ser garantida sem intervalos perceptíveis em todo equipamento.
