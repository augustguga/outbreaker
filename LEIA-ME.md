# OUTBREAKER
RPG de mundo aberto em que você conquista criaturas tocando guitarra, violão, ukulele ou bateria de verdade. Roda no Chrome ou Edge, sem instalar nada.

## Abrir
- Online: https://augustguga.github.io/outbreaker/
- Offline: dois cliques em `index.html` (progresso salvo só no navegador).
- Servidor próprio: rode `supabase.sql` no Supabase e preencha `js/config.js`.

## Ligar o instrumento (tecla P)
- Bateria eletrônica: cabo USB do módulo, "Conectar USB (MIDI)".
- Guitarra, violão e ukulele: interface, captador ou microfone, escolha a entrada, "Usar esta entrada".
- "Som do computador" captura um amplificador virtual aberto no PC.
- Sem instrumento: J, K ou Espaço tocam a nota pedida.

## Criaturas
No começo você escolhe uma entre três companheiras. Ela anda com você e luta por você.
- Conquistar: agache com Shift, chegue pelo mato ou pelas costas, aperte F e toque. Cada espécie ama um estilo e detesta outro.
- Com a confiança cheia, toquem a melodia dela juntos. Se a paciência acabar, ela foge ou ataca.
- Equipe de até 4 (tecla V). O resto fica no abrigo. Várias evoluem por nível, algumas só à noite, na chuva ou em certo lugar.

## Combate
Por turnos: a mais veloz age primeiro. 1 a 5 escolhe o golpe, 6 item, 7 encantar criatura ferida, 8 trocar, 9 fugir.
Quando a barra dourada enche, 0 abre a Harmonia: você toca e ela solta o golpe especial. Tocar é obrigatório para conquistar e opcional para vencer.
Elementos: Brasa vence Folha, Folha vence Maré e Trovão, Maré vence Brasa, Trovão vence Maré, Sombra e Luz se machucam.

## Mundo
- Refrão, a cidade: siga a estrada de pedra. Tem cura, mercado, pousada, luthier, pedidos diários e a Arena de quatro degraus. Depois da primeira visita, a carroça do mapa (M) leva você por 15 moedas.
- Treinadores: ficam na estrada e nos biomas. Alguns desafiam quando veem você. Aceitam revanche depois de 3 dias.
- Portas cantantes: ouça dois compassos e repita de memória. Círculos de pedras: o totem mostra a ordem. Flores-sino: pedem música calma, uma vez por dia.

## Teclas
WASD anda, Shift agacha, F toca para uma criatura ou chama, Espaço pula, Q esquiva, E interage, 1 a 9 barra rápida, X pega peças de volta,
V equipe, I mochila, C criar, B construir, G personagem, K habilidades, R repertório, N bestiário, L lições, U canções, M mapa, O banda, H ajuda.

## Trilha sonora
A trilha é original e tocada na hora pelo jogo. Cada tema é uma linha de `musicas/lista.js`: abertura, vila, cidade, fogueira, cada bioma, noite, cripta, Lua de Sangue, combate, chefe e captura. Para trocar um tema, mude só a linha dele.

## Ajustes e testes
Todos os números de equilíbrio ficam em `js/balance.js` e no topo de `js/criaturas.js`. Testes das regras: `node testes/combate.js`, `node testes/turno.js` e `node testes/criaturas.js`.

Projeto de estudo, sem fins comerciais. Fontes Jersey 10 e 15: licença OFL. Biblioteca supabase-js: licença MIT.
