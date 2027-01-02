# OUTBREAK
Sobrevivência e terror em mundo aberto. Você se esconde dos monstros e os vence tocando guitarra, violão, ukulele ou bateria de verdade. Roda no Chrome ou Edge, sem instalar nada.


## v52: OUTBREAK (ainda não publicada)
- O jogo passa a se chamar **OUTBREAK**. O endereço e os saves continuam os mesmos.
- **Capa viva** (`js/corrompe.js`): a cada 9 a 16 segundos um relâmpago revela a mata corrompida por 1,5 s, e o logo troca junto. Com o clarão desligado, a troca é suave e sem flash.
- **Monstros em 3D antigo:** os 79 monstros e as 6 formas transformadas são modelos de poucos polígonos, fotografados em 27 quadros. Cada bicho é uma função em `ferramentas/ps1/m_*.js`; luz, texturas e peças em `kit.js`. Para refazer: `node assa.js folhas todos /tmp/folhas` e `python3 junta.py /tmp/folhas` (formas transformadas: nome com `+`, como `gorge+`).
- **Gente em 3D antigo:** os 4 heróis, Ulric e os moradores saem de `ferramentas/gente/ps1.py` (mesmo esqueleto e poses de antes, corpo novo). Para refazer: `python3 ps1.py assa /tmp/g mul,car,loi,mor,v0,...,v14` e copie para `assets/gente/`.
- **Casa do DIRGEPIPE:** salão de costelas e pulmões em 3 momentos da respiração (`assets/fundos/orgao*.webp`), peças em `assets/casa.webp`, parede em `assets/masmorra.webp`. Tudo sai de `ferramentas/ps1/casa.js` com `node casa_assa.js pasta`.
- Faltam `assets/capa-verde.webp` e `assets/capa-sangue.webp` (mesmo enquadramento). Sem elas, aparece a capa antiga.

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
- Enganar: R joga pedra onde o mouse aponta e o barulho chama quem ouvir. Isca de carne atrai quem tem fome, caixinha de música toca sozinha, fumaça corta a visão, estaca prende por 6 segundos.
- Esconderijo: Z entra em toco, tronco oco, barril ou camuflagem (você constrói). Quem viu você entrar vem tirar. O ar acaba em 16 segundos.
- Fuga: solte carne com o monstro perto e ele para para comer. Coração batendo e seta laranja querem dizer que alguém quase viu você.
- Sustos: no escuro o medo cresce, e às vezes algo aparece. Na engrenagem dá para escolher Desligados, Leves (sem rostos) ou Completos.
- Emboscar: agachado, perto de quem não viu você, E começa a luta com 25% de dano já feito.
- Ferida: defender mal pode abrir uma ferida. O cheiro de sangue atrai. Bandagem, fogueira ou flor-sino fecham.

## Batalha
Cada monstro tem uma melodia, e ela não para até alguém cair. ATAQUE: cada nota certa fere. DEFENDA: cada nota perdida dói. FÚRIA: a defesa mais difícil. As notas certas carregam a fila de poderes. O monstro acelera quando está ferido, e a música dele muda.
- Poderes (V): até três em fila (vagas nos níveis 1, 3 e 6). Você toca a música do monstro; cada compasso bem tocado carrega o próximo poder, que sai sozinho. Leve carrega em 4 compassos, médio em 8, pesado em 12. A ordem faz combinações: veneno e fogo explodem, gelo e golpe puro estilhaçam.
- Chefes: cada um tem uma regra musical própria, avisada um compasso antes.
- Guarda: a barra cinza. Quebrada, abre três ataques com 25% a mais.
1 a 4 usam itens, Esc foge (e leva um golpe).
Em banda, quem está perto entra na mesma música, cada um no seu instrumento. Todos com 65% ou mais no mesmo compasso de ataque fazem Sintonia, com dano extra. Dois instrumentos diferentes com 85% na mesma defesa fazem Contraponto: dois ataques com 20% a mais.
Quem cai tem 26 segundos. Um colega aperta R e acerta 70% do próximo compasso para levantar. Custa carga, um golpe e muito barulho.
Elementos: Brasa vence Praga, Praga vence Maré, Maré vence Brasa, Trovão vence Maré, Sombra e Luz se machucam.

