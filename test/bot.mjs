// Joue une partie entière en accéléré pour vérifier l'économie et l'absence de blocage
globalThis.__skip=0;import*as G from'../src/state.js';import{S,B,ISL,CROPS,stageInfo,towerInfo,capOf,rankCost,foodCost,SKLV,stageOf}from'../src/data.js';import{Battle}from'../src/battle-core.js';
const T0=Date.now();G.setState(G.fresh());let st=G.st,act=0,fights=0,fail=0;const log=[],mile={};const t=()=>globalThis.__skip;
const put=(ty)=>{for(const i of st.isl){const p=G.spot(ty,i);if(p){const b=G.build(ty,i,...p);if(b)return b}}return null};
const need=()=>{for(const e of st.eggs)if(e.e<=G.now()&&!G.habFor(e.s).length)return S[e.s].els[0];return null};
put('h_br');G.addEgg('braisillon');
const fight=(mode,info,w)=>{const b=new Battle(G.fighters(),w,Math.floor(Math.random()*1e9));const r=b.auto();fights++;globalThis.__skip+=r.turns*1.6+8;return G.reward(mode,info,r.win,r.left)};
let cool=0;
for(let step=0;step<60000&&t()<3600*60;step++){globalThis.__skip+=3;G.tick();G.settle();
 for(const b of st.b){if(b.g>=Math.min(60,G.habSt?G.habSt(b)*.2||1:1)&&b.t!=='puits')G.collect(b);if(b.t==='puits'&&b.g>=3)G.collect(b);if(b.t==='ferme'){G.harvest(b);if(!b.cp&&G.ready(b)){let k=0;CROPS.forEach((c,i)=>{if(c.l<=b.l&&c.or<=st.or*.4)k=i});G.plant(b,k)}}}
 while(G.questDone())G.claimQuest();if(G.giftReady())G.takeGift();for(const q of G.daily().l)G.claimDaily(q);for(const a of G.ACH)G.claimAch(a[0]);
 const n=need();if(n&&!G.canBuild('h_'+n))put('h_'+n);
 for(const e of[...st.eggs])if(e.e<=G.now()){const h=G.habFor(e.s)[0];if(h)G.hatch(e,h);else if(S[e.s].rar<=Math.min(1,Math.floor(st.nv/8))&&st.eggs.length>=G.eggCap())G.sellEgg(e);else{const w=[...st.cr].sort((a,b)=>S[a.s].rar*50+a.l-S[b.s].rar*50-b.l)[0];if(w&&st.cr.length>5&&!st.team.includes(w.id)&&S[w.s].rar<S[e.s].rar)G.sellCr(w)}}
 for(const q of[...st.breed])G.takeEgg(q);
 for(const ty of['ferme','temple','forge','puits','arbre','lanternes','fontaine','moulin','statue'])if(!G.canBuild(ty)&&G.buildCost(ty)<st.or*.5)put(ty);
 for(const e of['ma','se','ro','or','ve','gi','nu','au','ar'])if(!G.count('h_'+e)&&!G.canBuild('h_'+e)&&G.buildCost('h_'+e)<st.or*.7)put('h_'+e);
 for(const b of st.b){const c=G.upCost(b);if(c!=null&&G.ready(b)&&st.nv>=G.minUp(b)&&c<st.or*.45)G.upgrade(b)}
 for(let i=1;i<9;i++)if(!st.isl.includes(i)&&ISL[i].or<st.or*.7){G.openIsle(i)}
 if(st.eggs.length<G.eggCap()&&st.cr.length<30)for(const s of G.shopEggs()){if(S[s].rar===0&&!st.seen.includes(s)&&G.count('h_'+S[s].els[0])&&G.habFor(s).length&&st.nv>=G.eggNv(S[s])&&st.or>(G.eggPrice(S[s]).or||1e9)*1.5){G.buyEgg(s);break}}
 const rk=[...st.cr].sort((a,b)=>(S[b.s].rar*12+b.l+b.r*4)-(S[a.s].rar*12+a.l+a.r*4));st.team=rk.slice(0,3).map(c=>c.id);
 for(const c of rk.slice(0,3)){if(c.l<capOf(c.r)&&c.l<=Math.min(...rk.slice(0,3).map(x=>x.l))+1)G.feed(c,1);if(G.count('temple')&&c.l>=capOf(c.r))G.rankUp(c);c.ru.forEach((x,i)=>{if(!x){const q=st.runes.find(q=>!q.on);if(q)G.equip(c,i,q)}})}for(const c of rk.slice(3))if(c.l<4)G.feed(c,1);
 for(const q of st.runes.filter(q=>q.on))if(st.pou>G.runeCost(q).pou*2&&st.or>G.runeCost(q).or*4)G.upRune(q);
 if(st.eggs.length<G.eggCap()&&!st.breed.length){const p=rk.filter(c=>c.l>=4);if(p.length>1){const a=p[Math.floor(Math.random()*p.length)],b=p[Math.floor(Math.random()*p.length)];if(a!==b&&(a.s!==b.s||Math.random()<.1))G.breed(a,b)}}
 if(st.team.length&&cool--<=0){if(st.adv<90){const I=stageInfo(st.adv),r=fight('adv',I,I.waves);if(!r.win){fail++;cool=25;if(st.adv>2){const J=stageInfo(st.adv-1-(st.adv-1)%10===st.adv-1?st.adv-1:Math.max(0,st.adv-2));fight('adv',J,J.waves)}}else cool=2}else break;const f=towerInfo(st.tower+1);if(f.lv<Math.min(...G.fighters().map(x=>x.l))-1)fight('tour',f,f.waves);if(st.adv>8&&Math.random()<.2){const r=G.rivals()[1];fight('arena',r,r.waves)}}
 for(const k of[1,5,10,20,30,40,50,60,70,80,90])if(st.adv>=k&&!mile['a'+k]){mile['a'+k]=1;console.log('étape',k,'à',(t()/3600).toFixed(2),'h | niv',st.nv,'or',st.or,'fr',st.fr,'gem',st.gem,'ess',st.ess,'| équipe',st.team.map(i=>{const c=G.cre(i);return S[c.s].name+' '+c.l+'r'+c.r}).join(', '),'| esp',st.seen.length,'îles',st.isl.length,'q',st.q,'échecs',fail)}
}
const d=JSON.stringify(st);console.log('fin',(t()/3600).toFixed(1),'h adv',st.adv,'niv',st.nv,'créatures',st.cr.length,'bât.',st.b.length,'esp.',st.seen.length,'quête',st.q,G.quest()?.n,'tour',st.tower,'combats',fights,'échecs',fail,'sauvegarde',d.length,'o');
for(const k of['or','fr','gem','ess','pou'])if(!(st[k]>=0))console.log('NÉGATIF',k,st[k]);if(/null,null,null,null|NaN/.test(d))console.log('NaN ?');
