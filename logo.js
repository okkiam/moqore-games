(()=>{
const n=v=>+v.toFixed(2),H=Math.SQRT1_2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-(1-cl(x))**3;
const path=({R,r,d,a=180,g,l0,l1,lw})=>{
  const A=a*Math.PI/180,vx=d*Math.cos(A),vy=d*Math.sin(A),X=Math.sqrt(R*R-g*g),i1=[vx+Math.sqrt(r*r-(g-vy)**2),g],i2=[vx+Math.sqrt(r*r-(g+vy)**2),-g];
  let p;
  if(d+r<=R+1e-6)p=`M${n(X)} ${g}A${R} ${R} 0 1 1 ${n(X)} ${-g}L${n(i2[0])} ${-g}A${r} ${r} 0 1 0 ${n(i1[0])} ${g}Z`;
  else{
    const k=(d*d+R*R-r*r)/(2*d),f=Math.acos(k/R),t=s=>[R*Math.cos(A+s*f),R*Math.sin(A+s*f)],T1=t(-1),T2=t(1),T=2*Math.PI,m=x=>(x%T+T)%T;
    const ang=(q)=>Math.atan2(q[1]-vy,q[0]-vx),o1=m(A-f-Math.asin(g/R))>Math.PI?1:0,o2=m(-Math.asin(g/R)-(A+f))>Math.PI?1:0,n1=m(ang(T1)-ang(i1))>Math.PI?1:0,n2=m(ang(i2)-ang(T2))>Math.PI?1:0,P=q=>n(q[0])+' '+n(q[1]);
    p=`M${n(X)} ${g}A${R} ${R} 0 ${o1} 1 ${P(T1)}A${r} ${r} 0 ${n1} 0 ${P(i1)}Z M${P(T2)}A${R} ${R} 0 ${o2} 1 ${n(X)} ${-g}L${P(i2)}A${r} ${r} 0 ${n2} 0 ${P(T2)}Z`;
  }
  return p+`M${l0} ${-lw/2}H${l1}V${lw/2}H${l0}Z`};
const base={R:92,a:180,g:21,l0:47,l1:127,lw:20};
const phases={
 kolco:{...base,name:'Кольцо',r:73,d:14.5,e:[-15,0,27]},
};
const current='kolco';
const small=p=>({...p,g:25,lw:27,l1:130,e:[p.e[0]-3,p.e[1],p.e[2]+4]});
const C={bg:'#090a0c',fg:'#eef0f1'},M=122;
const eyeAt=(p,k=1,m=M)=>[n(m+(p.e[0]-p.e[1])*H*k),n(m+(p.e[0]+p.e[1])*H*k),n(p.e[2]*k)];
const inner=p=>{const [x,y,r]=eyeAt(p);return `<path transform="translate(${M} ${M}) rotate(45)" d="${path(p)}"/><circle cx="${x}" cy="${y}" r="${r}"/>`};
const get=k=>phases[k||current];
const mark=(k,{fg=C.fg,bg,tiny}={})=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="${fg}" role="img" aria-label="moqore games">${bg?`<rect width="256" height="256" fill="${bg}"/>`:''}${inner(tiny?small(get(k)):get(k))}</svg>`;
let uid=0;
const live=(k,{fg=C.fg}={})=>{const p=get(k),id='mq'+(++uid),[,,r]=eyeAt(p);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="${fg}" role="img" aria-label="moqore games" data-phase="${k||current}"><g transform="translate(${M} ${M}) rotate(45)"><mask id="${id}" maskUnits="userSpaceOnUse" x="-140" y="-140" width="280" height="280" fill="#000"><circle class="sun" r="${p.R}" fill="#fff"/><circle class="sh" r="${p.r}"/><rect class="slot" x="0" width="120"/></mask><path d="M-140 -140H140V140H-140Z" mask="url(#${id})"/><rect class="leg" y="${-p.lw/2}" height="${p.lw}"/></g><g class="eye"><circle r="${r}"/></g></svg>`};
const LEN=2.7;
const draw=(svg,t,look=[0,0],blink=0)=>{const p=get(svg.dataset.phase),$=s=>svg.querySelector(s),A=p.a*Math.PI/180,far=p.R+p.r+3;
 const k=out((t-.35)/1.15),d=t<LEN?far+(p.d-far)*k:p.d,sl=out((t-1.25)/.3),lg=out((t-1.35)/.35),ey=cl((t-1.55)/.18);
 $('.sun').setAttribute('r',n(p.R*out(t/.35)));
 $('.sh').setAttribute('cx',n(d*Math.cos(A)));$('.sh').setAttribute('cy',n(d*Math.sin(A)));
 $('.slot').setAttribute('y',n(-p.g*sl));$('.slot').setAttribute('height',n(2*p.g*sl));
 $('.leg').setAttribute('x',p.l0);$('.leg').setAttribute('width',n((p.l1-p.l0)*lg));
 if(t<LEN)look=t<1.8?[0,0]:t<2.1?[-.8,0]:t<2.4?[.8,0]:[0,0];
 const w=svg._l||(svg._l=[0,0]);w[0]+=(look[0]-w[0])*.2;w[1]+=(look[1]-w[1])*.2;
 const [x,y]=eyeAt(p);$('.eye').setAttribute('transform',`translate(${n(x+w[0]*18)} ${n(y+w[1]*18)}) scale(1 ${n(ey*(1-blink*.9))})`)};
const box=[-67.14,-60.426,880.28,296.852],qx=286,letters=`<g class='w'><g transform='translate(0 0)'><g class='l'><path fill-rule='evenodd' d='M0 100V0H8.5L55 64 101.5 0H110V100H100V17L55 80 10 17V100Z'/></g></g><g transform='translate(148 0)'><g class='l'><circle cx='50' cy='50' r='45' fill='none' stroke='currentColor' stroke-width='10'/></g></g><g transform='translate(286 0)'><g class='l'>@@Q@@</g></g><g transform='translate(424 0)'><g class='l'><circle cx='50' cy='50' r='45' fill='none' stroke='currentColor' stroke-width='10'/></g></g><g transform='translate(562 0)'><g class='l'><path fill='none' stroke='currentColor' stroke-width='10' d='M5 100V5H42A25 25 0 0 1 42 57H5M40 57L70 100'/></g></g><g transform='translate(676 0)'><g class='l'><path fill='none' stroke='currentColor' stroke-width='10' d='M70 5H5V95H70M5 50H62'/></g></g></g><g transform='translate(578.96 152) scale(0.24)'><g transform='translate(0 0)'><g class='s'><path fill='none' stroke='currentColor' stroke-width='13' d='M86 23A45 45 0 1 0 95 54H58'/></g></g><g transform='translate(160 0)'><g class='s'><path fill='none' stroke='currentColor' stroke-width='13' stroke-linejoin='bevel' d='M4 100L48 6L92 100M20 68H76'/></g></g><g transform='translate(318 0)'><g class='s'><path fill-rule='evenodd' d='M0 100V0H11.05L55 61 98.95 0H110V100H97V22.1L55 81.8 13 22.1V100Z'/></g></g><g transform='translate(490 0)'><g class='s'><path fill='none' stroke='currentColor' stroke-width='13' d='M70 5H5V95H70M5 50H62'/></g></g><g transform='translate(622 0)'><g class='s'><path fill='none' stroke='currentColor' stroke-width='13' d='M66 24C61 11 51 5 37 5C20 5 8 14 8 28C8 58 70 42 70 72C70 87 56 95 38 95C22 95 9 88 4 75'/></g></g></g>`;
const wordEye=k=>{const p=get(k),[x,y,r]=eyeAt(p,50/p.R,50);return [qx+x,y,r]};
const word=(k,{fg=C.fg,bg,tight}={})=>{const p=get(k),[x,y,r]=wordEye(k),b=tight?[0,-2,746,180]:box;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.join(' ')}" fill="${fg}" color="${fg}" role="img" aria-label="moqore games">${bg?`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${bg}"/>`:''}${letters.replace('@@Q@@',`<path transform="translate(50 50) rotate(45) scale(${n(50/p.R*1000)/1000})" d="${path(p)}"/>`)}<g class="ball" transform="translate(${x} ${y})"><circle r="${r}"/></g></svg>`};
const INTRO=3.75,HIT=[.42,.78,1.28],born=[.16,.5,.86,1.3,1.4,1.5];
const drawWord=(svg,k,t,look=[0,0],blink=0,fill,reach=box[2]*1.5)=>{
 const o=svg._o||(svg._o={l:[...svg.querySelectorAll('.l')],s:[...svg.querySelectorAll('.s')],b:svg.querySelector('.ball'),w:[0,0]}),[ex,ey,r]=wordEye(k),p=t<INTRO,[M1,O1,Q1]=HIT,A=[55,-r],B=[198,-r],E=[ex,ey];
 let x=ex,y=ey,sx=1,sy=1-blink*.88;
 o.l.forEach((e,i)=>{let dy=0,op=1;if(p){const v=out((t-born[i])/.26),h=t-HIT[i];dy=(1-v)*55;op=cl(v*2.2);if(i<3&&h>0&&h<.3)dy+=Math.sin(h/.3*Math.PI)*4.5}e.setAttribute('transform',`translate(0 ${n(dy)})`);e.setAttribute('opacity',n(op))});
 o.s.forEach((e,i)=>e.setAttribute('opacity',p?n(cl((t-1.62-i*.07)/.2)):1));
 if(fill)fill.style.opacity=0;
 if(p&&t<Q1){sy=1;
  if(t<M1){x=A[0];y=A[1]-(1-(t/M1)**2)*box[3]*1.25}
  else{const [a,b,s,e,h]=t<O1?[A,B,M1,O1,42]:[B,E,O1,Q1,78],v=(t-s)/(e-s);x=a[0]+(b[0]-a[0])*v;y=a[1]+(b[1]-a[1])*v-4*h*v*(1-v)}
 }else{
  if(p)look=t<1.55?[0,0]:t<1.88?[-1,0]:t<2.2?[1,0]:[0,0];
  o.w=o.w.map((v,i)=>v+(look[i]-v)*(p?.3:.16));x+=o.w[0]*10;y+=o.w[1]*10;
  if(p){sy=t>2.38&&t<2.55?.12:1;if(t>2.75){sx=sy=1+cl((t-2.75)/.45)**3*reach/r;if(t>3.2){sx=sy=1;if(fill)fill.style.opacity=1-cl((t-3.32)/.43)}}}
 }
 o.b.setAttribute('transform',`translate(${n(x)} ${n(y)}) scale(${n(sx)} ${n(sy)})`)};
globalThis.MOQ={phases,current,C,mark,live,draw,LEN,word,wordEye,drawWord,INTRO,box};
})();