## Fogueira
Não há cidade nem casa. O acampamento é a sua fogueira e o que você põe em volta dela.
- **Melodia vira poder:** encarou um monstro, já pode treinar; venceu, capturou a melodia; tocou inteira na fogueira com 70% ou mais, ela entra no repertório e vira poder. Treinar de novo sobe até o nível 5. O treino nunca atrai monstros.
- **Peças (B):** Panela de pedra, Saco de dormir, Bigorna de campo e Baú viajam com você. Fogueira, Bancos, Estacas e Palco ficam. Três peças fazem um Acampamento (dormir sem emboscada); cinco, um Refúgio.
- **O que fica para trás:** em 1 dia vira brasa, em 3 o mato cobre, em 6 é ruína. Antes disso, reacender custa 3 madeiras.
- **Visitas:** no máximo uma por noite, com o fogo aceso. Primeiro um som, depois você decide: receber ou apagar o fogo. Mercador, luthier, ferreira, bardo, gente ferida, moradores de cada bioma e quem só finge ser gente.
- **Luthier:** guitarras, violões, ukuleles e baterias com timbre e pintura próprios.
- **Caravana:** com um Palco montado, às vezes ela para e pede três músicas.
- **Canções:** tocadas à noite viram bênção para o dia seguinte. Com 2, 3 ou 4 na roda valem 1,4, 1,7 e 1,9 vez.
- Três músicas inteiras no mesmo fogo limpam a terra doente em volta, e isso não volta atrás.

## Eventos
Aparecem de surpresa, com a regra na tela: Wendigo, O Cego, O Sopro, Procissão, Névoa, Horda, Alguém toca ao longe, O Regente, Chuva Negra, Caixa caída e Eclipse. Além deles, a Noite Muda e a Lua de Sangue. As regras ficam no Caderno (N).

## Mundo
- Outros acampamentos aparecem pelo mapa: uns com gente viva (mercado, mural com três trabalhos por dia, abrigo), outros vazios, com saque e perigo.
- Portas cantantes: ouça dois compassos e repita de memória. Círculos de pedras: o totem mostra a ordem. Flores-sino: pedem música calma, uma vez por dia.

## Criptas, relíquias e o fim
- Guardas fazem ronda entre as salas e dão alarme. O selo do chefe pede uma frase, uma frase de memória ou duas cordas afinadas antes.
- Em banda, escolha um papel (O): Escudo, Batedor, Voz ou Alento.
- Cada chefe entrega uma relíquia nova, até cinco. Todas servem fora dali: tocha que não apaga, passos mudos, andar sobre a água, selos mais fáceis, feridas que fecham.
- O Portão de Vésper, nas ruínas no fim da estrada de pedra, abre com os cinco cristais (veja As cinco casas). Do outro lado o fogo não acende, e quando ela para de cantar, ninguém pode se mexer. No fim há um trono e uma escolha que muda o mundo.

## As cinco casas

Cinco portais ficam em lugares sorteados do mundo. Um pedaço da música do dono vem de longe, com uma seta na borda da tela.

- Cada visita sorteia de 10 a 12 salas, montadas com 16 desenhos feitos à mão. Não há puzzle.
- Cinco runas (Verso, Subida, Refrão, Quebra, Final). Fique parado 8 segundos ao lado de cada uma (E). O que você leu nunca se perde.
- O dono pegou você: toque a música inteira. As partes sem runa vêm cobertas e só aparecem perto da linha.
- Com as cinco runas, as luzes se apagam e ele vem. A música é a mesma, toda aberta.
- Quem vence ganha o cristal. Os cinco abrem o Portão de Vésper.

| Casa | Como ele acha você | Como escapar |
|---|---|---|
| DIRGEPIPE | barulho; ouve mais longe quando puxa o ar | agachar, parar |
| ECHOMAW | cheiro: suor de quem corre, sangue | poças de lodo, bandagem |
| DRUMHIDE | movimento; são três | congelar, couros pendurados |
| HYPNOGOAT | sabe quando você olha para ele | virar o rosto |
| CARNIPTERA | luz: lamparina, vela, leitura | apagar (F), acender uma vela longe |

Regras em `js/covas.js`, jogo em `js/covil.js`, desenho em `js/covil2.js`. Teste com robôs: `node testes/covas.js`.

