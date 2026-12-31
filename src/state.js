// État de partie, économie, élevage, sauvegarde. Sans dépendance graphique.
import {S,SP,B,HAB,CROPS,ISL,RUNES,RM,BT,goldRate,foodCost,rankCost,capOf,stats,power,stageOf,xpFor,QUESTS,DAILY,GIFT,MAXB,eggSell,LEAGUES,stageInfo,towerInfo,team} from './data.js';
import {rng,hash,clamp} from './util.js';import {UNIQUES} from './species.js';
export const now=()=>Date.now()/1000+(globalThis.__skip||0);
export let st=null;const L={};
export const on=(e,f)=>(L[e]=L[e]||[]).push(f);export const emit=(e,...a)=>(L[e]||[]).forEach(f=>f(...a));
export function fresh(){const t=now();return{v:1,or:900,fr:150,gem:25,ess:0,pou:0,nv:1,xp:0,uid:10,isl:[0],
  b:[{id:1,t:'nid',i:0,x:-15,z:-9,l:1,e:0},{id:2,t:'couveuse',i:0,x:0,z:-16,l:1,e:0}],cr:[],eggs:[],breed:[],runes:[],seen:[],met:[],team:[],shard:{},adv:0,stars:{},tower:0,arena:{pt:0,best:0},q:0,qd:{day:'',l:[]},ach:{},gift:{day:'',n:0},c:{},tuto:0,opt:{son:.8,mus:.6,q:'auto',vib:1,spd:1,auto:0},last:t,born:t,time:.32}}
