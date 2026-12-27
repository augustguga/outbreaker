# OUTBREAKER
RPG sandbox de terror em que guitarra, violão, ukulele e bateria de verdade são as armas. Roda no Chrome ou Edge, sem instalar nada.

## Abrir
- Online: https://augustguga.github.io/outbreaker/
- Offline: dois cliques em `index.html` (progresso salvo só no navegador).
- Servidor próprio: rode `supabase.sql` no Supabase e preencha `js/config.js`.

## Ligar o instrumento (tecla P)
- Bateria eletrônica: cabo USB do módulo, "Conectar USB (MIDI)".
- Guitarra, violão e ukulele: interface, captador ou microfone, escolha a entrada, "Usar esta entrada".
- "Som do computador" captura um amplificador virtual aberto no PC.
- Sem instrumento: J, K ou Espaço tocam a nota pedida.

## Combate
O mais veloz age primeiro. Na vez do inimigo, toque a melodia dele para se defender. Na sua, escolha com 1 a 5 e toque.
6 abre itens, 7 captura (pede Diapasão e inimigo ferido), 8 foge.

## Teclas
WASD anda, Shift devagar, Espaço pula, Q esquiva, E interage, 1 a 9 barra rápida, X pega peças de volta,
I mochila, C criar, B construir, G personagem, K habilidades, R repertório, N bestiário, L lições, U canções, M mapa, O banda, H ajuda.

## Músicas gravadas
Os arquivos ficam na pasta `Music`, ao lado do `index.html`, e nunca vão para o site.
- Abrindo o `index.html` do computador, elas tocam sozinhas.
- No site, clique em "Suas músicas" e escolha a pasta `Music`. O navegador lembra dela (Chrome e Edge).
`musicas/lista.js` diz qual trecho de cada arquivo toca em cada momento: abertura, dia, noite, combate, chefe, fogueira, cripta, Lua de Sangue e biomas.

## Ajustes e testes
Todos os números de equilíbrio ficam em `js/balance.js`. Testes das regras: `node testes/combate.js` e `node testes/turno.js`.

Projeto de estudo, sem fins comerciais. Fontes Jersey 10 e 15: licença OFL. Biblioteca supabase-js: licença MIT.
