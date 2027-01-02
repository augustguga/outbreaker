# OUTBREAK: identidade visual (proposta 2, à espera das provas)

Ideia central: **um jogo de fantasia sombria perdido, feito entre 1994 e 2002.** Tudo gerado do zero, sem filtro sobre pintura antiga. As referências do Guga guiam técnica e clima: não copiar personagem, composição, marca nem o espírito da floresta do filme.

## Três linguagens, uma paleta
| Onde | Linguagem |
|---|---|
| Capa, abertura, finais, cartas | Ilustração a nanquim, como a arte da caixa do jogo: preto pesado, hachura, poucas tintas chapadas, grão |
| Cenários de luta, caravana, vila, fogueira | RPG 3D de 1999 a 2002: modelos simples, textura de baixa resolução, pedra e musgo, céu pintado, luz de fogo |
| **Monstros (decidido)** | 3D de PS1: poucos polígonos, textura de 64 pontos, 15 bits com pontilhado, contorno preto. Feitos por código em `ferramentas/ps1` |
| Retratos, heróis, itens | Pixel art de 16 bits ou o mesmo 3D (a decidir): rampa de poucas cores com brilho alto, sombra preta, pontilhado, carne e osso com volume |

## Paleta comum
- Céu: violeta #3a1a8a, azul elétrico #2a1aff, magenta #b02ad0
- Mata: preto esverdeado #07100a, verde-azulado #1f6a5a, verde ácido #6fe04a
- Fogo e luz: laranja #ff7a1e, amarelo #ffd23a
- Pedra e aço: #5a5a78, #b8c0e0
- Corrupção: vinho #4a0812, vermelho #ff2a20

Leitura: violeta é noite, verde é vida, laranja é abrigo, vermelho é perigo. Vermelho forte fora da corrupção só em detalhe pequeno (flor, olho).

## Regras
0. **Monstro não tem instrumento no corpo.** Nada de tambor, sino, cano de órgão, corda ou diapasão. A música é a luta; o bicho é carne, osso, olho, pele e uma deformidade só dele.
1. Silêncio e solidão: muito céu, figura pequena, lugar enorme.
2. Uma coisa errada em cada cena, sem explicar.
3. Simples como a técnica da época. Nada de detalhe microscópico.
4. Proibido: brilho plástico moderno, desfoque de lente, pele lisa, simetria perfeita, texto, assinatura.

## Vesper
Cervo gigante e magro de madeira velha e musgo; peito oco com luz verde; chifres em dois arcos que se fecham em forma de lira, com cordas de luz; rosto de crânio de cervo com musgo, sem olhos, mariposas saindo. Corrompida: cordas arrebentadas, peito vermelho, madeira rachada em brasa.

## Bases de pedido (inglês)
- **NANQUIM:** `Hand-inked 1970s dark fantasy illustration, surreal, heavy black brush linework, hand-drawn crosshatching, large solid black areas, flat spot colours only, limited screenprint palette, slight misregistration, paper grain, no gradients, no text, no signature.`
- **JOGO ANTIGO:** `In-game screenshot look of a dark fantasy PC role-playing game from around 2001: simple low-polygon models, low-resolution hand-painted stone, bark and moss textures, flat foliage cards, painted violet and electric-blue night sky, teal and poison-green vegetation, warm orange firelight, lonely and eerie, slightly crude, no interface, no text, no modern rendering, no lens blur.`
- **16 BITS:** `Early 1990s 16-bit VGA fantasy game sprite, chunky visible pixels, limited colour ramp with strong highlights, deep black shadows, dithering, sculpted muscular volume, grotesque, pure black background, no text.`