export const setState=s=>{st=s;return s};
export const id=()=>st.uid++;
export const inc=(k,n=1)=>{st.c[k]=(st.c[k]||0)+n;const d=st.qd.l.find(q=>q.id===k);if(d&&!d.ok)d.p=Math.min(d.g,d.p+n);emit('prog',k)};
export const can=c=>Object.entries(c).every(([k,v])=>(st[k]||0)>=v);
export function pay(c){if(!can(c))return false;for(const k in c)st[k]-=c[k];emit('res');return true}
export function gain(r,src){for(const k in r)if(k==='xp')addXp(r[k]);else st[k]=(st[k]||0)+Math.round(r[k]);emit('res',r,src)}
export function addXp(n){st.xp+=n;while(st.nv<60&&st.xp>=xpFor(st.nv)){st.xp-=xpFor(st.nv);st.nv++;const g={gem:3+Math.floor(st.nv/5),or:100*st.nv};gain(g);emit('level',st.nv,g)}emit('res')}
// ---- bâtiments ----
export const bld=i=>st.b.find(b=>b.id===i);
export const count=t=>st.b.filter(b=>b.t===t).length;
export const ready=b=>!b.e||b.e<=now();
export const buildCost=t=>{const d=B[t],n=count(t);if(d.cat==='hab'||t==='ferme')return Math.round(d.or*Math.pow(1.7,n)/10)*10;if(n&&d.or2)return d.or2;return Math.round(d.or*(1+n*.6)/10)*10};
export const upCost=b=>{const d=B[b.t];if(b.l>=d.max)return null;return d.cat==='hab'?Math.round(HAB[b.l].or*(d.el==='*'?4:1+d.nv*.05)):d.up[b.l]};
export const upTime=b=>[0,20,120,480,900][b.l];
export function canBuild(t){const d=B[t];if(st.nv<d.nv)return'Niveau '+d.nv;if(count(t)>=d.maxN)return'Maximum atteint';if(t==='nid'&&count('nid')&&st.nv<d.nv2)return'Niveau '+d.nv2;if(d.cat==='deco'?false:st.b.filter(b=>B[b.t].cat!=='deco').length>=MAXB(st.nv))return'Limite de bâtiments';return''}
export function fits(t,i,x,z,skip){const r=B[t].r,I=ISL[i];if(Math.hypot(x,z)+r>I.r*.86)return false;if(i===0){for(const[a,b,c]of LAND)if(Math.hypot(x-a,z-b)<c+r)return false}else if(Math.hypot(x,z)<0)return false;for(const p of pond(i))if(Math.hypot(x-p[0],z-p[1])<p[2]*1.05+r+.3)return false;return!st.b.some(o=>o.id!==skip&&o.i===i&&Math.hypot(o.x-x,o.z-z)<B[o.t].r+r-.4)}
// lieux fixes de l'île mère : portail d'aventure, arène, tour
export const LAND=[[0,-33,5.5],[-28,-20,5.5],[28,-20,5]];
export const pond=i=>[[[16,22,5]],[[-14,14,5]],[[0,6,11]],[[4,-4,7.5]],[[-10,-8,8]],[[14,-10,4]],[[8,10,6.5]],[[0,0,5]],[]][i]||[];
export function spot(t,i,ox=0,oz=0){for(let r=0;r<46;r+=1.5)for(let a=0;a<14;a++){const q=a/14*6.283+r,x=ox+Math.cos(q)*r,z=oz+Math.sin(q)*r;if(fits(t,i,x,z))return[x,z]}return null}
export function build(t,i,x,z){if(canBuild(t)||!fits(t,i,x,z)||!pay({or:buildCost(t)}))return null;const b={id:id(),t,i,x,z,l:1,e:now()+B[t].t*(st.tuto<99&&B[t].t<15?.4:1),nw:1};if(B[t].cat==='hab'){b.g=0}if(t==='ferme')b.cp=null;if(t==='puits'){b.g=0}st.b.push(b);inc('build');inc(t.startsWith('h_')?'build_hab':'build_'+t);emit('build',b);return b}
export function upgrade(b){const c=upCost(b);if(c==null||!ready(b)||st.nv<minUp(b)||!pay({or:c}))return false;settle();b.up=1;b.e=now()+upTime(b);inc('upgrade');emit('bchg',b);return true}
export const minUp=b=>B[b.t].nv+[0,2,6,11][b.l];
export const refund=b=>Math.round((B[b.t].or||0)*.4);
export function demolish(b){if(['nid','couveuse'].includes(b.t)&&count(b.t)<2)return'Bâtiment indispensable';if(B[b.t].cat==='hab'&&st.cr.some(c=>c.h===b.id))return'Déplace d\'abord ses créatures';if(b.t==='nid'&&st.breed.some(q=>q.n===b.id))return'Un croisement est en cours';if(b.cp)return'Une récolte est en cours';st.b=st.b.filter(o=>o!==b);gain({or:refund(b)});emit('bdel',b);return''}
export const speedGem=s=>s<=0?0:Math.max(1,Math.ceil(s/45));
export function tick(){const t=now();let ch=0;for(const b of st.b)if(b.e&&b.e<=t){b.e=0;if(b.up){b.up=0;b.l++}if(b.nw){b.nw=0}const d=B[b.t];addXp(Math.round(d.xp*(b.l>1?b.l:1)));emit('bdone',b);emit('bchg',b);ch=1}settle();return ch}
export const bonus=k=>1+st.b.reduce((a,b)=>a+(ready(b)&&B[b.t][k]||0),0);
export const habCap=b=>HAB[b.l-1].cap+(B[b.t].el==='*'?1:0),habSt=b=>HAB[b.l-1].st*(B[b.t].el==='*'?6:1);
export const habRate=b=>b.nw&&b.e?0:st.cr.reduce((a,c)=>a+(c.h===b.id?goldRate(S[c.s],c.l,c.r):0),0)*bonus('bonus');
export function settle(){const t=now(),dt=clamp(t-st.last,0,86400*3);st.last=t;if(dt<=0)return;for(const b of st.b){if(B[b.t].cat==='hab'){b.g=Math.min(habSt(b),(b.g||0)+habRate(b)*dt/60)}if(b.t==='puits'&&!b.nw)b.g=Math.min(4+b.l*4,(b.g||0)+dt/3600*(3+b.l*2))}}
export function collect(b){const g=Math.floor(b.g||0);if(g<1)return 0;b.g-=g;if(b.t==='puits')gain({gem:g});else{gain({or:g});inc('gold');st.c.goldsum=(st.c.goldsum||0)+g}addXp(1);return g}
export function plant(b,i){const c=CROPS[i];if(b.cp||!ready(b)||b.l<c.l||!pay({or:c.or}))return false;b.cp={i,s:now(),e:now()+c.t};emit('bchg',b);return true}
export const cropFood=i=>Math.round(CROPS[i].f*bonus('food'));
export function harvest(b){if(!b.cp||b.cp.e>now())return 0;const f=cropFood(b.cp.i);gain({fr:f,xp:3+b.cp.i*8});b.cp=null;inc('crop');emit('bchg',b);return f}
// ---- îles ----
export function openIsle(i){if(st.isl.includes(i)||st.nv<ISL[i].nv||(i>1&&!st.isl.includes(i-1))||!pay({or:ISL[i].or}))return false;st.isl.push(i);addXp(80*i);gain({gem:5+i*2});emit('isle',i);return true}
// ---- créatures ----
export const cre=i=>st.cr.find(c=>c.id===i);
export const free=b=>habCap(b)-st.cr.filter(c=>c.h===b.id).length;
export const habFor=sid=>st.b.filter(b=>B[b.t].cat==='hab'&&!b.nw&&(B[b.t].el==='*'||S[sid].els.includes(B[b.t].el))&&free(b)>0);
export function see(sid){if(!st.seen.includes(sid)){st.seen.push(sid);gain({gem:1+S[sid].rar*3,xp:15+S[sid].rar*40});emit('discover',sid);return true}return false}
export function addCr(sid,h,l=1){const c={id:id(),s:sid,l,r:0,h,nm:'',ru:[null,null,null],fav:0,t:now()};st.cr.push(c);if(st.team.length<3)st.team.push(c.id);see(sid);emit('cr',c);return c}
export const cstats=c=>stats(c.s,c.l,c.r,c.ru.map(i=>st.runes.find(q=>q.id===i)));
export const cpow=c=>power(cstats(c));
export const cname=c=>c.nm||S[c.s].name.split(',')[0];
export function feed(c,n=1){let k=0;while(k<n&&c.l<capOf(c.r)){if(!pay({fr:foodCost(c.l,S[c.s].rar)}))break;const a=stageOf(c.l);c.l++;k++;inc('feed');addXp(2+Math.floor(c.l/3));const b=stageOf(c.l);emit('lvl',c,a!==b?b:0)}return k}
export function rankUp(c){if(c.r>=5||c.l<capOf(c.r))return false;const k=rankCost(c.r);if(!pay({or:k.or,ess:k.ess}))return false;c.r++;inc('rank');addXp(40*c.r);emit('rank',c);return true}
export function moveCr(c,b){if(free(b)<=0||!(B[b.t].el==='*'||S[c.s].els.includes(B[b.t].el)))return false;c.h=b.id;emit('cr',c);return true}
export function sellCr(c){if(st.cr.length<=1)return false;st.cr=st.cr.filter(x=>x!==c);st.team=st.team.filter(i=>i!==c.id);for(const r of c.ru){const q=st.runes.find(x=>x.id===r);if(q)q.on=0}gain({or:Math.round(eggSell(S[c.s])*(1+c.l*.2)),ess:1+S[c.s].rar*2});emit('crdel',c);return true}
// ---- élevage ----
export function odds(a,b){const A=S[a.s||a],Bq=S[b.s||b],u=new Set([...A.els,...Bq.els]),lv=((a.l||1)+(b.l||1))/2,pr=Math.max(A.rar,Bq.rar),sm=Math.min(A.rar,Bq.rar),W=[100,46+lv*.6,(8+lv*.35)*(sm>=1?1.6:.5),(1.6+lv*.13)*(sm>=2?2.6:sm>=1?1:.0),(.35+lv*.03)*(sm>=3?3:sm>=2&&pr>=3?1:0)],o=[];
  for(const s of SP){if(UNIQUES.includes(s.id))continue;if(!s.els.every(e=>u.has(e)))continue;let w=W[s.rar];if(!w)continue;if(s.els.length===1&&u.size>1)w*=.55;if(s.id===A.id||s.id===Bq.id)w*=1.1;const cross=s.els.length>1&&s.els.some(e=>A.els.includes(e))&&s.els.some(e=>Bq.els.includes(e));if(cross)w*=1.5;o.push([s.id,w])}
  const t=o.reduce((q,x)=>q+x[1],0);return o.map(([i,w])=>[i,w/t]).sort((x,y)=>y[1]-x[1])}