## Versão 25: a caçada
- História nova: Vésper dorme no fundo do mundo e tudo adoeceu. Ulric Stein ensina bardos novatos. Abertura em 8 cenas com trilha própria (`ferramentas/musica/abertura.py`).
- Quatro sentidos: cada criatura acha você por audição, faro, mente ou visão. O Caderno (N) diz qual e como despistar. Dados em `js/caca.js`.
- Luz segura as criaturas comuns. As épicas, quando estão caçando, só param num Refúgio (cinco peças em volta do fogo).
- "Sendo caçado" aparece nas condições, com coração, bordas da tela e som abafado. Regulável nos Ajustes.
- Z esconde na moita e mergulha na água (com ar contado). Manto de folhas: 6 fibras.
- Pesca: 3 madeiras e 2 cordas fazem a vara. 9 peixes, 9 criaturas e 3 chefes do fundo (`js/fundo.js`, `js/agua.js`).
- As 14 histórias da cidade foram reescritas, com respostas no meio da conversa, fuga, vigília e finais tocados.
- Teste novo: `node testes/aguas.js`.

## O que mudou na v47 (música nova do CARNIPTERA)
"Pó de Asa", original, em mi menor: um fio agudo com eco na introdução, verso quase vazio e refrão pesado em meio tempo. O fio volta por cima do refrão. Partitura em `js/shows.js`, arranjo em `js/palcos.js`.

## O que mudou na v46 (orquestra e coral)
- Cinco músicas refeitas com orquestra e coral gravados: Terras do Carmesim, perto de uma vizinhança, sendo caçado, Lua de Sangue e uma segunda manhã para a Clareira, que reveza com a antiga, dia sim, dia não.
- Partituras em `ferramentas/musica/epicas.py`, tocadas por `ferramentas/musica/grande.py`. Créditos dos instrumentos em `musicas/CREDITOS.md`.

## O que mudou na v45 (a noite de cada bioma)
- **Noite:** cada bioma tem a sua música de noite, com a melodia do lugar mais grave e sombria. Antes era uma só para todos.
- **Acampamento:** perto do fogo, a trilha vira um lo-fi bem leve e o ambiente baixa a voz.
- **Pântano dos Sussurros** com a versão nova do dia. **Folhas** ao vento mais suaves, sem o chiado agudo.

## O que mudou na v44 (cada poder com a sua cara)
- **82 poderes, 82 cenas:** cada um tem cores, desenhos, som e movimento próprios. Nos poderes capturados, o espectro do próprio monstro ataca com você. Antes todos abriam o mesmo eclipse e dividiam sete impactos.
- **No Repertório (U)**, o poder escolhido aparece em ação num quadrinho.
- Dano, tempo e combinações não mudaram. Código em `js/magias.js`; para mudar a cara de um poder, altere a linha dele em `MAGIA`. Teste: `node testes/magias.js`.

## O que mudou na v43 (regiões grandes, clima e memória da terra)
- **Regiões:** nos mundos criados a partir desta versão, cada bioma é uma terra grande (antes a metade dos trechos tinha até 18 passos; agora passa de 50). Neve fica ao lado da mata fria, o pântano no lado úmido, o deserto no quente, e o Carmesim aparece em manchas. Perto da divisa as terras se misturam. Mundos antigos continuam iguais. Código em `js/regioes.js`, ligado em `js/world.js` (`gen` 3).
- **Marcos:** cada região tem um, pintado no Magnific, ligado aos vizinhos por trilhas velhas. Ver um marco dá experiência, lucidez e um selo no mapa (`js/marcos.js`).
- **Clima por bioma:** chuva, ventania, neblina, tempestade de areia, nevasca, chuva de sangue, esporos e garoa dourada. Avisa antes de chegar e muda visão, barulho, tocha, passo e lucidez. Sai do dia e da hora do mundo, igual para quem joga junto (`js/clima.js`).
- **Memória da terra:** cortar e matar demais num lugar cala os bichos e traz mais monstros à noite. Em paz, a terra se recupera e parte das árvores brota de novo de manhã.
- **Flores** fecham à noite e as pegadas ficam mais tempo na neve.
- **Troca de mundo:** cada mundo guarda onde você estava e o que descobriu nele. Antes, trocar de mundo apagava isso.

