const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// okno se psem
const psi=JSON.parse($('#psi-data').textContent),okno=$('.okno');
$$('[data-pes]').forEach(b=>b.addEventListener('click',()=>{
  const p=psi[b.dataset.pes],i=$('img',okno);
  i.src=p.o;i.alt=p.j;$('h2',okno).textContent=p.j;$('p',okno).textContent=p.t;
  $('ul',okno).replaceChildren(...p.f.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
  okno.showModal();
}));
$('.zavrit').addEventListener('click',()=>okno.close());
$('a',okno).addEventListener('click',()=>okno.close());
okno.addEventListener('click',e=>{if(e.target===okno)okno.close()});
// posun karet
const karty=$('.karty'),sip=$$('[data-posun]');
const stav=()=>{sip[0].disabled=karty.scrollLeft<4;sip[1].disabled=karty.scrollLeft>karty.scrollWidth-karty.clientWidth-4};
sip.forEach(b=>b.addEventListener('click',()=>karty.scrollBy({left:b.dataset.posun*karty.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));
karty.addEventListener('scroll',stav,{passive:true});new ResizeObserver(stav).observe(karty);addEventListener('load',stav);stav();
// barva plyšáka
$$('input[name=barva]').forEach(r=>r.addEventListener('change',()=>{
  $('[data-barva]').textContent=r.value;$$('[data-plys]').forEach(i=>i.hidden=i.dataset.plys!==r.value);
}));
// hlášky; objednávka v návrhu zatím není napojená
const h=$('.hlaska');let t;
const rekni=x=>{h.hidden=false;h.textContent=x;clearTimeout(t);t=setTimeout(()=>h.hidden=true,4000)};
$('[data-objednat]').addEventListener('click',()=>rekni('Tohle je návrh webu. Objednávka se napojí sem.'));
$('[data-kopie]').addEventListener('click',async e=>{
  try{await navigator.clipboard.writeText(e.currentTarget.dataset.kopie);rekni('Číslo účtu je zkopírované.')}
  catch{rekni('Kopírování nejde, označte číslo účtu ručně.')}
});