export function roll(o,r=Math.random()){for(const[i,p]of o){r-=p;if(r<=0)return i}return o[o.length-1][0]}
export const nestFree=()=>st.b.filter(b=>b.t==='nid'&&!b.nw&&!st.breed.some(q=>q.n===b.id));
export function breed(a,b){if(a===b||a.l<4||b.l<4)return null;const n=nestFree()[0];if(!n||st.breed.some(q=>[q.a,q.b].some(x=>x===a.id||x===b.id)))return null;let sid=roll(odds(a,b));if(!st.c.breed&&st.tuto<99){const h=odds(a,b).filter(([i])=>S[i].els.length>1);if(h.length)sid=h[0][0]}const t=BT[S[sid].rar]*(1-.15*(n.l-1))*(st.c.breed?1:.4);const q={n:n.id,a:a.id,b:b.id,s:sid,st:now(),e:now()+t};st.breed.push(q);inc('breed');addXp(12+S[sid].rar*12);emit('breed',q);return q}
export const eggCap=()=>{const b=st.b.find(b=>b.t==='couveuse');return 2+b.l};
export function takeEgg(q){if(q.e>now()||st.eggs.length>=eggCap())return null;st.breed=st.breed.filter(x=>x!==q);return addEgg(q.s)}
export function addEgg(sid){if(st.eggs.length>=eggCap())return null;const e={id:id(),s:sid,st:now(),e:now()+BT[S[sid].rar]*.7*(st.c.hatch>1?1:.4)};st.eggs.push(e);emit('egg',e);return e}
export function hatch(e,h){if(e.e>now()||free(h)<=0)return null;st.eggs=st.eggs.filter(x=>x!==e);inc('hatch');addXp(15+S[e.s].rar*25);const c=addCr(e.s,h.id);emit('hatch',c);return c}
export function sellEgg(e){st.eggs=st.eggs.filter(x=>x!==e);gain({or:eggSell(S[e.s]),ess:S[e.s].rar});emit('egg')}
export function skipTimer(o){const g=speedGem(o.e-now());if(!pay({gem:g}))return false;o.e=now()-.01;tick();emit('skip',o);return true}
export const SHARD=40;
export function shardEgg(sid){if((st.shard[sid]||0)<SHARD||st.eggs.length>=eggCap())return null;st.shard[sid]-=SHARD;return addEgg(sid)}
// ---- bazar ----
export const eggPrice=s=>s.rar===0?{or:[100,120,110,500,900,350,2200,3000,5000,1500][['br','ma','se','or','gi','ro','nu','au','ar','ve'].indexOf(s.els[0])]*(s.kind==='M'?1.6:1)}:{gem:[0,45,160,520,1600][s.rar]};
export const eggNv=s=>s.rar===0?Math.max(1,B['h_'+s.els[0]].nv):[0,6,12,20,99][s.rar];
export function shopEggs(){const d=Math.floor(now()/21600),r=rng('sh'+d),o=SP.filter(s=>s.rar===0).map(s=>s.id);const p=(k,n)=>{const l=SP.filter(s=>s.rar===k);for(let i=0;i<n;i++)o.push(l.splice(Math.floor(r()*l.length),1)[0].id)};p(1,4);p(2,2);p(3,1);return o}
export function buyEgg(sid){const s=S[sid];if(st.nv<eggNv(s)||st.eggs.length>=eggCap()||!pay(eggPrice(s)))return null;return addEgg(sid)}
export const xchg=()=>[{n:'Bourse d\'or',c:{gem:10},g:{or:600+st.nv*260}},{n:'Panier de fruits',c:{gem:10},g:{fr:350+st.nv*150}},{n:'Essence de souffle',c:{gem:25},g:{ess:10+Math.floor(st.nv/2)}},{n:'Poudre runique',c:{gem:15},g:{pou:120+st.nv*6}},{n:'Poignée de gemmes',c:{or:4000+st.nv*1500},g:{gem:10}}];
// ---- runes ----
export const rune=(lv=1,t)=>{const q={id:id(),t:t||['pv','atq','def','vit','crit'][Math.floor(Math.random()*5)],l:lv,on:0};st.runes.push(q);emit('rune',q);return q};
export const runeCost=q=>({pou:Math.round(25*Math.pow(q.l,1.6)),or:Math.round(300*Math.pow(q.l,2.1))});
export function upRune(q){if(q.l>=10||!pay(runeCost(q)))return false;q.l++;inc('runeup');emit('rune',q);return true}
export function equip(c,i,q){const old=st.runes.find(x=>x.id===c.ru[i]);if(old)old.on=0;c.ru[i]=null;if(q){if(q.on){const o=cre(q.on);if(o)o.ru=o.ru.map(x=>x===q.id?null:x)}c.ru[i]=q.id;q.on=c.id;inc('equip')}emit('cr',c)}
export function melt(q){if(q.on)return;st.runes=st.runes.filter(x=>x!==q);gain({pou:Math.round(18*Math.pow(q.l,1.5))})}
export function craft(){if(!pay({pou:60,or:500}))return null;inc('craft');return rune(1+Math.floor(Math.random()*Math.min(4,1+st.nv/8)))}
// ---- combats ----
export const fighters=()=>st.team.map(cre).filter(Boolean).map(c=>({s:c.s,l:c.l,rk:c.r,ref:c.id,st:cstats(c)}));
export function reward(mode,info,win,alive){const out={win,items:[],stars:0};if(!win){if(mode==='arena')st.arena.pt=Math.max(0,st.arena.pt-8);const g={or:Math.round((info.or||60)*.12),xp:3};gain(g);out.g=g;return out}
  inc('win');const n=st.team.length;let g;
  if(mode==='adv'){const first=info.i>=st.adv;out.first=first;out.stars=alive>=n?3:alive>=n-1&&n>1?2:1;st.stars[info.i]=Math.max(st.stars[info.i]||0,out.stars);g={or:Math.round(info.or*(first?1:.45)),fr:Math.round(info.fr*(first?1:.6)),xp:Math.round(info.xp*(first?1:.35))};if(info.ess)g.ess=first?info.ess:Math.max(1,Math.round(info.ess*.35));if(first)g.gem=info.gem;if(info.rune&&(first||Math.random()<.35))out.items.push({rune:rune(1+Math.floor(info.i/16))});g.pou=Math.round((6+info.i*1.2)*(first?1:.6));
    if(info.boss&&info.R.boss){const k=info.i===79?'vhorn':info.R.boss,q=first?(info.R.boss==='azkharon'?SHARD:15):4+Math.floor(Math.random()*4);st.shard[k]=(st.shard[k]||0)+q;out.items.push({shard:k,n:q});if(first&&info.i===79){st.shard.primaeon=(st.shard.primaeon||0)+SHARD;out.items.push({shard:'primaeon',n:SHARD})}}
    if(first)st.adv=info.i+1}
  if(mode==='tour'){g={or:info.or,ess:info.ess,gem:info.gem,xp:20+st.tower*4,pou:20+st.tower*2};if(info.rune)out.items.push({rune:rune(1+Math.floor(st.tower/12))});st.tower++}
  if(mode==='arena'){const a=st.arena;a.pt+=info.pt;a.best=Math.max(a.best,a.pt);inc('arena');g={or:150+a.pt*7,gem:2+Math.floor(a.pt/300),xp:18+Math.floor(a.pt/20),pou:10+Math.floor(a.pt/15)}}
  gain(g);out.g=g;return out}