## O que mudou na v42 (o mundo variado)
Só a pintura mudou: colisões, coleta e saves são os mesmos. São 107 sprites novos pintados no Magnific, e cada região tem os seus.

- **Árvores:** carvalhos, castanheiro, tília, bétula e macieira na Clareira; seis pinheiros na Floresta Petrificada; mangue, cipreste e chorão no Pântano; pinheiros congelados e quebrados na Serra Branca; árvores mortas com corvos, gaiolas e ossos no Ossário.
- **Regiões raras:** cogumelos gigantes na Bioluminescente, cristais na do Deserto, copas douradas e estátuas nos Jardins, árvores de carne e de osso no Carmesim.
- **Criptas:** seis entradas novas, uma por região. Clareira, Bioluminescente e Deserto de Cristal ficaram com a antiga.
- **Também:** pedras, veios de cobre e ferro, moitas, lápides, tocos, poço e cristais ressonantes.
- Escolha das peças em `js/mundo4.js`. Recorte em `ferramentas/repagina/mundo.py`. Folha em `assets/mundo.webp`.

## O que mudou na v41 (música do menu)
Trilha nova e original no menu: medieval sombrio em dó grave. Um riff de alaúde que rola de três em três (a corda grave anda, duas soltas ficam soando), com violoncelo, contrabaixo, coro de monges, viela, órgão, sino e tambores de couro. Feita por `ferramentas/musica/menu.py`.

## O que mudou na v40 (ouvido novo e "Ensinar meu instrumento")

- **Ouvido novo** (`js/ouvido.js`): acha o toque pela mudança do som em cada faixa, não pelo volume. Nota certa confirmada em cerca de 40 ms (eram 88) e acorde em 90 ms (eram 196), medido com violões simulados. Notas rápidas deixaram de se perder.
- **Fila própria de áudio** (`js/gravador.js`): o som do instrumento é gravado fora do desenho. Se a tela engasga, nenhuma nota se perde.
- **Ensinar meu instrumento** (`js/escuta.js`, tecla P): vale para microfone, cabo e USB. Uma corda por vez (ou uma peça por vez na bateria), com dica na tela quando algo não vai bem. Guarda afinação, volume e timbre, um perfil por instrumento e por jeito de ligar.
- **Achar sozinho:** abre todas as entradas e fica com a que melhor ouviu você tocar.
- **Violão desafinado:** o jogo aprende a diferença (até quase dois semitons) e se ajusta.
- **Avisos:** entrada muda, fone Bluetooth e supressão de ruído cortando as notas.
- **Pista no tempo do som:** agora desconta todo o atraso da saída, não só metade.
- Testes: `node testes/ouvido.js` (violões simulados em `testes/violao.js`).

## O que mudou na v39 (repaginação gráfica, segunda rodada)

Só a pintura mudou, como na v38.

- **Criptas:** piso de laje com ossos e runas, paredes com caveiras em nichos e correntes.
- **Casas dos donos:** tubos de órgão (DIRGEPIPE), garganta com dentes (ECHOMAW), couros pendurados (DRUMHIDE) e madeira com cera (CARNIPTERA). A do HYPNOGOAT continua como era.
- **Mapa:** 33 enfeites novos espalhados pelas regiões (caveiras, corvos, cruzes, gelo, olhos, tentáculos). Nenhum bloqueia o caminho.
- **Móveis:** bancadas, baú trancado, cofre, espantalho, porta de ferro, mesa, estante, canteiro, alquimia, oficina e torre deixaram de ser desenho de código.
- **Ícones:** mais 26, incluindo a vara de pesca. Os 20 que sobraram ficaram por serem melhores que os novos ou por não terem versão nova.
- **Janelas:** moldura entalhada com caveiras e tábua nova.
- O chão do mapa foi testado e ficou o de antes: os novos repetiam o desenho.
- Montagem: `ferramentas/repagina/montar.py` e `texturas.py`. Pisos e paredes em `assets/masmorra.webp`.

## O que mudou na v38 (repaginação gráfica)

Só a pintura mudou. Regras, história, colisões, saves e salas de dupla são os mesmos da v37.

