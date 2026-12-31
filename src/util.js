// Outils communs : hasard déterministe, bruit, maths
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const TAU=Math.PI*2;
export const hash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
export function rng(seed){let a=(typeof seed==='number'?seed:hash(seed))>>>0;
  const f=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  f.r=(a,b)=>a+(b-a)*f();f.i=(a,b)=>Math.floor(f.r(a,b+1));f.pick=l=>l[Math.floor(f()*l.length)];return f}
const P=new Uint8Array(512);{const r=rng(777),t=[...Array(256).keys()];for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));[t[i],t[j]]=[t[j],t[i]]}for(let i=0;i<512;i++)P[i]=t[i&255]}
const gr=(h,x,y,z)=>{h&=15;const u=h<8?x:y,v=h<4?y:h===12||h===14?x:z;return((h&1)?-u:u)+((h&2)?-v:v)};
export function noise3(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;const i=X&255,j=Y&255,k=Z&255;
  const u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10),w=z*z*z*(z*(z*6-15)+10);
  const A=P[i]+j,AA=P[A]+k,AB=P[A+1]+k,B=P[i+1]+j,BA=P[B]+k,BB=P[B+1]+k;
  return lerp(lerp(lerp(gr(P[AA],x,y,z),gr(P[BA],x-1,y,z),u),lerp(gr(P[AB],x,y-1,z),gr(P[BB],x-1,y-1,z),u),v),
    lerp(lerp(gr(P[AA+1],x,y,z-1),gr(P[BA+1],x-1,y,z-1),u),lerp(gr(P[AB+1],x,y-1,z-1),gr(P[BB+1],x-1,y-1,z-1),u),v),w)}
export const fbm=(x,y,z,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise3(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s};
// distance au bord de cellule de Voronoï 3D (pour fissures et taches)
export function voro(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let a=9,b=9;
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const n=P[(P[(P[(X+i)&255]+Y+j)&255]+Z+k)&255];
    const dx=X+i+n/255-x,dy=Y+j+P[n]/255-y,dz=Z+k+P[P[n]]/255-z,d=dx*dx+dy*dy+dz*dz;if(d<a){b=a;a=d}else if(d<b)b=d}
  return[Math.sqrt(a),Math.sqrt(b)-Math.sqrt(a)]}
export const fmt=n=>{n=Math.floor(n);if(n<10000)return n.toLocaleString('fr-FR');if(n<1e6)return(n/1000).toFixed(n<1e5?1:0).replace('.',',').replace(',0','')+' k';return(n/1e6).toFixed(2).replace('.',',')+' M'};
export const dur=s=>{s=Math.max(0,Math.ceil(s));if(s<60)return s+' s';const m=Math.floor(s/60);if(m<60)return m+' min'+(s%60?' '+String(s%60).padStart(2,'0'):'');return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