## Primeiro lote (7 imagens)
1. **Capa verde, 16:9, NANQUIM:** `Wide view from inside a pitch-dark ancient forest: colossal knotted trees and roots frame a glowing clearing of flat acid green and pale yellow light. Centre, small, on a root mound: the solid black silhouette of a gaunt giant stag seen from the side; its two antlers curve upward and inward like a lyre, thin strings of light stretched between them, one green light glowing in its hollow chest. Calm upper third for a title.`
2. **Capa vermelha** (usa a 1 como referência): `Same drawing, same framing, same trees and roots line for line. The stag is gone; in its place a huge cracked blood-red moon fills the clearing. Palette: black, wine, blood red, orange.`
3. **Vesper de perto, NANQUIM.**
4. **Ossário, JOGO ANTIGO** (fundo de luta, chão livre embaixo).
5. **Ossário, NANQUIM** (mesma cena, para comparar).
6. **Fogueira na mata à noite, JOGO ANTIGO**, com um violão encostado no tronco.
7. (Saiu: os monstros agora são feitos por código.)

# Direção 3D (1/jan, aprovada pelo Guga: "quero o game inteiro assim")
Mundo inteiro em 3D de PC de 1999 a 2006. Mecânicas iguais; muda o gráfico. Base: demo em `/home/claude/clareira`.
- **Céu é protagonista:** nuvens pintadas grandes, violeta e azul elétrico; pôr do sol rosa e magenta; lua enorme; aurora verde e roxa nas terras ruins.
- **Um marco no horizonte sempre:** torre, montanha com torre no topo, árvore colossal, castelo. O jogador vê de longe aonde pode ir.
- **Cada região tem uma cor dominante e uma luz contrária:** vale (pôr do sol rosa, grama e flor laranja), lago (crepúsculo lilás, água verde), outono (folha laranja, céu violeta, torre preta), mata alta (verde ácido, lua verde, tochas), terra dos duendes (azul, cogumelo-casa com pontos de luz, caldeirão), castelo (verde tóxico e lava).
- **Vegetação em primeiro plano** (flor, lírio, capim alto) e caminho que convida a andar.
- **Gente do mundo:** caravanas na estrada, patrulhas encapuzadas com lança e tocha, duendes em volta do caldeirão, viajante sentado no fogo.
- **Montarias e cavaleiros** de armadura que brilha; esqueleto com brilho frio por dentro.
- **Fogo de cor diferente por lugar:** laranja no abrigo, verde no amaldiçoado, azul na magia.
- **Espécies jogáveis:** humano, elfo, homem-sapo, homem-lagarto, duende, anão (a confirmar).
- **Andar clicando**, WASD como opção. Batalha no próprio cenário, câmera de cinema, transformação e poderes exagerados. Braço do violão com as notas vindo continua.
- **Som:** nada agudo e repetido (o grilo sintetizado irritou). Vento, folhas, fogo, graves distantes.
- **Magnific (20 por dia):** capa, itens, ícones, menus, telas e conceitos das espécies. Nada de cenário de luta.
- Referências são ideia de clima: não copiar personagem, mapa nem marca de outro jogo.

## Estado do jogo final em 3D (`/home/claude/outbreak3d`, v60)
- `js/m3d.js` so desenha: le World, mobs, npcs, LT, CLI. Regras intocadas. `M3.rumo` transforma WASD e clique em direcao; `M3.mt` e o ladrilho sob o mouse.
- Texturas: `ferramentas/mundo3d/tex.py`. Herois em 3D: `ferramentas/gente/exporta.py`. Link de teste: `ferramentas/teste.py destino` (sem contas nem dupla).
- Em 3D: mundo aberto, dez biomas, coleta, construcao, fogueira, noite, clima. Moradores e monstros ainda sao fotos em pe.
- Falta: luta no proprio cenario com camera de cinema, casas, criptas, Vesper, especies, interface nova, monstros como modelo vivo, quatro jogadores.
- Marco no horizonte e raro; mata fechada tambem vale (pedido do Guga).
- `js/m3obj.js`: todos os objetos do mapa em 3D (acampamento, lugares, casas dos donos vistas de fora, desafios musicais, plantio, isca, pegadas). Novo id = nova chamada `simples(id,nome,quantos,pecas)`. Coisa que se mexe entra em `K.vivo`.
- Marcos (id 200), bichos e gente continuam fotos em pe: o Guga gosta. Os 5 mais perto saem com o dobro da nitidez.
- Entrada de luta no 3D: camera avanca, escurece, abre o palco (`LUTA` em m3d.js). Nunca mostrar o mundo antigo enquanto o 3D carrega (`espera`).

