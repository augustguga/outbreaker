'use strict';
/* ================= TRILHA ORIGINAL DE OUTBREAKER: rock, horror, medieval e lo-fi, por contexto =================
   Cada tema e uma partitura curta, composta para o jogo e tocada na hora pelo sintetizador.
   Para trocar um tema, mude so a linha dele. tom: nota MIDI; modo: menor, frigio, dorico, harm (menor harmonica) ou dom (frigio dominante);
   ac: graus dos acordes, um por compasso; mel: melodia de cada compasso em grau.duracao (em tempos), '-' e pausa;
   v: voz da melodia; v2: voz da segunda metade; ar: voz do acompanhamento;
   gr: forca do baixo; bp: batida do baixo (marcha, galope, lento, passo, pulso); tk: tambores de couro; co: coro grave;
   est: estilo do arranjo (rock, horror, medieval, lofi ou epico, que e rock com orquestra); f: forca do arranjo;
   bt: forca da bateria (0 a 1); ch: forca do chao harmonico; ds: chance de a melodia entrar em cada frase; vol: volume do tema. */
const TEMAS={
 // ---- abertura e convivio
 // menu: cavalgada em re menor harmonico; trompa e coro sobre baixo galopante
 intro:{est:'epico',f:0.8,co:0.9,bpm:92,tom:50,modo:'harm',ac:[0,0,5,4,0,3,5,4,5,5,3,0,1,3,4,4],v:'sopro',v2:'voz',ar:'corda',bt:.6,gr:1.1,bp:'galope',tk:.9,ch:1,ds:1,mel:'0.2 4.2|5.1 4.1 2.2|5.1 4.1 2.1 0.1|1.3 -.1|4.2 7.2|8.1 7.1 5.2|4.1 5.1 4.1 2.1|1.3 -.1|9.2 7.2|8.1 9.1 7.2|5.1 7.1 8.1 5.1|4.4|8.2 5.2|7.1 5.1 3.2|4.1 6.1 8.2|6.4'},
 // Refrao: taverna de madrugada; danca, mas com sombra
 cidade:{est:'medieval',vol:.8,bpm:96,tom:50,modo:'dorico',ac:[0,0,3,6,0,2,6,0,3,3,0,6,2,3,6,0],v:'corda',v2:'sopro',ar:'corda',bt:.3,gr:.7,bp:'passo',tk:.3,ch:.6,ds:.8,mel:'0.1 2.1 4.1 2.1|7.1 4.1 2.2|3.1 5.1 7.1 5.1|6.2 4.2|4.1 2.1 0.1 2.1|2.1 4.1 6.2|5.1 4.1 3.1 1.1|0.4|7.2 5.2|3.1 5.1 7.2|4.1 2.1 4.2|6.1 5.1 3.2|6.1 4.1 2.2|3.1 5.1 3.2|1.1 3.1 1.2|0.4'},
 vila:{est:'medieval',f:0.9,bpm:80,tom:52,modo:'dorico',ac:[0,3,0,6,2,3,6,0],v:'sopro',ar:'corda',bt:.15,gr:.5,bp:'passo',tk:.15,ch:.6,ds:.7,mel:'4.2 2.2|3.1 5.1 3.2|2.1 4.1 7.2|6.3 -.1|6.1 4.1 2.2|3.2 5.2|1.1 3.1 1.2|0.4'},
 fogueira:{est:'lofi',bpm:70,tom:50,modo:'menor',ac:[0,5,3,4],v:'corda',ar:'corda',bt:0,gr:.45,bp:'lento',ch:.8,co:.35,ds:.7,mel:'0.2 2.1 4.1|5.3 4.1|3.2 2.2|1.2 0.2'},
 // ---- mundo
 'bioma-0':{est:'medieval',f:0.85,bpm:70,tom:50,modo:'menor',ac:[0,5,3,4,0,2,5,4],v:'sopro',ar:'corda',bt:.12,gr:.8,bp:'passo',tk:.4,co:.4,ch:.8,ds:.55,mel:'4.2 2.2|5.3 4.1|3.1 2.1 1.2|1.3 -.1|0.1 2.1 4.2|6.2 4.2|5.1 4.1 2.2|1.4'},
 'bioma-1':{est:'horror',bpm:60,tom:47,modo:'frigio',ac:[0,1,0,5,3,1,6,0],v:'osso',ar:'grave',bt:.08,gr:.9,bp:'lento',tk:.5,co:.6,ch:1,ds:.5,mel:'0.1 0.1 1.2|-.4|4.1 3.1 1.1 0.1|-.4|3.2 5.2|-.4|1.1 1.1 3.2|0.3 -.1'},
 'bioma-2':{est:'horror',bpm:54,tom:48,modo:'frigio',ac:[0,1,0,6],v:'grave',ar:'vidro',bt:.05,gr:.9,bp:'lento',tk:.35,co:.5,ch:1,ds:.5,mel:'0.3 1.1|2.2 1.2|0.4|-1.2 0.2'},
 'bioma-3':{est:'medieval',bpm:78,tom:49,modo:'dom',ac:[0,0,1,0,3,1,6,0],v:'voz',ar:'osso',bt:.25,gr:1,bp:'marcha',tk:.8,co:.3,ch:.7,ds:.5,mel:'0.1 1.1 2.1 1.1|0.4|1.1 2.1 4.2|3.2 2.1 1.1|3.2 5.2|4.1 3.1 2.2|1.2 -1.2|0.4'},
 'bioma-4':{est:'lofi',bpm:66,tom:52,modo:'menor',ac:[0,5,2,4],v:'vidro',ar:'vidro',bt:0,gr:.8,bp:'lento',tk:.45,co:.8,ch:.9,ds:.6,mel:'4.2 7.2|5.1 4.1 2.2|6.3 4.1|4.4'},
 'bioma-5':{est:'horror',bpm:72,tom:46,modo:'frigio',ac:[0,1,0,4],v:'grave',ar:'grave',bt:.3,gr:1.1,bp:'pulso',tk:.8,co:.7,ch:1,ds:.6,mel:'0.1 0.1 1.2|1.1 0.1 -1.2|0.1 2.1 1.2|4.1 3.1 1.2'},
 'bioma-6':{est:'lofi',bpm:72,tom:50,modo:'dorico',ac:[0,3,0,6,2,3,6,0],v:'sino',ar:'vidro',bt:.05,gr:.7,bp:'passo',tk:.25,co:.5,ch:.9,ds:.65,mel:'7.1 4.1 2.2|3.2 5.2|7.1 6.1 4.2|6.3 -.1|6.1 7.1 9.2|8.3 5.1|6.2 3.2|4.4'},
 'bioma-7':{est:'rock',f:0.55,bpm:88,tom:49,modo:'dom',ac:[0,1,0,6],v:'sino',ar:'vidro',bt:.25,gr:.95,bp:'marcha',tk:.6,ch:.7,ds:.6,mel:'0.1 2.1 4.2|5.1 4.1 1.2|2.1 4.1 7.2|6.3 -.1'},
 'bioma-9':{est:'medieval',co:1,bpm:64,tom:51,modo:'harm',ac:[0,5,3,4,2,5,1,4],v:'voz',ar:'vidro',bt:.05,gr:.7,bp:'lento',tk:.3,ch:1,ds:.8,mel:'2.2 4.2|5.2 7.2|7.1 5.1 3.2|6.4|6.2 4.2|5.1 4.1 2.2|1.2 3.2|4.4'},
 noite:{est:'horror',bpm:52,tom:47,modo:'harm',ac:[0,5,3,4],v:'sopro',ar:'corda',bt:0,gr:.8,bp:'lento',tk:.4,co:.7,ch:1,ds:.4,mel:'4.3 2.1|5.4|3.2 2.1 1.1|6.4'},
 cripta:{est:'horror',bpm:50,tom:45,modo:'frigio',ac:[0,1,0,1],v:'osso',ar:'grave',bt:.08,gr:1,bp:'lento',tk:.7,co:.9,ch:1,ds:.4,mel:'0.1 -.1 0.1 1.1|-.4|4.2 1.2|0.4'},
 lua:{est:'epico',f:0.85,bpm:108,tom:47,modo:'frigio',ac:[0,0,1,1,0,3,1,4],v:'voz',ar:'grave',bt:.7,gr:1.1,bp:'galope',tk:1,co:.7,ch:.8,ds:.7,mel:'0.1 0.1 1.1 0.1|4.2 3.1 1.1|1.1 1.1 2.1 1.1|5.4|4.1 3.1 1.1 0.1|3.2 5.2|1.1 2.1 1.2|4.4'},
 // ---- luta
 combate:{est:'rock',bpm:128,tom:50,modo:'harm',ac:[0,0,5,4,0,3,5,4],v:'corda',v2:'sopro',ar:'grave',bt:.9,gr:1.1,bp:'galope',tk:.8,co:.3,ch:.4,ds:.9,mel:'0.1 2.1 4.1 2.1|7.1 6.1 4.2|5.1 4.1 2.1 5.1|6.2 4.2|7.1 7.1 9.1 7.1|8.1 7.1 5.2|5.1 7.1 9.1 7.1|6.3 -.1'},
 chefe:{est:'epico',co:1,bpm:140,tom:45,modo:'dom',ac:[0,1,0,6,0,3,1,4],v:'grave',v2:'voz',ar:'grave',bt:1,gr:1.2,bp:'pulso',tk:1,ch:.7,ds:.95,mel:'0.1 0.1 1.1 0.1|5.1 4.1 2.1 1.1|0.1 4.1 7.2|6.1 5.1 3.2|7.1 7.1 8.1 7.1|5.2 3.2|1.1 3.1 5.1 1.1|4.4'},
 // quando algo viu voce: tambor seco, sem descanso
 caca:{est:'rock',f:.6,vol:.9,bpm:132,tom:45,modo:'frigio',ac:[0,0,1,0,3,1,0,6],v:'osso',ds:.5,co:.5,mel:'0.1 0.1 1.1 0.1|4.2 1.2|0.1 0.1 3.1 1.1|1.4|5.1 4.1 1.1 0.1|1.2 3.2|0.1 1.1 0.1 1.1|0.4'},
 // ---- fim da historia
 dimensao:{est:'horror',f:.9,bpm:56,tom:49,modo:'harm',ac:[0,5,1,4,2,5,3,4],v:'voz',v2:'sino',ds:1,co:.7,mel:'4.2 7.2|8.3 7.1|5.2 4.2|2.4|7.1 5.1 4.2|3.2 1.2|2.1 4.1 1.2|0.4'},
 final:{est:'epico',f:1,bpm:148,tom:45,modo:'harm',ac:[0,5,3,4,0,2,5,4],v:'voz',v2:'sopro',ds:1,co:1,tk:1,mel:'4.2 7.2|9.1 8.1 7.2|5.1 7.1 8.1 5.1|6.4|7.1 7.1 9.1 7.1|11.2 9.2|8.1 7.1 5.1 4.1|6.2 4.2'},
 desperta:{est:'medieval',f:.8,bpm:72,tom:50,modo:'maior',ac:[0,4,5,3,0,2,3,4],v:'sopro',v2:'voz',ds:1,co:.8,mel:'0.2 4.2|4.1 6.1 4.2|5.2 7.2|5.3 4.1|7.2 9.2|6.1 4.1 2.2|3.1 5.1 4.1 1.1|0.4'}};