export const league=(p=st.arena.pt)=>Math.min(5,Math.floor(p/200));
const N1=['Aelis','Brann','Corvane','Dorian','Elwe','Fenouil','Garance','Isilde','Joras','Kael','Lunaire','Maëlo','Nérine','Orso','Pervenche','Quill','Rosalba','Silas','Tamsin','Ulric','Vesper','Wanda','Ysée','Zoltan'];
export function rivals(){const p=st.arena.pt,sd=(st.c.arena||0)+(st.c.arenal||0),top=[...st.cr].sort((a,b)=>b.l-a.l).slice(0,3),ml=top.length?top.reduce((a,c)=>a+c.l,0)/top.length:1;return[-1,0,1].map((d,i)=>{const r=rng('ar'+sd+'_'+i),lv=Math.max(1,Math.round(ml*(.86+.1*(d+1))+d*.6)),rr=clamp(Math.floor(p/220),0,3);const w=team('at'+sd+i,lv,Math.max(0,rr-1),Math.min(4,rr+(d>0?1:0)),Math.min(3,Math.max(1,st.team.length)));const q=[.68,.8,.92][i];w.forEach(u=>{u.h=q;u.a=q+.03});return{n:r.pick(N1),lv,pt:[12,20,32][i],waves:[w],d,or:100}})}
// ---- quêtes ----
export const quest=()=>QUESTS[st.q]||null;
export const questDone=()=>{const q=quest();return q&&q.f(st)>=q.g};
export function claimQuest(){const q=quest();if(!q||!questDone())return null;st.q++;gain({...q.rw,xp:20+st.q*14},'quest');emit('quest');return q}
const day=()=>new Date(now()*1000).toLocaleDateString('fr-CA');
export function daily(){const d=day();if(st.qd.day!==d){const r=rng('d'+d),l=[...DAILY];st.qd={day:d,l:[0,1,2].map(()=>{const q=l.splice(Math.floor(r()*l.length),1)[0];return{id:q.id,n:q.n,g:q.g,p:0,ok:0}}),all:0}}return st.qd}
export function claimDaily(q){if(q.ok||q.p<q.g)return null;q.ok=1;const g={gem:6,or:200+st.nv*120,xp:20+st.nv*4};gain(g,'quest');if(st.qd.l.every(x=>x.ok)&&!st.qd.all){st.qd.all=1;gain({gem:10,ess:3+Math.floor(st.nv/4)});}return g}
export const giftReady=()=>st.gift.day!==day();
export function takeGift(){if(!giftReady())return null;const g={...GIFT[st.gift.n%7]},k=1+st.nv*.12;for(const q in g)if(q!=='gem')g[q]=Math.round(g[q]*k);st.gift.day=day();st.gift.n++;gain(g,'quest');return g}
export const ACH=[['hatch','Éclosions',[5,25,75,200]],['breed','Croisements',[5,25,80,200]],['win','Victoires',[10,50,150,400]],['feed','Repas servis',[25,150,600,2000]],['goldsum','Or récolté',[5e3,1e5,1e6,1e7]],['seen','Espèces découvertes',[10,35,70,130]],['stars','Étoiles d\'aventure',[20,80,160,260]],['tower','Étages gravis',[5,20,40,80]],['arena','Duels gagnés',[5,25,75,200]],['rank','Rangs gagnés',[3,12,40,100]]];
export const achVal=k=>k==='seen'?st.seen.length:k==='stars'?Object.values(st.stars).reduce((a,b)=>a+b,0):k==='tower'?st.tower:st.c[k]||0;
export function claimAch(k){const a=ACH.find(x=>x[0]===k),t=st.ach[k]||0;if(t>=4||achVal(k)<a[2][t])return null;st.ach[k]=t+1;const g={gem:[10,20,40,80][t],xp:[40,150,400,1000][t]};gain(g,'quest');return g}
export const pending=()=>({q:(questDone()?1:0)+daily().l.filter(q=>!q.ok&&q.p>=q.g).length+ACH.filter(a=>(st.ach[a[0]]||0)<4&&achVal(a[0])>=a[2][st.ach[a[0]]||0]).length+(giftReady()?1:0)});
// ---- sauvegarde ----
const KEY='drakeole.s1';const A=()=>globalThis.Android;
export function save(){if(!st)return;try{const d=JSON.stringify(st);if(A()&&A().save)A().save(d);else globalThis.localStorage&&localStorage.setItem(KEY,d)}catch(e){}}
export function load(){const T=[];try{if(A()&&A().load){T.push(A().load(),A().backup())}else if(globalThis.localStorage)T.push(localStorage.getItem(KEY))}catch(e){}for(const d of T)if(d)try{const s=JSON.parse(d);if(s&&s.v===1&&Array.isArray(s.cr)){const f=fresh();for(const k in f)if(s[k]===undefined)s[k]=f[k];s.opt={...f.opt,...s.opt};s.cr=s.cr.filter(c=>S[c.s]);s.eggs=s.eggs.filter(c=>S[c.s]);if(s.last>now())s.last=now();return s}}catch(e){}return null}
export const wipe=()=>{st=fresh();save()};