## Direcao fechada com o Guga em 01/01 (valem como regra)
- **O que o jogador constroi e 3D; o que o mundo esconde e sprite em pe, girando com a camera** (cripta, portoes, casas dos donos, marcos, fonte, pedra cantante, alaude). Lista em `M3.retrato` (m3obj.js). Flor-sino, coracao, pedras, totem, porta cantante e casa da CARNIPTERA estao em 3D ate o Magnific pintar: ao chegar, registrar no ATLAS como `z_<id>` e o retrato entra sozinho.
- **Um tom so**: `js/m3luz.js` passa tudo pelo mesmo acerto de cor. Musgo frio, madeira escura, pedra azulada, osso. Cor viva so em fogo, magia e sangue.
- **Acampamento em etapas** (`js/m3camp.js`): Pouso, Acampamento, Refugio, Assentamento (7 tipos de peca e 24 pecas; chega gente). O enfeite nao ocupa ladrilho.
- **Luta no cenario** (`js/m3luta.js`): so filma; regra e HUD continuam em duelo.js/palcos.js. Dentro de cripta, casa e Vesper ainda vale o palco pintado (cena18).
- Costas dos bichos: `assets/bichos/c`, feitas por `node ferramentas/ps1/assa.js costas todos pasta`. HYPNOGOAT tem forno proprio e ficou sem.

## Atualização: HUD forjado, raças, menu, cenas e interiores em 3D
- **HUD e menus**: `js/forja.js` (estrutura) e `forja.css` (pele). Molduras em `assets/ui/f`, feitas por `ferramentas/forja/forja.js`; são provisórias até a pintura do Magnific, no estilo do logo (ferro velho, rachadura com brasa).
- **Logo**: `assets/ui/logo.webp` e `logo-sangue.webp` (o mesmo, com a brasa acesa). A imagem do Guga diz OUTBRAKE.
- **Raças**: `js/racas.js`. Uma passiva leve por raça. A raça sai do corpo escolhido, então o save não mudou.
- **Menu**: `js/m3cena.js`. Sorteia bioma, hora, chuva, etapa do acampamento, quem está no fogo e o que olha da mata.
- **Cenas**: `js/m3filme.js`. Cada cena monta um lugar, põe gente e luz e diz onde a câmera está. Texto, música e tempo continuam nos arquivos antigos.
- **Interiores**: `js/m3dentro.js`. Criptas, casas dos donos e dimensão de Vésper no mesmo motor do mundo.
- **Câmera gira, seta gira**: setas e som espacial usam `giraT`/`rumoT` (js/furtivo.js). Nada que aponte direção deve usar o ângulo do mundo direto.

## Poderes em 3D e visual antigo (01/01, 20h)
- Nada do motor antigo em cena: `js/m3fx.js` (moldes, matéria, fumaça/fogo/sangue, marcas no chão, espectro) e `js/m3magia.js` (82 poderes, projéteis, batidas, ataques dos monstros). `js/m3luta.js` rege.
- Quatro tempos: invocação com runa, forma, impacto (.94 s), resto no chão. Osso, ferro, ferrugem e brasa; uma cor viva por poder.
- O 2D de golpes.js, magias.js, duelo.js, bizarro.js e palcos.js só existe sem WebGL.
- Repertório: a prévia usa a mesma cena (`M3.previa`).
- Ajustes, "Visual antigo" (`PF.retro`): ~300 linhas de altura com pixel inteiro, 19 tons por canal com pontilhado 4x4. HUD continua nítido.
- Cripta: ambiente .7, tocha 1.5; chão de pedra dessaturado ao carregar.

## Lote do Magnific de 01/01 à noite (19 de 20 imagens grátis)
- HUD forjado: originais em `/home/claude/mag0102`, recorte e montagem em `ferramentas/forja/magnific.py` (fundo verde). Gera `assets/ui/f/*` e `assets/zs.webp`.
- Flor-sino, coração, pedra, totem, porta cantante e casa da CARNIPTERA: `js/pintados.js`, com os estados do jogo.

