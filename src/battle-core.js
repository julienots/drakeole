// Moteur de combat pur : aucune dépendance graphique, donne une liste d'évènements
import {S,SK,FX,stats,SKLV} from './data.js';import {mult} from './elements.js';import {rng,clamp} from './util.js';
export class Battle{
  constructor(A,waves,seed=1){this.r=rng(seed);this.waves=waves;this.w=0;this.uid=0;this.ev=[];this.turn=0;this.t0=0;this.A=A.map(u=>this.mk(u,0));this.B=waves[0].map(u=>this.mk(u,1));this.over=0}
  mk(u,side){const s=S[u.s],st=u.st||stats(u.s,u.l,u.rk||0,u.runes||[]);let m=1,ma=1;if(u.boss){m=2.5;ma=1.1}else if(u.mini){m=1.6;ma=1.04}
    return{id:this.uid++,side,s,l:u.l,boss:u.boss,mini:u.mini,ref:u.ref,max:Math.round(st.pv*m*(u.h||1)),pv:Math.round(st.pv*m*(u.h||1)),atq:st.atq*ma*(u.a||1),def:st.def,vit:st.vit,crit:st.crit,en:65,ult:0,g:this.r()*20,fx:[],cd:{},bou:0,sk:s.sk.filter((k,i)=>u.l>=SKLV[i]||(side&&i===4&&u.boss)),dealt:0}}
  all(){return[...this.A,...this.B]}
  live(side){return(side?this.B:this.A).filter(u=>u.pv>0)}
  has(u,k){return u.fx.find(f=>f.k===k)}
  spd(u){return u.vit*(this.has(u,'hate')?1.3:1)*(this.has(u,'lent')?.7:1)}
  order(n=7){const L=this.all().filter(u=>u.pv>0).map(u=>({u,g:u.g,v:this.spd(u)})),o=[];while(o.length<n&&L.length){const t=Math.min(...L.map(x=>Math.max(0,(100-x.g)/x.v)));L.forEach(x=>x.g+=x.v*t);const x=L.reduce((a,b)=>b.g>a.g+1e-9?b:a);o.push(x.u);x.g-=100}return o}
  emit(t,o){this.ev.push({t,...o})}
  drain(){const e=this.ev;this.ev=[];return e}
  // avance jusqu'au prochain acteur ; renvoie l'unité qui doit jouer, ou null
  next(){if(this.check())return null;const L=this.all().filter(u=>u.pv>0),t=Math.min(...L.map(u=>Math.max(0,(100-u.g)/this.spd(u))));L.forEach(u=>u.g+=this.spd(u)*t);const u=L.reduce((a,b)=>b.g>a.g+1e-9?b:a);u.g-=100;this.turn++;this.cur=u;u.en=Math.min(100,u.en+16);for(const k in u.cd)if(u.cd[k]>0)u.cd[k]--;
    let skip=null;for(const f of[...u.fx]){const big=u.boss?.35:u.mini?.6:1;if(f.k==='brule')this.hurt(u,u.max*.06*big,{dot:f.k});if(f.k==='poison'||f.k==='saigne')this.hurt(u,u.max*.05*big,{dot:f.k});if(f.k==='regen')this.heal(u,u.max*.08);if(u.pv<=0)break;if(f.k==='gel'||f.k==='etourdi')skip=f.k;if(f.k==='paralysie'&&this.r()<.5)skip=f.k}
    this.emit('turn',{u});for(const f of u.fx)f.b--;const out=u.fx.filter(f=>f.b<0||(f.b<=0&&(f.k==='gel'||f.k==='etourdi')));u.fx=u.fx.filter(f=>!out.includes(f));if(out.some(f=>f.k==='bouclier'))u.bou=0;
    if(u.pv<=0){this.check();return this.next2()}if(skip){this.emit('skip',{u,k:skip});return this.next2()}return u}
  next2(){return this.check()?null:'skip'}
  can(u,k){const s=SK[k];if(s.ult)return u.ult>=100&&!this.has(u,'silence');if(s.c&&this.has(u,'silence'))return false;return u.en>=s.c&&!(u.cd[k]>0)}
  targets(u,k){const s=SK[k],f=this.live(1-u.side),a=this.live(u.side);if(s.t==='e'){const p=f.filter(x=>this.has(x,'provoc'));return p.length?p:f}if(s.t==='E')return f;if(s.t==='s')return[u];return a}
  est(u,k,t){const s=SK[k];const A=u.atq*this.mod(u);return 1.55*s.p*A*A/(A+t.def*1.05*this.dm(t))*mult(s.el,t.s.els)*(1+Math.max(0,this.turn-this.t0-45)*.025)}
  mod(u){return(this.has(u,'rage')?1.35:1)*(this.has(u,'faible')?.75:1)}
  dm(u){return(this.has(u,'garde')?1.45:1)*(this.has(u,'fragile')?.65:1)}
  act(u,k,t){const s=SK[k];if(s.ult)u.ult=0;else{u.en-=s.c;u.cd[k]=s.cd?s.cd+1:0;u.ult=Math.min(100,u.ult+12)}
    const T=s.t==='E'||s.t==='A'?this.targets(u,k):s.t==='s'?[u]:[t&&t.pv>0?t:this.targets(u,k)[0]];this.emit('cast',{u,s,T});let sum=0;
    for(const x of T){if(!x)continue;let hit=true;if(s.p>0){if(this.has(u,'aveugle')&&this.r()<.4){this.emit('miss',{u:x});hit=false}else{const cr=this.r()*100<u.crit,m=mult(s.el,x.s.els);let d=this.est(u,k,x)*(cr?1.6:1)*this.r.r(.93,1.07);if(this.has(x,'gel'))d*=1.15;d=this.hurt(x,d,{cr,m,by:u});sum+=d;x.ult=Math.min(100,x.ult+clamp(d/x.max*75,3,30));u.ult=Math.min(100,u.ult+5)}}
      if(hit)for(const f of s.fx)this.apply(u,x,f,s)}
    const dr=s.fx.find(f=>f.k==='drain');if(dr&&sum)this.heal(u,sum*dr.a);if(this.has(u,'vol')&&sum)this.heal(u,sum*.3);u.dealt+=sum;this.emit('end',{u});this.check()}
  hurt(u,d,o={}){d=Math.max(1,Math.round(d));if(u.bou>0&&!o.dot){const a=Math.min(u.bou,d);u.bou-=a;d-=a;if(u.bou<=0){u.bou=0;u.fx=u.fx.filter(f=>f.k!=='bouclier')}if(!d){this.emit('dmg',{u,d:0,abs:a,pv:u.pv,bou:u.bou,...o});return a}}
    const ph=u.boss&&u.s.pow&&!u.ph&&u.pv-d<=u.max*.5;u.pv=Math.max(ph?Math.round(u.max*.4):0,u.pv-d);this.emit('dmg',{u,d,pv:u.pv,bou:u.bou,...o});if(u.pv<=0){u.fx=[];u.bou=0;this.emit('ko',{u})}
    // seconde phase : l'éclipse commence
    if(ph){u.ph=1;u.fx=[{k:'rage',b:4},{k:'hate',b:3}];u.ult=u.en=100;this.emit('phase',{u,list:u.fx.slice()})}return d}
  heal(u,d){if(u.pv<=0)return;if(this.has(u,'maudit')){this.emit('txt',{u,x:'Maudit'});return}d=Math.round(Math.min(d/(1+Math.max(0,this.turn-this.t0-45)*.04),u.max-u.pv));u.pv+=d;this.emit('heal',{u,d,pv:u.pv})}
  apply(u,x,f){if(x.pv<=0||f.k==='drain')return;const good=FX[f.k][2];if(f.k==='soin')return this.heal(x,x.max*f.a*(x.boss?.4:1));if(f.k==='purge'){if(x.fx.some(q=>!FX[q.k][2])){x.fx=x.fx.filter(q=>FX[q.k][2]);this.emit('fx',{u:x,k:'purge',list:x.fx.slice()})}return}if(f.k==='energie'){x.en=Math.min(100,x.en+f.a);return}if(f.k==='vide'){x.en=Math.max(0,x.en-f.a);this.emit('fx',{u:x,k:'vide',list:x.fx.slice()});return}
    let ch=f.k==='bouclier'?1:f.a;const cc=['gel','etourdi','paralysie','silence'].includes(f.k);if(!good&&x.boss&&cc)ch*=.35;if(cc&&(x.im||0)>this.turn)return this.emit('txt',{u:x,x:'Résiste'});if(this.r()>ch)return;if(f.k==='gel'||f.k==='etourdi')x.im=this.turn+9;
    if(f.k==='bouclier')x.bou=Math.max(x.bou,Math.round(x.max*f.a*(x.boss?.4:1)));const e=this.has(x,f.k);if(e)e.b=Math.max(e.b,f.b);else x.fx.push({k:f.k,b:f.b});this.emit('fx',{u:x,k:f.k,list:x.fx.slice(),bou:x.bou})}
  check(){if(this.over)return this.over;if(!this.live(0).length){this.over=-1;this.emit('over',{win:false});return-1}
    if(!this.live(1).length){if(this.w<this.waves.length-1){this.w++;this.B=this.waves[this.w].map(u=>this.mk(u,1));for(const a of this.A)if(a.pv>0){a.en=Math.min(100,a.en+25);this.heal(a,a.max*.22)}this.t0=this.turn;this.emit('wave',{n:this.w});return 0}this.over=1;this.emit('over',{win:true});return 1}return 0}
  ai(u,smart=1){const foes=this.live(1-u.side),al=this.live(u.side);let best=null,bs=-1e9;for(const k of u.sk){if(!this.can(u,k))continue;const s=SK[k];for(const t of(s.t==='e'||s.t==='a')?this.targets(u,k):[null]){let v=0;const T=t?[t]:s.t==='s'?[u]:s.t==='E'?foes:al;
        if(s.p>0)for(const x of T){const d=this.est(u,k,x);v+=Math.min(d,x.pv+x.bou)/x.max*100+(d>=x.pv+x.bou?38:0)}
        for(const f of s.fx)for(const x of T){if(FX[f.k][2]){if(f.k==='soin')v+=Math.min(f.a,1-x.pv/x.max)*165;else if(f.k==='purge')v+=x.fx.filter(q=>!FX[q.k][2]).length*9;else if(f.k==='drain')v+=(1-u.pv/u.max)*18;else if(f.k==='energie')v+=3;else if(f.k==='regen')v+=this.has(x,'regen')?0:(1-x.pv/x.max)*28+2;else v+=this.has(x,f.k)?0:9}else if(f.k==='vide')v+=x.en>40?6:1;else v+=this.has(x,f.k)?0:f.a*(f.k==='gel'||f.k==='etourdi'?20:11)}
        v-=s.c*.12;if(!smart)v*=this.r.r(.5,1.4);else v*=this.r.r(.95,1.05);if(v>bs){bs=v;best={k,t:t||T[0]}}}}return best||{k:u.sk[0],t:foes[0]}}
  auto(max=600){let n=0;while(!this.over&&n++<max){const u=this.next();if(!u)break;if(u==='skip')continue;const a=this.ai(u,u.side?0:1);this.act(u,a.k,a.t)}return{win:this.over===1,turns:this.turn,left:this.live(0).length}}
}
