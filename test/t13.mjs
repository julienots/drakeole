// Une partie de la version 1.0 (terminée, 80 étapes) ouverte dans la version actuelle ; fiches des nouvelles créatures
import fs from 'fs';import {start} from './play.mjs';const p=await start({save:fs.readFileSync(process.argv[2],'utf8'),w:915,h:412});const E=(f,a)=>p.evaluate(f,a);
console.log('relue',JSON.stringify(await E(()=>({nv:X.G.st.nv,adv:X.G.st.adv,cr:X.G.st.cr.length,seen:X.G.st.seen.length,or:X.G.st.or>=0,q:X.G.quest()?.n}))));
await p.click('[data-h=aventure]');await p.waitForTimeout(400);await p.shot('x-carte',0);
console.log('étape 81 ouverte',await p.evaluate(()=>!!document.querySelector('[data-do="n:80"]')));
console.log('T13 erreurs',p.errs.length);await p.done();
