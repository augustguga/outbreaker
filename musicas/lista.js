// Que musica toca em cada momento. Tempos em segundos: [arquivo, comeco, fim, volume de 0 a 1].
// Momentos: intro, dia, noite, lua, combate, chefe, fogueira, cripta, 'bioma-0' a 'bioma-9', 'criatura-lobo'...
// Os arquivos ficam na pasta Music, ao lado do index.html. No site, ligue a pasta pelo botao "Suas musicas".
// Nao ponha musica de terceiros no site publico: qualquer pessoa pode baixar.
window.MUSICAS={
 arquivos:{rpg:'RPG Musics playlist.mp3',dark:'DARK AMBIENT MUSIC  Black Death - Descent into an Abyss of Medieval Darkness.mp3'},
 trechos:{
  // a abertura comeca na primeira faixa e segue a ordem do arquivo
  intro:[['rpg',0,299,.9],['rpg',299.4,690,.7],['rpg',691,995,.8],['rpg',996.2,1262,.65],['rpg',1264,1643,.65],['rpg',1653,1948,1],['rpg',1951.5,2295,.75],['rpg',2296.2,2688,.75],['rpg',2690,3029,.65],['rpg',3031,3262,.9],['rpg',3264.4,3527,.65]],
  dia:[['rpg',691,995,.6],['rpg',996.2,1262,.5],['rpg',1653,1948,.8],['rpg',2296.2,2688,.6]],
  fogueira:[['rpg',1653,1948,.8],['rpg',0,299,.7]],
  combate:[['rpg',1951.5,2295,.8],['rpg',299.4,690,.75],['rpg',3264.4,3527,.65]],
  chefe:[['rpg',2690,3029,.75],['rpg',1264,1643,.75]],
  noite:[['dark',3,144,1],['dark',285,445,1],['dark',445,555,1],['dark',718,996,1]],
  cripta:[['dark',555,718,1],['dark',996,1185,1],['dark',718,996,1]],
  lua:[['dark',1185,1282,1],['dark',1282,1456,1]],
  'bioma-5':[['dark',144,285,1],['dark',1282,1456,1]]}};