- **Onze cenários de luta novos**, pintados no Magnific: floresta, pântano, ossário, neve, terra de carne, fungos, cripta, curtume, órgão, barriga e sótão. O do HYPNOGOAT continua o de antes, de propósito.
- **Caravana:** o show acontece numa clareira pintada, com carroças, lanternas e tablado. As três carroças do mapa também são novas.
- **Acampamento:** fogueira, brasas, panela, saco de dormir, bigorna, baú, banco, estacas, palco, lampião, mural e ruína. Os acampamentos de sobreviventes ganharam barracas (não bloqueiam o caminho).
- **Itens:** 61 dos 106 ícones são novos, e aço, faca, saco de dormir, óleo e folhas deixaram de ser desenho de código.
- **Luthier:** cada um dos 19 instrumentos tem pintura própria na vitrine.
- Folhas originais, recorte e montagem em `ferramentas/repagina` (`python3 montar.py`). Peças em `assets/acampamento.webp`, instrumentos em `assets/ui/instrumentos.webp`, ligação em `js/repagina.js`.

## O que mudou na v37
- Saíram a cidade, as casas e a construção. História, abertura, Ulric Stein, monstros, lutas, as cinco casas de portal e os finais são os mesmos.
- Entrou o acampamento: peças que viajam, treino, abandono em três estágios, visitas da noite, luthier, Caravana e outros acampamentos.
- Os Solos viraram poderes: 68 melodias de monstro mais as de classe e de chefe, em fila de até três, com sete combinações. Só um poder de chefe por vez.
- Versões raras e malditas dos monstros: mais fortes, com melodia melhor. A chance cresce a cada monstro comum.
- As seis classes têm 30% a mais nos próprios elementos e um benefício no acampamento.
- 19 instrumentos do luthier, com som calculado no navegador.
- Saves antigos: solos mantêm o nível, monstros já dominados viram poder, peças de construção voltam como material. O que já estava construído fica de pé.
- Arquivos: `js/regras.js` (contas, testadas por `testes/regras.js`), `js/poder.js`, `js/acampa.js`, `js/encontros.js`, `js/timbres.js`, `js/caravana.js`, `js/fala.js`, `estrada.css`. Saíram `povo.js`, `vila.js` e `taverna.js`.

## O que mudou na v36

- **As cinco casas** refeitas: salas sorteadas, esconderijos, runas e um dono que caça. Saem os tubos, foles, nervos, braseiros, velas e a luta curta.
- **CARNIPTERA**: quinta casa, corpo, música e luta novos (`ferramentas/forno/bichos10.py`).
- **Músicas**: ECHOMAW reescrito (84 BPM, 2:29), DRUMHIDE com segunda caçada e cerco (2:24). HYPNOGOAT não mudou.
- **Arenas** próprias para DIRGEPIPE, ECHOMAW e CARNIPTERA (provisórias).
- **Portais** espalhados e **cinco cristais** no lugar das relíquias como chave do Portão. As relíquias continuam, com seus poderes.
- **Final**: o Rei Quieto cita a música dos cinco donos; o último refrão de Ulric traz as cinco notas dos cristais.
- **Monstros da superfície** (`js/bando.js`): chamam ajuda, cercam, vão para onde você ia, desconfiam de truque repetido e guardam o caminho dos portais.
- Quem já tinha vencido uma casa recebe o cristal dela.

## O que mudou na v35

- **Chão do mundo**: grama pintada com lâminas e texturas de floresta, musgo, areia, neve e carne sem repetição visível. `assets/chao.webp`, feito por `ferramentas/cidade/chao.py`
- **Fronteiras entre regiões** onduladas, com relva caindo por cima da borda e grãos espalhados. A colisão não mudou.
- **Água**: fundo escuro no meio, raso claro, espuma e pedras na margem.
- **Árvores e pedras**: cada uma com um tom, sombra de contato, raízes e folhas no pé.
- **Ruínas** com a mesma pedra dos muros da cidade e colunas acorrentadas.
- Noite um pouco mais clara. Código em `js/mundo2.js`, teste em `testes/mundo2.js`.

## O que mudou na v34

