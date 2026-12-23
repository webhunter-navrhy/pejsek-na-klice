const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const klid=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu na mobilu
const mt=$('.menu'),hl=$('.hlava');
const zavriMenu=()=>{hl.classList.remove('otevreno');mt.setAttribute('aria-expanded','false')};
mt.addEventListener('click',()=>mt.setAttribute('aria-expanded',hl.classList.toggle('otevreno')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&hl.classList.contains('otevreno')){zavriMenu();mt.focus()}});
addEventListener('pageshow',zavriMenu);
// kdo vítá na úvodu
const kruh=$('.h-pes .kruh');
$$('[data-kdo]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-kdo]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('[data-v]').forEach(i=>{i.hidden=i.dataset.v!==b.dataset.kdo;i.classList.toggle('vyskok',!i.hidden)});
  $('[data-jmeno]').textContent=b.dataset.jm;$('.bublina').href='pes-'+b.dataset.kdo+'.html';
  kruh.style.background=getComputedStyle(b).backgroundColor;
}));
// posun karet
const karty=$('.karty'),sip=$$('[data-posun]');
if(karty){
  const stav=()=>{sip[0].disabled=karty.scrollLeft<4;sip[1].disabled=karty.scrollLeft>karty.scrollWidth-karty.clientWidth-4};
  sip.forEach(b=>b.addEventListener('click',()=>karty.scrollBy({left:b.dataset.posun*karty.clientWidth*.8,behavior:klid?'auto':'smooth'})));
  karty.addEventListener('scroll',stav,{passive:true});new ResizeObserver(stav).observe(karty);stav();
}
// fotky psa ve velkém
const okno=$('.okno'),fot=$$('[data-foto]');
if(okno){
  let n=0;const oi=$('img',okno);
  const ukaz=i=>{n=(i+fot.length)%fot.length;const b=fot[n],m=$('img',b);oi.width=b.dataset.w;oi.height=b.dataset.h;oi.src=b.dataset.foto;oi.alt=m.alt;$('p',okno).textContent=m.alt};
  fot.forEach((b,i)=>b.addEventListener('click',()=>{ukaz(i);okno.showModal()}));
  $$('[data-krok]',okno).forEach(b=>b.addEventListener('click',()=>ukaz(n+ +b.dataset.krok)));
  okno.addEventListener('keydown',e=>{if(e.key==='ArrowRight')ukaz(n+1);if(e.key==='ArrowLeft')ukaz(n-1)});
  $('.zavrit',okno).addEventListener('click',()=>okno.close());
  okno.addEventListener('click',e=>{if(e.target===okno)okno.close()});
}
// výběr plyšáka
$$('input[name=barva]').forEach(r=>r.addEventListener('change',()=>{
  $('[data-barva]').textContent=r.value;$('[data-scena]').dataset.scena=r.value;
  $$('[data-plys]').forEach(i=>{i.hidden=i.dataset.plys!==r.value;i.classList.toggle('vyskok',!i.hidden)});
}));
let ks=1;
const soucet=()=>{const c=$('input[name=castka]:checked').value;$('.scena').dataset.castka=c;$('[data-cena]').textContent=(c*ks).toLocaleString('cs-CZ')+'\u00a0Kč'};
$$('input[name=castka]').forEach(r=>r.addEventListener('change',soucet));
if($('.scena'))soucet();
$$('[data-ks]').forEach(b=>b.addEventListener('click',()=>{
  ks=Math.min(10,Math.max(1,ks+ +b.dataset.ks));$('[data-pocet]').textContent=ks;
  $('[data-ks="-1"]').disabled=ks===1;$('[data-ks="1"]').disabled=ks===10;
  soucet();
}));
// na co peníze půjdou: řádek přepne psa, barvu i částku
const nak=$('[data-nakup]');
if(nak)$$('[data-co]',nak).forEach(b=>b.addEventListener('click',()=>{
  $$('[data-co]',nak).forEach(x=>{const j=x===b;x.setAttribute('aria-expanded',j);$('#'+x.getAttribute('aria-controls')).hidden=!j});
  $$('[data-sc]',nak).forEach(x=>{x.hidden=x.dataset.sc!==b.dataset.co;$('img',x).classList.toggle('vyskok',!x.hidden)});
  nak.className='nakup '+b.dataset.b;
}));
// objednávka v návrhu zatím není napojená
const ob=$('[data-objednat]');
if(ob){const h=document.body.appendChild(Object.assign(document.createElement('p'),{className:'hlaska',hidden:true}));h.setAttribute('role','status');let t;
  ob.addEventListener('click',()=>{h.hidden=false;h.textContent='Tohle je návrh webu. Objednávka se napojí sem.';clearTimeout(t);t=setTimeout(()=>h.hidden=true,4000)})}