## Rodada do lançamento (v61)
- Nome: **OUTBREAK**. O logo foi remontado com as letras originais (assets/ui/logo.webp e logo-sangue.webp).
- Braço: js/braco.js. Madeira, trastes = tempos, lâmina = hora de tocar, pergaminho = próxima nota. Cores por corda em VS (violão/guitarra) e VU (ukulele).
- HUD simples: js/simples.js. Sem número nem frase na tela quando um desenho resolve. Dica de tecla só nas primeiras vezes.
- Fogueira: js/roda.js. Faixa de ícones embaixo; parado = câmera de cinema; mexeu o mouse = câmera é do jogador. O personagem senta de frente para o fogo.
- Aprender melodia: barra de 0 a 100 (m.ap, regras.js). Cheia e capturada, vira magia.
- Fluidez: nunca recalcular tudo no mesmo quadro. Figuras: poucas por quadro (DONO em m3d.js). Terreno: um pedaço por quadro (adianta). Voz dos monstros: segundo plano (vozw.js).

- Escolha e criação de personagem: js/palco3.js, "A beira do lago". É um pedaço do mundo de verdade (M3.visita), sem recorte pintado. O Guga não quer silhueta desenhada nem deus no fundo.

## Gente feita no jogo (ateliê)
- `js/gente3.js` (contas, malha, poses, texturas, instrumentos) e `js/gente3c.js` (raças, corpos, rostos, cabelos, roupas, chapéus) geram o personagem na hora. Não há mais arquivo pronto por personagem.
- A ficha salva é `look.k = '~' + 11 letras`: raça, sexo, corpo, rosto, cabelo, cor do cabelo, pele, enfeite, roupa, cor da roupa, chapéu. Os dez corpos antigos viram fichas em `GNA` (js/gente.js), então saves antigos continuam valendo.
- 3D: `pessoa()` em `js/m3d.js`, calculado em `js/gentew.js`. 2D (retratos, rostos, cenas): `js/atelie.js`. Tela: `js/criar.js`.
- Roupa nova: uma linha em `ROUPAS`, texturas em `TXR`, a peça dentro de `G.corpo` e o chapéu em `chapeu`. A ordem da lista não pode mudar. Teste: `node testes/atelie.js`.
- `assets/m3/g` e as folhas `assets/gente/{mul,car,loi,mor,hua,elf,ano,sap,lag,due}*` ficaram sem uso.

## Céu, tempo, luz e gestos
- `js/m3ceu.js`: o céu de cada dia sai de `ceuDia(dia, semente, bioma)`: 4 pores do sol (`PORES`), 5 noites (`NOITES`), fase da lua. Lua de Sangue vira redemoinho. Chuva em riscos, raio e arco-íris também moram aqui.
- Feixes entre as árvores, sombra de nuvem, canto escuro e chão molhado ficam no acabamento (`js/m3luz.js`, bloco FEIXE). Na qualidade mais baixa esse bloco desliga sozinho.
- Gestos: poses em `gestos()` e `luzes()` de `js/gente3.js` (`l_` = com luz na mão). O punho de cada quadro sai em `o.mao`; `js/m3mao.js` prende a tocha, o lampião, a vara, a garrafa e a pedra.
- Testar um céu: `M3.ceuFixo={por:0,noi:1,cob:.45,fase:.5}` e `WM.data.time`.

## Rodada do medo (v66)
- `js/rumo.js`: todo monstro contorna obstáculos (`caminhoB`, ligado em `mv`). ESPREITA: os donos das casas saíram do sorteio comum; aparecem um por vez, mudos, ao lado de um tronco (`q.ap`), no máximo uma vez por dia do jogo (duas com lucidez abaixo de 40%).
- `js/m3delirio.js`: o delírio das lutas, dentro da película, só atrás do monstro. Cores em `M3.DELIRIO.cor`, desenho por `dm`.
- A luta nunca usa o palco antigo quando há 3D: se falhar, `reserva()` segura o último quadro e o motivo fica em `localStorage.ob_falha3d`.

