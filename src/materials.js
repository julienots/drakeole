import * as T from 'three';
import {noise3,voro,TAU} from './util.js';
// texture d'écailles calculée une fois (relief + brillance)
let scaleTex;
export function scales(){if(scaleTex)return scaleTex;const S=128,d=new Uint8Array(S*S*4),H=new Float32Array(S*S);
  const N=8;for(let y=0;y<S;y++)for(let x=0;x<S;x++){let best=0;const u=x/S*N,v=y/S*N*1.0;for(let j=-1;j<=2;j++){const r=Math.floor(v)+j,o=(((r%2)+2)%2)*.5;for(let i=-1;i<=1;i++){const cx=Math.floor(u-o)+i+.5+o,dx=u-cx,dy=(v-r)*.62,q=Math.sqrt(dx*dx*1.25+dy*dy);if(v-r>-.2&&q<.72){const h=(1-q/.72)*.6+ (v-r)*.28;if(h>best)best=h}}}H[y*S+x]=best}
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const h=(a,b)=>H[((b+S)%S)*S+(a+S)%S],i=(y*S+x)*4;d[i]=128+Math.max(-127,Math.min(127,(h(x-1,y)-h(x+1,y))*330));d[i+1]=128+Math.max(-127,Math.min(127,(h(x,y-1)-h(x,y+1))*330));d[i+2]=h(x,y)*255;d[i+3]=255}
  scaleTex=new T.DataTexture(d,S,S);scaleTex.wrapS=scaleTex.wrapT=T.RepeatWrapping;scaleTex.magFilter=T.LinearFilter;scaleTex.minFilter=T.LinearMipmapLinearFilter;scaleTex.generateMipmaps=true;scaleTex.needsUpdate=true;return scaleTex}
