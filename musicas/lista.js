'use strict';
/* ================= TRILHA ORIGINAL DE OUTBREAKER =================
   Cada tema e uma partitura curta, composta para o jogo e tocada na hora pelo sintetizador.
   Para trocar um tema, mude so a linha dele. tom: nota MIDI; modo: escala; ac: graus dos acordes, um por compasso;
   mel: melodia de cada compasso em grau.duracao (em tempos), '-' e pausa; v: voz da melodia; ar: voz do acompanhamento;
   gr: baixo marcante; v2: voz da segunda metade; oit: melodia uma oitava acima;
   bt: forca da percussao (0 a 1); ch: forca do chao harmonico; ds: chance de a melodia entrar em cada frase. */
const TEMAS={
 // ---- abertura e convivio
 // menu: re menor, passo de cavalgada, baixo grave; flauta na primeira parte, coro e harpa na segunda
 intro:{bpm:88,tom:50,modo:'menor',ac:[0,0,5,6,0,3,4,4,5,6,2,0,5,3,4,0],v:'sopro',v2:'voz',ar:'corda',bt:.62,gr:1,ch:1,ds:1,oit:1,mel:'0.1 4.1 4.1 5.1|4.3 2.1|5.1 4.1 2.1 3.1|1.3 1.1|0.1 4.1 4.1 7.1|6.1 5.1 3.2|4.1 3.1 1.1 2.1|1.3 -.1|7.2 9.1 7.1|8.2 6.1 8.1|9.1 8.1 6.1 4.1|7.3 4.1|7.1 7.1 9.1 11.1|10.1 9.1 7.2|8.1 6.1 5.1 4.1|7.4'},
 // Refrao: danca de praca em re mixolidio, com sino na segunda parte
 cidade:{vol:.75,bpm:104,tom:62,modo:'mixo',ac:[0,6,3,0,0,6,4,0,3,0,6,3,3,0,6,0],v:'sopro',v2:'sino',ar:'corda',bt:.5,gr:.35,ch:.6,ds:.8,mel:'4.1 4.1 2.1 4.1|5.1 4.1 2.2|3.1 5.1 7.1 5.1|4.3 2.1|0.1 2.1 4.1 2.1|1.1 3.1 5.1 3.1|4.1 3.1 2.1 1.1|0.4|5.2 7.2|4.1 2.1 4.2|6.1 5.1 4.1 3.1|5.3 -.1|5.1 7.1 9.1 7.1|7.1 4.1 2.2|1.1 2.1 3.1 1.1|0.4'},
 vila:{bpm:92,tom:60,modo:'maior',ac:[0,3,0,4,5,3,4,0],v:'sopro',ar:'corda',bt:.35,ch:.5,ds:.8,mel:'4.1 2.1 0.1 2.1|3.2 5.2|4.1 2.1 4.1 7.1|6.3 -.1|5.1 4.1 2.1 0.1|3.2 2.1 1.1|1.1 2.1 1.1 -1.1|0.3 -.1'},
 fogueira:{bpm:60,tom:55,modo:'dorico',ac:[0,3,0,6],v:'corda',ar:'corda',bt:0,ch:.7,ds:.7,mel:'0.2 2.1 3.1|5.3 3.1|4.2 2.2|1.2 0.2'},
 // ---- mundo
 'bioma-0':{bpm:76,tom:57,modo:'dorico',ac:[0,3,6,0,2,3,4,0],v:'sopro',ar:'corda',bt:.22,ch:.6,ds:.6,mel:'4.2 2.1 0.1|3.2 5.2|6.1 5.1 4.2|2.3 -.1|2.1 4.1 6.2|5.3 3.1|4.1 3.1 1.2|0.3 -.1'},
 'bioma-1':{bpm:63,tom:52,modo:'menor',ac:[0,5,0,4,3,5,1,4],v:'osso',ar:'grave',bt:.1,ch:.9,ds:.5,mel:'0.1 0.1 2.2|-.4|4.1 3.1 2.1 0.1|-.4|3.2 2.2|-.4|1.1 1.1 3.2|4.3 -.1'},
 'bioma-2':{bpm:56,tom:50,modo:'frigio',ac:[0,1,0,6],v:'grave',ar:'vidro',bt:.08,ch:1,ds:.5,mel:'0.3 1.1|2.2 1.2|0.4|-1.2 0.2'},
 'bioma-3':{bpm:80,tom:52,modo:'frigio',ac:[0,0,1,0,3,1,6,0],v:'voz',ar:'osso',bt:.3,ch:.6,ds:.5,mel:'0.1 1.1 2.1 1.1|0.4|1.1 2.1 4.2|3.2 2.1 1.1|3.2 5.2|4.1 3.1 2.2|1.2 -1.2|0.4'},
 'bioma-4':{bpm:58,tom:59,modo:'menor',ac:[0,2,5,4],v:'vidro',ar:'vidro',bt:0,ch:.9,ds:.6,mel:'4.2 7.2|6.1 4.1 2.2|5.3 4.1|4.4'},
 'bioma-5':{bpm:70,tom:49,modo:'frigio',ac:[0,1,0,4],v:'grave',ar:'grave',bt:.35,ch:1,ds:.6,mel:'0.1 0.1 1.2|1.1 0.1 -1.2|0.1 2.1 1.2|4.1 3.1 1.2'},
 'bioma-6':{bpm:72,tom:62,modo:'maior',ac:[0,4,5,3,0,2,3,3],v:'sino',ar:'vidro',bt:.08,ch:.8,ds:.7,mel:'7.1 4.1 2.2|8.2 6.2|7.1 5.1 4.2|5.3 -.1|4.1 7.1 9.2|8.3 6.1|7.2 5.2|3.4'},
 'bioma-7':{bpm:84,tom:54,modo:'mixo',ac:[0,6,3,0],v:'sino',ar:'vidro',bt:.3,ch:.6,ds:.6,mel:'0.1 4.1 7.2|6.1 4.1 1.2|3.1 5.1 7.2|4.3 -.1'},
 'bioma-9':{bpm:78,tom:60,modo:'maior',ac:[0,5,3,4,2,5,1,4],v:'voz',ar:'vidro',bt:.12,ch:1,ds:.8,mel:'2.2 4.2|5.2 7.2|7.1 5.1 3.2|4.4|6.2 4.2|5.1 4.1 2.2|1.2 3.2|4.4'},
 noite:{bpm:54,tom:52,modo:'menor',ac:[0,5,3,4],v:'sopro',ar:'corda',bt:0,ch:1,ds:.4,mel:'4.3 2.1|5.4|3.2 2.1 1.1|4.4'},
 cripta:{bpm:50,tom:47,modo:'frigio',ac:[0,1,0,1],v:'osso',ar:'grave',bt:.12,ch:1,ds:.4,mel:'0.1 -.1 0.1 1.1|-.4|4.2 1.2|0.4'},
 lua:{bpm:104,tom:49,modo:'frigio',ac:[0,0,1,1,0,3,1,4],v:'voz',ar:'grave',bt:.7,ch:.9,ds:.7,mel:'0.1 0.1 1.1 0.1|4.2 3.1 1.1|1.1 1.1 2.1 1.1|5.4|4.1 3.1 1.1 0.1|3.2 5.2|1.1 2.1 1.2|4.4'},
 // ---- luta
 combate:{bpm:126,tom:52,modo:'menor',ac:[0,0,5,6,0,0,3,4],v:'corda',ar:'grave',bt:.9,ch:.4,ds:.85,mel:'0.1 2.1 4.1 2.1|7.1 6.1 4.2|5.1 4.1 2.1 5.1|6.2 4.2|4.1 4.1 7.1 6.1|4.1 2.1 0.2|3.1 5.1 7.1 5.1|4.3 -.1'},
 chefe:{bpm:138,tom:48,modo:'frigio',ac:[0,1,0,6,0,3,1,4],v:'grave',ar:'grave',bt:1,ch:.8,ds:.9,mel:'0.1 0.1 1.1 0.1|5.1 4.1 3.1 1.1|0.1 4.1 7.2|6.1 5.1 3.2|7.1 7.1 8.1 7.1|5.2 3.2|1.1 3.1 5.1 1.1|4.4'},
 captura:{bpm:88,tom:60,modo:'maior',ac:[0,3,4,0],v:'sino',ar:'vidro',bt:.1,ch:.7,ds:1,mel:'0.1 2.1 4.2|5.1 4.1 7.2|6.1 7.1 8.2|7.4'}};
