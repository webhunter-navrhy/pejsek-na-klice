(()=>{
const $=s=>document.querySelector(s),klid=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* zvuk klíčů */
let ac,last=0;
function cink(sila=1){
  const n=performance.now(); if(n-last<130) return; last=n;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended') ac.resume();
    const t0=ac.currentTime+.01,out=ac.createGain(); out.gain.value=.16*Math.min(1,sila); out.connect(ac.destination);
    const hits=5+Math.round(6*Math.min(1,sila));
    for(let h=0;h<hits;h++){
      const t=t0+Math.random()*.34*(.4+sila*.6),f=2600+Math.random()*2400;
      [1,1.52,2.31].forEach((m,i)=>{
        const o=ac.createOscillator(),g=ac.createGain(),d=.05+Math.random()*.16/(i+1);
        o.frequency.value=f*m; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.32/(i+1),t+.002); g.gain.exponentialRampToValueAtTime(.0005,t+d);
        o.connect(g).connect(out); o.start(t); o.stop(t+d+.02);
      });
    }
  }catch(e){}
}

/* houpání: klíče (a) a pejsek (b) */
const hang=$('#hang'),sw=$('#sw'),dg=$('#dg');
let a=0,b=0,va=0,vb=0,tah=null,bezi=false,cas=0;
function krok(t){
  let dt=Math.min(.032,(t-cas)/1000||.016); cas=t;
  for(let i=0;i<2;i++){
    const h=dt/2; let aa,ab;
    if(tah!==null){ aa=(tah*.8-a)*160-va*16; ab=(tah-b)*110-vb*11; }
    else{ aa=-a*30-va*1.5+(b-a)*9; ab=-b*21-vb*1.15-aa*.22; }
    va+=aa*h; vb+=ab*h; a+=va*h; b+=vb*h;
  }
  sw.style.transform=`rotate(${a}rad)`; dg.style.transform=`rotate(${b-a}rad)`;
  if(tah===null&&Math.abs(a)+Math.abs(b)+Math.abs(va)+Math.abs(vb)<.004){bezi=false;sw.style.transform=dg.style.transform='';return}
  requestAnimationFrame(krok);
}
function jed(){ if(!bezi){bezi=true;cas=performance.now();requestAnimationFrame(krok)} }
let sx=0,uhel0=0,pv=0;
const uhel=e=>{const r=hang.getBoundingClientRect(),m=getComputedStyle(hang).position==='relative'?r.width/2:0;return Math.max(-.95,Math.min(.95,-Math.atan2(e.clientX-r.left-m,Math.max(60,e.clientY-r.top))))};
hang.addEventListener('pointerdown',e=>{
  if(e.button) return; uhel0=uhel(e)-b; tah=b; hang.classList.add('g'); try{e.target.setPointerCapture(e.pointerId)}catch(_){} cink(.5); jed();
});
hang.addEventListener('pointermove',e=>{ if(tah===null) return; const n=uhel(e)-uhel0; if(Math.sign(n-tah)!==Math.sign(pv)&&Math.abs(n-tah)>.012) cink(.8); pv=n-tah; tah=n; });
const pust=()=>{ if(tah===null) return; tah=null; hang.classList.remove('g'); if(Math.abs(b)>.12){cink(1);vykoukni()} };
hang.addEventListener('pointerup',pust); hang.addEventListener('pointercancel',pust);
if(!klid) setTimeout(()=>{vb=1.5;va=-.7;jed()},350);

/* kdo uslyší klíče, vykoukne */
const peek=$('#peek'),barvy=['bily','bezovy','hnedy']; let kouka=false;
function vykoukni(){
  if(kouka) return; kouka=true;
  const uzke=innerWidth<761,mista=uzke?[3,70]:[6,24,43,88];
  let hotovo=0;
  mista.forEach((x,i)=>{
    const im=new Image(); im.src=`i/mini-${barvy[i%3]}.webp`; im.alt=''; im.style.left=x+'%'; peek.append(im);
    const n=(i%2?-1:1)*(4+i*2),vis=uzke?46:38;
    const an=im.animate([{transform:'translateY(104%)'},{transform:`translateY(${vis}%) rotate(${n}deg)`,offset:.16,easing:'ease-out'},{transform:`translateY(${vis+4}%) rotate(${-n}deg)`,offset:.5},{transform:`translateY(${vis}%) rotate(${n}deg)`,offset:.84},{transform:'translateY(104%)'}],{duration:klid?2200:2600,delay:160+i*130,easing:'cubic-bezier(.3,.9,.4,1)',fill:'backwards'});
    an.onfinish=()=>{im.remove(); if(++hotovo===mista.length) kouka=false};
  });
}
document.querySelectorAll('[data-jingle]').forEach(x=>x.addEventListener('click',()=>{ cink(1); setTimeout(()=>cink(.8),260); if(!klid){va+=3.4;vb-=2.6;jed()} vykoukni(); }));

