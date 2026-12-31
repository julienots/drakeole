// Azkharon : entrée, seconde phase, ultime, puis ultime lancé par le joueur dans une autre arène
import {start} from './play.mjs';import {rich} from './save.mjs';const p=await start({save:rich(),w:915,h:412});const m=process.argv[2]||'boss';
const go=(b,i,A)=>p.evaluate(([b,i,A])=>{const G=X.G,D=X.D,I=D.stageInfo(i);X.battleStart({A:A||[['azkharon',60,5],['hexalia',60,5],['arcantaure',60,5]].map(([s,l,rk])=>({s,l,rk})),waves:JSON.parse(JSON.stringify(I.waves)),biome:b,boss:I.boss,title:I.R.n,toast(){},onQuit(){},onEnd(w){X.fini=w?1:-1}});},[b,i,A]);
if(m==='boss'){await go('eclipse',89,[['quintessaure',60,5],['nebulong',60,5],['gardeseuil',60,5]].map(([s,l,rk])=>({s,l,rk})));await p.waitForTimeout(400);await p.shot('az-0',1.5);await p.shot('az-1',2.4);
 await p.evaluate(()=>{const B=X.battle,b=B.b,u=b.B.find(u=>u.boss);b.hurt(u,u.max*.7,{cr:1,m:1,by:b.A[0]});const L=b.drain();X.pv=[u.pv/u.max,L.map(e=>e.t).join()];const a=B.play(L)});console.log(JSON.stringify(await p.evaluate(()=>X.pv)));await p.shot('az-2',2.1);await p.shot('az-3',2.2)}
const ult=async(id,side,n)=>{await p.evaluate(([id,side])=>{const B=X.battle,b=B.b,u=b.all().find(u=>u.s.id===id&&u.side===side);b.live(1-side).forEach(x=>{x.max*=20;x.pv=x.max});u.ult=100;u.fx=[];b.act(u,'u_'+id,b.live(1-side)[0]);B.play(b.drain())},[id,side]);for(let k=0;k<4;k++)await p.shot(n+k,[2.0,.55,.35,.5][k])};
if(m==='boss')await ult('azkharon',1,'az-u');
else{await go(process.argv[3]||'foret',45);await p.waitForTimeout(400);await p.evaluate(()=>X.step(4));await ult('azkharon',0,'aj-u')}
console.log('T12',m,'erreurs',p.errs.length);await p.done();
