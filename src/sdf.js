// Surface implicite -> maillage organique (surface nets), poids de squelette déduits des primitives
export function dist(p,x,y,z){
  if(p.t){const X=(x-p.ax)/p.sx,Y=(y-p.ay)/p.sy,Z=(z-p.az)/p.sz,k0=Math.sqrt(X*X+Y*Y+Z*Z),a=X/p.sx,b=Y/p.sy,c=Z/p.sz,k1=Math.sqrt(a*a+b*b+c*c);p.h=0;return k1<1e-6?-Math.min(p.sx,p.sy,p.sz):k0*(k0-1)/k1}
  const X=x-p.ax,Y=y-p.ay,Z=z-p.az;let h=(X*p.dx+Y*p.dy+Z*p.dz)*p.il;h=h<0?0:h>1?1:h;p.h=h;
  const a=X-p.dx*h,b=Y-p.dy*h,c=Z-p.dz*h;return Math.sqrt(a*a+b*b+c*c)-(p.ra+(p.rb-p.ra)*h)}
export function ev(P,L,x,y,z){let d=9;for(let q=0;q<L.length;q++){const p=P[L[q]],i=dist(p,x,y,z),k=p.k;
  if(p.neg){const e=-i,m=Math.max(k-Math.abs(d-e),0)/k;d=Math.max(d,e)+m*m*k*.25}
  else{const m=Math.max(k-Math.abs(d-i),0)/k;d=Math.min(d,i)-m*m*k*.25}}return d}
export function mesh(P,h){
  const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  for(const p of P){if(p.neg)continue;const e=p.t?[[p.ax-p.sx,p.ay-p.sy,p.az-p.sz],[p.ax+p.sx,p.ay+p.sy,p.az+p.sz]]:
    [[Math.min(p.ax-p.ra,p.ax+p.dx-p.rb),Math.min(p.ay-p.ra,p.ay+p.dy-p.rb),Math.min(p.az-p.ra,p.az+p.dz-p.rb)],[Math.max(p.ax+p.ra,p.ax+p.dx+p.rb),Math.max(p.ay+p.ra,p.ay+p.dy+p.rb),Math.max(p.az+p.ra,p.az+p.dz+p.rb)]];
    for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],e[0][i]);hi[i]=Math.max(hi[i],e[1][i])}}
  const S=8,m=.12;const nb=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i]+2*m)/h/S)),[cx,cy,cz]=nb.map(n=>n*S),nx=cx+1,ny=cy+1,nz=cz+1;
  const ox=lo[0]-m,oy=lo[1]-m,oz=lo[2]-m,V=new Float32Array(nx*ny*nz).fill(9),done=new Uint8Array(nx*ny*nz),hd=S*h*.8661,blocks=[];
  for(let bz=0;bz<nb[2];bz++)for(let by=0;by<nb[1];by++)for(let bx=0;bx<nb[0];bx++){
    const X=ox+(bx+.5)*S*h,Y=oy+(by+.5)*S*h,Z=oz+(bz+.5)*S*h,L=[];let mn=9;
    for(let i=0;i<P.length;i++){const d=dist(P[i],X,Y,Z);if(!P[i].neg&&d<mn)mn=d;if(d<hd+.24)L.push(i)}
    if(mn>hd+.1||!L.length)continue;blocks.push([bx,by,bz,L]);
    for(let k=0;k<=S;k++)for(let j=0;j<=S;j++)for(let i=0;i<=S;i++){const a=bx*S+i,b=by*S+j,c=bz*S+k,q=a+nx*(b+ny*c);if(done[q])continue;done[q]=1;V[q]=ev(P,L,ox+a*h,oy+b*h,oz+c*h)}}
  const pos=[],lists=[],vid=new Int32Array(cx*cy*cz).fill(-1),idx=[];
  const E=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],co=new Float32Array(8);
  for(const[bx,by,bz,L]of blocks)for(let k=bz*S;k<bz*S+S;k++)for(let j=by*S;j<by*S+S;j++)for(let i=bx*S;i<bx*S+S;i++){
    let mask=0;for(let c=0;c<8;c++){const v=V[i+(c&1)+nx*(j+((c>>1)&1)+ny*(k+(c>>2)))];co[c]=v;if(v<0)mask|=1<<c}
    if(mask===0||mask===255)continue;let x=0,y=0,z=0,n=0;
    for(let e=0;e<24;e+=2){const a=E[e],b=E[e+1];if((co[a]<0)===(co[b]<0))continue;const t=co[a]/(co[a]-co[b]);
      x+=(a&1)+((b&1)-(a&1))*t;y+=((a>>1)&1)+(((b>>1)&1)-((a>>1)&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
    vid[i+cx*(j+cy*k)]=pos.length/3;pos.push(ox+(i+x/n)*h,oy+(j+y/n)*h,oz+(k+z/n)*h);lists.push(L)}
  const at=(i,j,k)=>vid[i+cx*(j+cy*k)];
  for(const[bx,by,bz]of blocks)for(let k=bz*S;k<bz*S+S;k++)for(let j=by*S;j<by*S+S;j++)for(let i=bx*S;i<bx*S+S;i++){
    const s=V[i+nx*(j+ny*k)]<0;const q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
    if(j&&k&&s!==(V[i+1+nx*(j+ny*k)]<0))q(at(i,j-1,k-1),at(i,j,k-1),at(i,j,k),at(i,j-1,k),s);
    if(i&&k&&s!==(V[i+nx*(j+1+ny*k)]<0))q(at(i-1,j,k-1),at(i-1,j,k),at(i,j,k),at(i,j,k-1),s);
    if(i&&j&&s!==(V[i+nx*(j+ny*(k+1))]<0))q(at(i-1,j-1,k),at(i,j-1,k),at(i,j,k),at(i-1,j,k),s)}
  const N=pos.length/3,nor=new Float32Array(N*3),e=h*.6;
  for(let i=0;i<N;i++){const L=lists[i];let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];
    for(let it=0;it<2;it++){const gx=ev(P,L,x+e,y,z)-ev(P,L,x-e,y,z),gy=ev(P,L,x,y+e,z)-ev(P,L,x,y-e,z),gz=ev(P,L,x,y,z+e)-ev(P,L,x,y,z-e),l=Math.hypot(gx,gy,gz)||1;
      nor[i*3]=gx/l;nor[i*3+1]=gy/l;nor[i*3+2]=gz/l;if(!it){const d=Math.max(-h,Math.min(h,ev(P,L,x,y,z)));x-=gx/l*d;y-=gy/l*d;z-=gz/l*d}}
    pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z}
  return{pos,nor,idx,lists,N}}
