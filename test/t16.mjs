// les nouvelles créatures se promènent sur les îles
import {start} from './play.mjs';import {rich} from './save.mjs';const p=await start({save:rich(),w:915,h:412});
await p.evaluate(()=>{const s=X.G.st,H=s.b.filter(b=>b.t.startsWith('h_')&&b.i===0);['hippalune','scorbrasier','centaurok','mantastre','tissebrume','azkharon','tricendre','lunapille'].forEach((id,i)=>X.G.addCr(id,H[i%H.length].id,45));const b=H[0];X.setCam(b.x,b.z,26,.5)});
await p.waitForTimeout(6000);await p.shot('w-0',3);const pos=await p.evaluate(()=>[...X.cobj.values()].filter(o=>['azkharon','scorbrasier','centaurok'].includes(X.G.cre(o.id??o.c?.id)?.s||o.s)).map(o=>{const q=(o.c.group||o.g).position;return[q.x,q.z]}));console.log(JSON.stringify(pos));let k=1;for(const[x,z]of pos){await p.evaluate(([x,z])=>X.setCam(x,z,15,.4),[x,z]);await p.shot('w-'+k++,1)}
console.log('T16 erreurs',p.errs.length,await p.evaluate(()=>JSON.stringify(X.info())));await p.done();
