// výběr barvy plyšáka
document.querySelectorAll('input[name=barva]').forEach(r=>r.addEventListener('change',()=>{
  document.querySelectorAll('[data-barva]').forEach(e=>e.textContent=r.value);
}));
// v návrhu zatím není napojená objednávka
const h=document.querySelector('.hlaska');let t;
document.querySelectorAll('[data-objednat]').forEach(b=>b.addEventListener('click',()=>{
  h.hidden=false;h.textContent='Tohle je návrh webu. Objednávka se napojí sem.';clearTimeout(t);t=setTimeout(()=>h.hidden=true,4000);
}));
// dlaždice s příběhem psa (směr 3)
document.querySelectorAll('.pes[aria-expanded]').forEach(b=>b.addEventListener('click',()=>{
  const o=b.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.pes[aria-expanded=true]').forEach(x=>x.setAttribute('aria-expanded','false'));
  b.setAttribute('aria-expanded',String(!o));
}));
