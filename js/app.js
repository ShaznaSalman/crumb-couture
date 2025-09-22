const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CUR='$';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2700)}

/* =============== DATA =============== */
const FLAVORS={vanilla:{n:'Vanilla Bean',c:'#f3e2bd',r:4.5},choc:{n:'Rich Chocolate',c:'#5a3626',r:5},velvet:{n:'Red Velvet',c:'#9e2a3c',r:5.5},
  lemon:{n:'Lemon & Elderflower',c:'#f4e28c',r:5},carrot:{n:'Carrot & Spice',c:'#c98a4f',r:5},pistachio:{n:'Pistachio Rose',c:'#b7cf94',r:6},funfetti:{n:'Funfetti',c:'#f7ebcf',r:4.8}};
