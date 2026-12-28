// microfone acustico: node testes/microfone.js. Corte de som do jogo e preferencias
const{G}=require('./conteudo.js'),{t,fim}=require('./base');
G('In.gate=.01;PF.acu=1;PF.fone=1;PF.mg=8;PF.vaz=.1');t('com fone vale so a sensibilidade',G('In.corte(1)')==.01);
G('PF.fone=0;Mic.h=[[.9,.2],[.2,.9]]');t('sem fone, o jogo tocando sobe o corte',Math.abs(G('In.corte(1)')-.1*8*.2*1.35)<1e-9);t('som antigo do jogo nao conta',G('Mic.jogo(1)')==.2);
G('Mic.h=[]');t('jogo calado, corte normal',G('In.corte(1)')==.01);G('PF.acu=0;Mic.h=[[1,.5]]');t('com cabo nada muda',G('In.corte(1)')==.01);
t('nome antigo do guia sumiu',!/Osric|Breu(?! para)/.test(require('fs').readdirSync(__dirname+'/../js').filter(f=>f!='supabase.js').map(f=>require('fs').readFileSync(__dirname+'/../js/'+f,'utf8')).join('')));t('guia e Ulric Stein',G('NPCS.maestro.n')=='Ulric Stein');fim('microfone');
