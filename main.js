(()=>{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// режимы Plazmix: кнопка меняет кадр и правила
$('modes').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  for(const x of $('modes').children)x.setAttribute('aria-pressed',x===b);
  for(const x of [...$('shots').children,...$('rules').children])x.hidden=x.dataset.m!==b.dataset.m;
});

if(calm)return; // без анимации остаются неподвижные знаки из index.html

const word=$('word').firstElementChild,flash=$('flash');
const live=box=>{box.innerHTML=MOQ.live();return{svg:box.firstElementChild,start:null}};
const mark=live($('mark'));

// заставка с мячом — один раз за посещение, потом по нажатию на надпись
let seen=false;try{seen=sessionStorage.getItem('intro');sessionStorage.setItem('intro',1)}catch{}
const now0=performance.now();
let intro=seen?null:now0;
mark.start=seen?now0:now0+MOQ.INTRO*1000-450; // знак в шапке рисуется, когда заставка гаснет
$('word').addEventListener('click',()=>{intro=performance.now()});
$('mark').addEventListener('click',()=>{mark.start=performance.now()});

// глаз смотрит на курсор или палец, без них — по сторонам
let ptr,moved=-1e9;
const point=e=>{ptr=[e.clientX,e.clientY];moved=performance.now()};
for(const t of ['pointermove','pointerdown'])addEventListener(t,point,{passive:true});
const idle=[[0,0],[-1,0],[-1,0],[0,0],[.95,.3],[.95,.3],[0,0],[0,-.9]];
const look=(r,now)=>{
  if(!ptr||now-moved>4000)return idle[Math.floor(now/900)%8];
  const x=ptr[0]-r.left-r.width/2,y=ptr[1]-r.top-r.height/2,d=Math.hypot(x,y)||1,k=Math.min(1,d/200);
  return[x/d*k,y/d*k];
};
// сколько нужно вырасти глазу, чтобы круг закрыл самый дальний угол экрана
const reach=r=>1.15*Math.hypot(Math.max(r.right,innerWidth-r.left),Math.max(r.bottom,innerHeight-r.top))*word.viewBox.baseVal.width/r.width;
const visible=r=>r.bottom>0&&r.top<innerHeight;
(function loop(now){
  requestAnimationFrame(loop);
  const blink=now/1000%4.6<.17?1:0;
  const q=mark.svg.getBoundingClientRect();
  if(visible(q))MOQ.draw(mark.svg,Math.max(0,(now-mark.start)/1000),look(q,now),blink);
  const r=word.getBoundingClientRect(),t=intro===null?99:Math.max(0,(now-intro)/1000);
  if(visible(r)||t<MOQ.INTRO+.1)MOQ.drawWord(word,MOQ.current,t,look(r,now),blink,flash,reach(r));
})(now0);
})();