- **Casas por dentro**: lareira de pedra, parede de reboco com vigas e janelas, tapete de cor sorteada, cama, estantes, mesa e cadeira pintadas. Cada ofício tem as suas peças (ervas e frascos, bancada do luthier, prateleiras do mercador). `js/dentro.js`
- **Criptas por dentro**: sarcófagos, jaulas, crânios, esqueletos, colunas acorrentadas, gárgulas e braseiros roxos na sala do chefe, com círculo riscado no chão. Lajes com rachadura, musgo, poça e sangue antigo.
- **Meio-fio** de pedra em volta do calçamento da cidade e das estradas.
- Sombra das paredes assada no chão e borda nas paredes laterais.
- A câmera acompanha na hora quando o personagem é levado para longe, em vez de atravessar o mundo.
- Teste novo: `testes/dentro.js` confere que nenhum móvel fecha caminho em casas e criptas.

## O que mudou na v33
- Cidade pintada: casas, arena, muro, fonte, mural, postes, bancos, portais do DIRGEPIPE e de Vésper e as entradas de ECHOMAW, DRUMHIDE e HYPNOGOAT (`assets/cidade.webp`, `js/cidade2.js`, `ferramentas/cidade/atlas.py`). A colisão, as portas e os mundos salvos não mudaram.
- Calçamento novo de 256 unidades, sem emenda (`assets/calcada.webp`).
- O chão é pintado em passos curtos antes de você chegar. Mudar a nitidez não apaga mais o chão pronto: era a causa das travadas longas.
- Dia mais claro e quente. No máximo três avisos na tela.

## O que mudou na v32
- Uma música por vez. A abertura fecha todo o resto, e cada tipo de cena tem peça própria (`cena-medo`, `cena-queda`, `cena-sonho`, `cena-lar`, `cena-fim`). Uma peça espera a outra calar.
- Ambiente gravado para cada lugar, hora e tempo (`js/natureza.js`, `musicas/natureza`). As gravações são de domínio público: ver `musicas/natureza/CREDITOS.md`.
- O mato balança e faz barulho quando você ou um monstro passa. Os passos mudam com o chão.
- Coruja, lobo, sapo, sino e avisos do jogo cantam no tom da peça que está tocando (`tomA`).
- Depois de tocar inteira, a música do lugar descansa cerca de um minuto e deixa só a natureza.

## O que mudou na v31
- Abertura com pinturas em pixel art (`assets/abertura`), feitas com IA no Magnific. O que muda na hora da música continua vivo: tochas que apagam, olhos que abrem, a mata que se corrompe (`abViva` em `js/abertura.js`).

## O que mudou na v30
- ECHOMAW, DRUMHIDE e HYPNOGOAT sem prisão, com as mesmas regras de DIRGEPIPE: trechos por sala, erro que atrai o monstro e luta quando ele pega (`js/covil.js`, `js/covas.js`, `js/shows.js`).

## O que mudou na v29
- DIRGEPIPE (antes, os Tubos) sem prisão: cada sala ensina um trecho da música do monstro, e ser pego vira luta (`js/pipe.js`, `js/dread.js`).
- As casas ganharam nomes: DIRGEPIPE, ECHOMAW, DRUMHIDE e HYPNOGOAT. O monstro tem o nome da casa.

## O que mudou na v28
- Cada um dos 60 monstros comuns tem um arranjo próprio (`js/arranjos.js`): refrão, contracanto, baixo, levada, desenho repetido e um jeito de tocar. A banda inteira entra no primeiro compasso, mesmo contra os fracos (`js/trupe.js`). Quem joga continua tocando poucas notas.
- A luta muda de seção quando o monstro se fere, a banda responde a cada acerto, tropeça no erro e fecha a música no golpe da vitória.
- 18 instrumentos novos: cravo, viela, kalimba, koto, sitar, ocarina, fagote, trombone e outros (`musicas/folk.mp3`, gerado por `ferramentas/musica/folk.py`). No gráfico leve o jogo usa os sons sintetizados.
- Cada monstro ataca e se transforma do seu jeito (`js/bizarro.js`). No poder dele o corpo muda pela metade. Perto da morte, muda de vez, e a tela muda junto, por trás das notas.
- Testes: `node testes/arranjos.js` e `node testes/bizarro.js`.

## O que mudou na v27
- O guia agora se chama Ulric Stein.
- Tocar pelo microfone, sem cabo (`js/microfone.js`): P, Usar o microfone. Mede o quarto, a caixa de som e a força da sua mão, e ajusta sozinho. Lembra a escolha e religa ao entrar. Teste: `node testes/microfone.js`.

