/* segundo plano: so as contas da voz dos monstros */
importScripts('dsp.js'+location.search,'vozes.js'+location.search);
onmessage=e=>{const{id,sr,V,E,s,c}=e.data;let d=null;try{d=Float32Array.from(DSP.bicho(sr,V,E,DSP.rng(s),c))}catch(q){}postMessage({id,d},d?[d.buffer]:[])};
