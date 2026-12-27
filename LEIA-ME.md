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
Em P, escolha uma pasta do computador, ou ponha os arquivos em `musicas/` e liste em `musicas/lista.js`.
Nomes aceitos: dia, noite, lua, combate, chefe, fogueira, cripta, bioma-0 a bioma-9, criatura-lobo etc.
No site público, qualquer pessoa pode baixar o que estiver nessa pasta.

## Ajustes e testes
Todos os números de equilíbrio ficam em `js/balance.js`. Testes das regras: `node testes/combate.js`.

Projeto de estudo, sem fins comerciais. Fontes Jersey 10 e 15: licença OFL. Biblioteca supabase-js: licença MIT.