## O que mudou na v26
Som e canções:
- Cada chefe e cada caçador tem uma canção própria, com começo, verso, refrão, quebra e volta (`js/cancoes.js`). A banda cresce em cinco camadas conforme você toca bem (`js/regencia.js`).
- Os monstros comuns ganharam tema em modo antigo: dórico, frígio, eólio ou mixolídio (`js/temas.js`, `js/trupe.js`).
- As 21 músicas do mundo foram refeitas nos modos, com bordão e segunda voz em quintas paralelas (`ferramentas/musica/modos.py`).
- Mesa de som (`js/mesa.js`): o que você ouve muda na moita, no barril, debaixo d'água, em casa, sendo procurado e sendo caçado. Ajustes: Desligada, Suave ou Completa.
- Silêncio de verdade: opcional, começa desligado. Escondido, o monstro ouve o seu microfone. Nada é gravado.
- Efeitos sonoros refeitos em Ré dórico (`js/sons.js`).
- Afinações opcionais em P: Drop D e DADGAD, nas lutas e canções. As lições usam a padrão (`js/afina.js`).
Menos coisas repetidas (`js/junta.js` converte os saves antigos sem perder nada):
- Mesa de alquimia virou Caldeirão. Oficina mecânica virou Bancada reforçada.
- As seis essências viraram uma. O Altar tem só runas: as da sua música e a do instrumento.
- Sangue lunar serve para o reforço acima de +5, e a peça que passa daí vira lunar.
- Pedidos e contratos viraram o mural da praça: três trabalhos por dia.
- O sino avisa de ladrão e de evento. Espantalho saiu das receitas; os que existem contam como sino.
- Na sua vila, cada morador faz uma coisa só: Bento reforça em casa, Cira deixa uma poção por manhã, Abel traz um achado a cada 3 dias, Nara marca a cripta mais próxima, Oda avisa do evento antes, Sálvia segura a lucidez, Íris faz caixinha e fumaça durarem mais.
- Testes novos: `cancoes`, `temas`, `mesa`, `afina`; o de `save` cobre a conversão.

## Teclas
WASD anda, Shift agacha, F tocha, R pedra, E interage e embosca, Z se esconde ou mergulha, Espaço pula, Q corre de susto, J pulso, 1 a 9 barra rápida, X pega peças de volta,
I mochila, C criar, B acampamento, G personagem, K habilidades, V repertório, N caderno, L lições, U canções, M mapa, O banda, H ajuda, vírgula ou a engrenagem abrem os ajustes.

## Trilha sonora
A trilha é original. As músicas do mundo são gravadas pelos programas de `ferramentas/musica`; as das lutas são tocadas na hora. Quatro estilos: rock (perseguição e combate, com orquestra nos chefes), horror (noite, criptas, praga), medieval (vila, cidade, campos) e lo-fi (fogueira, neve, cogumelos). Cada tema é uma linha de `musicas/lista.js`; `est` escolhe o estilo. Os arranjos ficam em `js/estilos.js`; a orquestra dos chefes e os quatro temas de vitória, em `js/epico.js`. Os instrumentos são sintetizados ao abrir o jogo (`js/dsp.js` e `js/banco.js`), sem gravação de ninguém. Os grunhidos vêm do mesmo lugar e têm posição: com fone, dá para ouvir quem está atrás. No ajuste de nitidez Leve o jogo usa sons mais simples.

## Engrenagem
Volumes separados: geral, música, efeitos, ambiente (vento, rio, chuva, fogo, insetos, trovão) e o som do seu instrumento. Também tremor da tela, clarões, partículas, nitidez e tela cheia.

## Ajustes e testes
Teste de DIRGEPIPE: `node testes/dread.js` (com `mapa` no fim, desenha a planta).
Os números de equilíbrio ficam em `js/balance.js` e no topo de `js/ficha.js`; os eventos, em `js/eventos.js`. Os monstros e os impactos são imagens geradas pelos programas de `ferramentas/forno` (Python com numpy, scipy e Pillow): `python3 assa.py pasta` e `python3 golpe.py pasta`. Testes, com Node: `node testes/duelo.js`, e também `chefes`, `solos`, `musica`, `cripta`, `banda`, `conteudo`, `save`, `susto` e `som`.

Projeto de estudo, sem fins comerciais. Fontes Jersey 10 e 15: licença OFL. Biblioteca supabase-js: licença MIT.