## Horizonte, estrada e assento (v67)
- `js/m3longe.js`: o que se vê além do raio montado. Terra, mata, serras e trilhas saem das mesmas contas do mundo (nada pintado). A serra baixa quando você chega perto. Nasce aos poucos (1,6 ms por quadro) e fica guardado. Conferir com `M3.longe.dbg()`.
- Névoa: ar limpo por padrão em `luz()` (js/m3d.js). Só `neblina`, `nevasca` e `areia` fecham a vista.
- Estrada velha: `M3.estrada(x,y)` em js/m3camp.js, mesma linha de `Regioes.trilha`; é só desenho, vale em mundo salvo.
- Assento: `M3.assentos` e `M3.viraT`; poses `banco`, `toca_b`, `palma` em js/gente3.js. Desenho e lugar de sentar são a mesma lista.
- Entrada sem relâmpago: `RAIO` (js/corrompe.js) devolve sempre zero.

## O que sobrou (v68)
- `js/estrut.js`: castelo, cemitério, capela, vila, torre e círculo. Um por casa de 96 passos, planta em letras (`PLANTA`, `LETRA`), teste em `testes/estrut.js` (todo baú e braseiro precisa ser alcançável). Objetos 210 a 229.
- Três perguntas: por quê (HIST), o que ganha (baú, altar, cova), o que muda (braseiro 226 vira 227: luz segura para sempre).
- Mundo antigo: `migraEst` guarda em `estN` e `estB` o que já foi pisado ou construído; ali nada aparece.
- Beira da estrada: `World.beira` põe placa (218), carroça (217), ossada e cruz. Modelos em `js/m3estrut.js`; vultos ao longe em `js/m3longe.js`.

## Fogueira, barraca e estrada (v69)
- `js/gente3c.js`: sete corpos de estrada (gnomo, gigante, fada, espírito, raposa, urso, coruja) no mesmo ateliê; nunca aparecem na criação de personagem.
- `js/m3gente.js`: `FIG` diz quem é quem; todo mundo que `hero()` desenha fica em pé em 3D. Gestos extras: `p3`, `olha`, `i3`, `deit`, `alt`.
- `js/visitas.js`: sete visitas raras, uma por noite. O que muda fica em `P.d.mar`.
- `js/comercio.js`: `UI.p_comer`, a barraca única. Loja nova = `abreB({k,n,of,cor,fala,L})`.
- `js/bandidos.js`: mascate, falso viajante e bando na estrada; `duelaB` é o duelo de frases. Conhecidos e perdas em `P.d.bnd`.
- Testes: `testes/visitas.js`, `testes/estrada.js`.

## Acabamento dos personagens (v71)
- Boca, sobrancelha e sombra do nariz seguem a curva da pele: `sup(x,y)` em `humano()`. Nada de placa reta no rosto.
- `sombra(c)`: oclusão pintada nos vértices, só no primeiro quadro de cada movimento.
- 12ª letra da ficha é o ofício: 1 avental, 2 mochila, 3 correio, 4 pá, 5 capa curta, 6 cesto, 7 capa comprida, 8 xale, 9 ombreira e cachecol.
- Metal facetado: `Cena.duro`. Luz de contorno: `contorno()` e `RIM` em `js/m3d.js`, na cor do horizonte do bioma.

## v72: o chão e a luz do mundo
- Chão em duas escalas giradas, misturadas por ruído: o desenho não se repete à vista. A segunda escala some antes de cada divisa (canal alfa de `mapD`), senão aparece uma emenda reta.
- Divisas por altura: areia, neve e terra entram nas frestas escuras da pedra primeiro.
- Sombra de contato: objetos pelo canal azul de `mapD` (raio em passos, `RAIOS`), gente e bichos por `PES` (16 por quadro).
- `FURO` escurece o meio metro de baixo de todo objeto; `raiz` pinta a base do capim com a cor do chão onde ele nasce.
- `ponta`: cristal acende da base para a ponta e respira.
- `VIV` em m3luz.js: quanto de cor cada terra conserva no filme final.