export const G={sky:{value:new T.Color('#9fd4ff')},rim:{value:1},wind:{value:0}};
export function skinMaterial(){const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0,side:T.DoubleSide});
  const u={uTime:{value:0},uBlink:{value:0},uFlash:{value:0},uFlashC:{value:new T.Color('#fff')},uTint:{value:new T.Color('#fff')},uTintA:{value:0},uDis:{value:0},uLid:{value:new T.Color()},uSc:{value:scales()},uPat:{value:0},uAnc:{value:0},uSeed:{value:0},uC1:{value:new T.Color()},uC2:{value:new T.Color()},uC3:{value:new T.Color()},uC4:{value:new T.Color()},uRimC:G.sky,uRim:G.rim};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aMat;attribute vec2 aUv;varying vec4 vM;varying vec2 vU;varying vec3 vR;varying vec3 vRN;uniform float uTime;`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
vM=aMat;vU=aUv;vR=position;vRN=normal;if(aMat.w>1.5&&aUv.y>0.&&aMat.w<2.5||aMat.w>2.5&&aMat.x>.2){float f=aUv.y;transformed+=vec3(sin(uTime*7.+position.y*9.+position.z*6.),.5*sin(uTime*9.+position.x*8.),cos(uTime*6.+position.z*8.))*f*.055;}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 vM;varying vec2 vU;varying vec3 vR;varying vec3 vRN;uniform float uTime,uBlink,uFlash,uTintA,uDis,uRim;uniform vec3 uFlashC,uTint,uRimC,uLid;uniform sampler2D uSc;uniform float uPat,uSeed,uAnc;uniform vec3 uC1,uC2,uC3,uC4;float gEye=0.;float gLis=0.;vec3 gEm=vec3(0.);
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
if(uDis>0.){float n=ns(vR*7.);if(n<uDis)discard;gEm+=vec3(1.,.75,.4)*smoothstep(uDis+.09,uDis,n)*2.;}
bool isEye=vM.w>.5&&vM.w<1.5;
if(isEye){gEye=1.;vec3 ic=diffuseColor.rgb;float r=length(vU);float lid=mix(.44,-1.05,uBlink)+vM.y*vU.x*(1.-uBlink)-vU.x*vU.x*.3;float low=mix(-.72,-.98,uBlink);
 float ir=smoothstep(.64,.61,r);float slit=length(vU*vec2(2.5,1.05));float pu=smoothstep(.42,.38,slit);
 vec3 w=vec3(.97,.95,.92)*(1.-.35*smoothstep(.5,.95,r));float ray=.8+.35*sin(atan(vU.y,vU.x)*22.)*smoothstep(.1,.5,r);
 vec3 iris=mix(ic*1.25,ic*.35,smoothstep(.2,.55,r))*ray+ic*.35*smoothstep(.1,-.45,vU.y);vec3 c=mix(w,iris,ir);c=mix(c,vec3(.02,.01,.03),pu*ir);c=mix(c,vec3(.03,.02,.04),smoothstep(.57,.61,r)*smoothstep(.68,.63,r));
 c*=1.-.55*smoothstep(lid-.32,lid,vU.y);float hl=smoothstep(.17,.13,length(vU-vec2(.17,.24)))+.55*smoothstep(.08,.05,length(vU-vec2(-.16,-.2)));c+=hl;gEm+=ic*ir*(1.-pu)*.35+hl*.5;
 if(vM.z>.5){if(vM.z>1.5){lid-=.3;low+=.2;}c=ic*(1.4-r);if(vM.z>1.5)c=mix(ic*1.1+.25,ic*.5,smoothstep(0.,.8,r));gEm=ic*(1.5-r*1.3);}
 float cl=max(smoothstep(lid-.02,lid+.02,vU.y),smoothstep(low+.02,low-.02,vU.y));vec3 sk=uLid;c=mix(c,vec3(.02,.01,.02),smoothstep(lid-.09,lid-.03,vU.y));c=mix(c,sk,cl);gEm*=1.-cl;diffuseColor.rgb=c;}
if(vM.w<.5&&vU.x<-.5&&uPat>.5){float sp=clamp(vU.y,0.,1.);
 if(uPat<1.5){vec3 q=vR*1.35+uSeed;q+=.7*vec3(ns(q*1.2),ns(q*1.2+7.3),ns(q*1.2+13.1));float a=abs(ns(q*1.15)-.5),b=abs(ns(q*2.7+4.)-.5),fa=fwidth(a),fb=fwidth(b);float th=.012+.03*smoothstep(.45,.75,ns(q*.8+30.));
  float v=max(1.-smoothstep(th*.35,th*.35+.01+fa,a),.7*(1.-smoothstep(.003,.01+fb,b))*smoothstep(.4,.6,ns(q+50.)));diffuseColor.rgb*=.86+.28*ns(q*2.2);diffuseColor.rgb=mix(diffuseColor.rgb,uC1,v);gEm+=uC1*v*(.5+.28*sin(uTime*1.5+vR.y*2.5+vR.z*2.));gLis=1.;}
 else if(uPat<2.5){vec3 q=vR*1.7+uSeed;float n=ns(q+ns(q*1.7)*1.6+vec3(0.,uTime*.05,0.)),m=ns(q*2.3+n*2.);float a=smoothstep(.42,.75,n*.65+m*.35),b=smoothstep(.62,.86,n*.55+m*.45);vec3 c=mix(uC3,diffuseColor.rgb,.35+.35*(1.-sp));c=mix(c,uC2,a*.8);c=mix(c,uC1,b*.75);gEm+=mix(uC2,uC1,b)*a*.22+uC1*b*.3;
  vec3 g=vR*9.+uSeed,ci=floor(g);float hh=hs(ci+3.);vec3 o=.3+.4*vec3(hs(ci),hs(ci+11.),hs(ci+23.));float d=length(fract(g)-o),st=step(.62,hh)*(1.-smoothstep(.05,.05+.12*hh,d));c=mix(c,vec3(1.),st);gEm+=uC4*st*(.8+.5*sin(uTime*(1.+hh*3.)+hh*40.));diffuseColor.rgb=mix(diffuseColor.rgb,c,.35+.65*sp);}
 else if(uPat>3.5){vec3 g=vR*(uPat<4.5?3.1:5.2)+uSeed;if(uPat<4.5)g+=.22*vec3(ns(g*2.1),ns(g*2.1+9.),ns(g*2.1+17.));vec3 ci=floor(g),fr=fract(g);float d=9.,d2=9.,id=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 e=vec3(float(i),float(j),float(k)),h=ci+e;vec3 o=e+vec3(hs(h),hs(h+11.),hs(h+23.))-fr;float q=dot(o,o);if(q<d){d2=d;d=q;id=hs(h+5.);}else if(q<d2)d2=q;}d=sqrt(d);d2=sqrt(d2);
  if(uPat<4.5){float e=d2-d,f=fwidth(e),k=smoothstep(.36,.7,ns(vR*2.1+uSeed+40.)),t=.01+.055*k;float q=(1.-smoothstep(t*.4,t+f,e))*smoothstep(.0,.22,k)*(.45+.55*k)*(.3+.7*sp);diffuseColor.rgb*=1.-.4*(1.-smoothstep(t*.6,t+.14,e))*sp;diffuseColor.rgb=mix(diffuseColor.rgb,mix(uC1,vec3(1.,.95,.8),.35*(1.-smoothstep(0.,t*.5,e))),q);gEm+=uC1*q*(.8+.35*sin(uTime*2.+vR.z*3.+id*6.));}
  else{float a=length(g-floor(g)),r=.05+.11*id*id,f=fwidth(d);float s=1.-smoothstep(r*.45,r+f,d),hl=1.-smoothstep(r,r*2.8,d);diffuseColor.rgb=mix(diffuseColor.rgb,uC1,s);gEm+=uC1*(s*(.9+.5*sin(uTime*(1.+id*3.)+id*50.))+hl*hl*.16);}}
 else{vec3 g=vR*3.1+uSeed,ci=floor(g),fr=fract(g);float d=9.,id=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 e=vec3(float(i),float(j),float(k)),h=ci+e;vec3 o=e+.5+.32*(vec3(hs(h),hs(h+11.),hs(h+23.))*2.-1.)-fr;float q=dot(o,o);if(q<d){d=q;id=hs(h+5.);}}d=sqrt(d)/(.72+.4*id);float f=fwidth(d);
  vec3 c=diffuseColor.rgb;c=mix(c,uC3*.7,1.-smoothstep(.43-f,.43+f,d));c=mix(c,uC2,1.-smoothstep(.36-f,.36+f,d));c=mix(c,uC3*.45,1.-smoothstep(.23-f,.23+f,d));float g1=1.-smoothstep(.13-f,.13+f,d);c=mix(c,uC1,g1);gEm+=uC1*g1*.6*sp;diffuseColor.rgb=mix(diffuseColor.rgb,c,.15+.85*sp);}}
if(uAnc>.5&&vM.w<.5&&vU.x<-.5){vec3 q=vR*1.9+uSeed*1.7;q+=.5*ns(q*1.6);float a=abs(ns(q)-.5),f=fwidth(a),k=smoothstep(.42,.66,ns(q*.7+60.));float v=(1.-smoothstep(.002+.006*k,.007+.009*k+f,a))*k*clamp(vU.y,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,uC1,v*.9);gEm+=uC1*v*(.75+.35*sin(uTime*1.8+vR.y*4.));}
if(vM.w>3.5){float hd=step(1.5,vU.x),a=vU.x-2.*hd,b=vU.y;vec3 c=mix(diffuseColor.rgb,uC2,smoothstep(.12,.85,b)),dk=uC3*.32;float n=ns(vec3(a*9.,b*7.,hd*5.));c*=.82+.3*n;
 float v=abs(sin(a*3.14159*6.5))*b;c=mix(c,dk,(1.-smoothstep(.02,.07+fwidth(v),v))*.8*smoothstep(.05,.25,b));
 for(int i=0;i<3;i++){vec3 o=hd>.5?(i==0?vec3(.4,.56,.17):i==1?vec3(.74,.62,.09):vec3(.13,.62,.08)):(i==0?vec3(.42,.6,.185):i==1?vec3(.74,.55,.11):vec3(.16,.66,.09));float d=length(vec2((a-o.x)*1.4*o.y,b-o.y))/o.z,f=fwidth(d);
  c=mix(c,dk,1.-smoothstep(1.-f,1.+f,d));float r1=(1.-smoothstep(.82-f,.82+f,d))*smoothstep(.56-f,.56+f,d);c=mix(c,uC1,r1);gEm+=uC1*r1*.7;c=mix(c,uC2,(1.-smoothstep(.56-f,.56+f,d))*smoothstep(.36-f,.36+f,d));float q=length(vec2((a-o.x)*1.4*o.y+.03,b-o.y-.03))/o.z;c=mix(c,vec3(1.),1.-smoothstep(.16-f,.16+f,q));}
 float bd=smoothstep(.79,.83,b+.02*sin(a*41.));c=mix(c,dk,bd);vec2 s=vec2((fract(a*12.)-.5)*.105,(b-.915)*.8);float dd=length(s);float sg=1.-smoothstep(.026,.034,dd);c=mix(c,uC4,sg);gEm+=uC4*sg*.25;diffuseColor.rgb=c;}
else if(vM.w>2.5){float e=abs(sin(vU.y*17.+sin(vU.x*8.)*2.));diffuseColor.rgb*=.88+.12*smoothstep(0.,.3,e);}
gEm+=diffuseColor.rgb*vM.x*(isEye?0.:1.)*(.85+.2*sin(uTime*2.4+vR.z*3.));
diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.35+dot(diffuseColor.rgb,vec3(.4))),uTintA*(isEye?.3:1.));`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=isEye?.08:vM.y;if(gLis>.5)roughnessFactor=.24;')
    .replace('#include <normal_fragment_maps>',`
if(vM.z>.02&&vM.w<.5){vec3 b=pow(abs(vRN),vec3(4.));b/=b.x+b.y+b.z;vec3 q=vR*1.55;vec4 a=texture2D(uSc,q.zy)*b.x+texture2D(uSc,q.xz)*b.y+texture2D(uSc,q.xy)*b.z;vec2 d=(a.xy*2.-1.)*vM.z*.62;
vec3 t1=normalize(cross(normal,vec3(.31,.8,.5))),t2=cross(normal,t1);normal=normalize(normal+t1*d.x+t2*d.y);diffuseColor.rgb*=1.-(.5-a.z)*vM.z*.42;roughnessFactor=mix(roughnessFactor,.34,a.z*vM.z*.6);}`)
    .replace('#include <emissivemap_fragment>',`
vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.);
if(gEye<.5){totalEmissiveRadiance+=uRimC*fr*.42*uRim*(.35+.65*clamp(normal.y*.6+.5,0.,1.));totalEmissiveRadiance+=diffuseColor.rgb*pow(fr,.5)*.16;}
if(vM.w>2.5)totalEmissiveRadiance+=diffuseColor.rgb*.16;
totalEmissiveRadiance+=gEm;totalEmissiveRadiance=mix(totalEmissiveRadiance,uFlashC*.85,uFlash*.5);`)};
  m.customProgramCacheKey=()=>'peau';return m}
