# OUTBREAKER
Sobrevivência e terror em mundo aberto. Você se esconde dos monstros e os vence tocando guitarra, violão, ukulele ou bateria de verdade. Roda no Chrome ou Edge, sem instalar nada.

## Abrir
- Online: https://augustguga.github.io/outbreaker/
- Offline: dois cliques em `index.html` (progresso salvo só no navegador).
- Servidor próprio: rode `supabase.sql` no Supabase e preencha `js/config.js`.

## Ligar o instrumento (tecla P)
- Bateria eletrônica: cabo USB do módulo, "Conectar USB (MIDI)".
- Guitarra, violão e ukulele: interface, captador ou microfone, escolha a entrada, "Usar esta entrada".
- "Som do computador" captura um amplificador virtual aberto no PC.
- Sem instrumento: J, K ou Espaço tocam a nota pedida.

## Sobreviver
O mundo foi calado e os monstros ficaram com o silêncio. Eles veem, ouvem e farejam.
- Noite: sem luz, o escuro ataca. A tocha (F) segura os monstros na beirada por alguns segundos, mas mostra onde você está. Na luz da fogueira eles não entram.
- Esconder: Shift agacha. No mato, parado e agachado, você quase some. Shift + Espaço prende o ar. O olho no pé da tela mostra o quanto você aparece; as ondas ao lado, o quanto se ouve.
- Enganar: R joga pedra onde o mouse aponta e o barulho chama quem ouvir. Isca de carne atrai quem tem fome, caixinha de música toca sozinha, fumaça corta a visão, estrepe prende por 6 segundos.
- Emboscar: agachado, perto de quem não viu você, E começa a luta com 25% de dano já feito.
- Ferida: defender mal pode abrir uma ferida. O cheiro de sangue atrai. Bandagem, fogueira ou flor-sino fecham.

## Batalha
Cada monstro tem uma melodia, e ela não para até alguém cair. ATAQUE: cada nota certa fere. DEFENDA: cada nota perdida dói. FÚRIA: a defesa mais difícil. As notas certas enchem o Solo, que sai sozinho no fim de um ataque bem tocado. O monstro acelera quando está ferido.
1 a 4 usam itens, Esc foge (e leva um golpe).
Em banda, quem está perto entra na mesma música, cada um no seu instrumento. Todos com 65% ou mais no mesmo compasso de ataque fazem Sintonia, com dano extra.
Elementos: Brasa vence Praga, Praga vence Maré, Maré vence Brasa, Trovão vence Maré, Sombra e Luz se machucam.

## Fogueira
Tocar à noite, sentado na fogueira, dá um bônus que vale até o fim do dia seguinte. Com 2, 3 ou 4 pessoas na roda o bônus vale 1,4, 1,7 e 1,9 vez.

## Eventos
Aparecem de surpresa, com a regra na tela: Wendigo, O Cego, O Sopro, Procissão, Névoa, Horda, Alguém toca ao longe, O Regente, Chuva Negra, Caixa caída e Eclipse. Além deles, a Noite Muda e a Lua de Sangue. As regras ficam no Caderno (N).

## Mundo
- Refrão, a cidade: siga a estrada de pedra. Cura, mercado, pousada, luthier, pedidos diários e a Mestra Fermata, que conta qual evento vem à noite. Depois da primeira visita, a carroça do mapa (M) leva você por 15 moedas.
- Portas cantantes: ouça dois compassos e repita de memória. Círculos de pedras: o totem mostra a ordem. Flores-sino: pedem música calma, uma vez por dia.

## Teclas
WASD anda, Shift agacha, F tocha, R pedra, E interage e embosca, Espaço pula, Q corre de susto, J pulso, 1 a 9 barra rápida, X pega peças de volta,
I mochila, C criar, B construir, G personagem, K habilidades, N caderno, L lições, U canções, M mapa, O banda, H ajuda, vírgula ou a engrenagem abrem os ajustes.

## Trilha sonora
A trilha é original e tocada na hora pelo jogo. Cada tema é uma linha de `musicas/lista.js`: abertura, vila, cidade, fogueira, cada bioma, noite, cripta, Lua de Sangue, combate e chefe. Para trocar um tema, mude só a linha dele.

## Engrenagem
Volumes separados: geral, música, efeitos, ambiente (vento, rio, chuva, fogo, insetos, trovão) e o som do seu instrumento. Também tremor da tela, clarões, partículas, nitidez e tela cheia.

## Ajustes e testes
Os números de equilíbrio ficam em `js/balance.js` e no topo de `js/ficha.js`; os eventos, em `js/eventos.js`. Os monstros e os impactos são imagens geradas pelos programas de `ferramentas/forno` (Python com numpy, scipy e Pillow): `python3 assa.py pasta` e `python3 golpe.py pasta`. Teste das regras: `node testes/duelo.js`.

Projeto de estudo, sem fins comerciais. Fontes Jersey 10 e 15: licença OFL. Biblioteca supabase-js: licença MIT.