/* dveře se otevřou */
const dv=$('#dvere'),sv=$('#svetlo'),dt=$('#dv-t');
if(!klid){
  let ceka=false;
  const f=()=>{ ceka=false;
    const r=dv.getBoundingClientRect(),d=r.height-innerHeight; if(r.top>innerHeight||r.bottom<0) return;
    const p=Math.max(0,Math.min(1,-r.top/d)),q=Math.max(0,Math.min(1,(p-.14)/.36)),s=q*q*(3-2*q);
    sv.style.opacity=Math.min(1,q*7); sv.style.transform=`scaleX(${1+s*s*44})`; dt.style.opacity=1-Math.max(0,Math.min(1,(p-.24)/.13));
  };
  addEventListener('scroll',()=>{ if(!ceka){ceka=true;requestAnimationFrame(f)} },{passive:true}); addEventListener('resize',f); f();
}

/* výběr pejska */
const vd=$('#vd'),vh=$('#vh'),jm=$('#jmeno'),nazvy={hnedy:'Hnědý',bily:'Bílý',bezovy:'Béžový'};
const jmeno=()=>jm.value.trim().replace(/^./,c=>c.toUpperCase());
function hop(){ vd.classList.remove('hop'); void vd.offsetWidth; vd.classList.add('hop') }
document.querySelectorAll('[name=c]').forEach(r=>r.addEventListener('change',()=>{
  vd.querySelectorAll('img').forEach(i=>{const on=i.dataset.c===r.value;i.classList.toggle('on',on);i.alt=on?nazvy[r.value]+' plyšový pejsek':''}); hop(); cink(.6);
}));
jm.addEventListener('input',()=>{ const j=jmeno(); vh.textContent=j?`${j} už se těší domů.`:'Který půjde domů s tebou?'; });
jm.addEventListener('change',()=>{ if(jmeno()) hop() });
$('#form').addEventListener('submit',e=>{ e.preventDefault(); const j=jmeno(),c=$('[name=c]:checked').value,d=$('#dlg');
  d.querySelector('img').src=`i/mini-${c}.webp`; $('#dp').textContent=`Objednávky teprve chystáme. ${j||nazvy[c]+' pejsek'} zatím hlídá u dveří.`; cink(1); d.showModal(); });

/* kolik pejsků na co */
const dav=$('#dav'),mv=$('#mv'),txt={4:'4 pejsci naplní misku na celý den.',17:'17 pejsků zaplatí očkování.',201:'201 pejsků postaví zateplenou boudu.'};
let kolik=17;
function sirka(n){ // největší velikost, při které se všichni vejdou
  const W=dav.clientWidth,Hh=dav.clientHeight-24; let w=Math.min(200,Hh/1.3);
  for(;w>12;w-=1){ const vr=Math.floor(W/(w*.88)),ra=Math.ceil(n/vr); if(w*1.27+(ra-1)*w*1.02<=Hh) return w }
  return w;
}
function postav(n){
  kolik=n; dav.classList.remove('hop'); dav.replaceChildren(); dav.style.setProperty('--w',sirka(n)+'px');
  const f=document.createDocumentFragment();
  for(let i=0;i<n;i++){ const im=new Image(); im.src=`i/mini-${barvy[(i*7+(i>>2))%3]}.webp`; im.width=220; im.height=278; im.alt=''; im.style.animationDelay=(n>50?i*4:i*28)+'ms'; im.style.setProperty('--r',(i%2?9:-9)+'deg'); f.append(im) }
  dav.append(f);
}
document.querySelectorAll('.m-b button').forEach(x=>x.addEventListener('click',()=>{
  document.querySelectorAll('.m-b button').forEach(y=>y.setAttribute('aria-pressed',y===x)); const n=+x.dataset.n; mv.textContent=txt[n]; postav(n); cink(n>50?1:.6);
}));
dav.addEventListener('click',()=>{ dav.querySelectorAll('img').forEach(i=>i.style.animationDelay=Math.random()*.25+'s'); dav.classList.remove('hop'); void dav.offsetWidth; dav.classList.add('hop'); cink(1) });
new IntersectionObserver((e,o)=>{ if(e[0].isIntersecting){postav(kolik);o.disconnect()} },{rootMargin:'0px 0px -15% 0px'}).observe(dav);
let rs; addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(dav.firstChild)dav.style.setProperty('--w',sirka(kolik)+'px')},150)});
})();
