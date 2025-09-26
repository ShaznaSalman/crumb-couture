const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CUR='$';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2700)}

/* =============== DATA =============== */
const FLAVORS={vanilla:{n:'Vanilla Bean',c:'#f3e2bd',r:4.5},choc:{n:'Rich Chocolate',c:'#5a3626',r:5},velvet:{n:'Red Velvet',c:'#9e2a3c',r:5.5},
  lemon:{n:'Lemon & Elderflower',c:'#f4e28c',r:5},carrot:{n:'Carrot & Spice',c:'#c98a4f',r:5},pistachio:{n:'Pistachio Rose',c:'#b7cf94',r:6},funfetti:{n:'Funfetti',c:'#f7ebcf',r:4.8}};
const FROSTS=['#fffaf3','#f8dfe3','#f4b6c2','#d9718b','#c9b2dd','#b8d8c6','#a9c9e8','#f3e1a6','#e9c46a','#2f2a3a'];
const FINISHES={smooth:{n:'Smooth',p:0},drip:{n:'Chocolate drip',p:20},naked:{n:'Semi-naked',p:-10},ruffle:{n:'Ruffles',p:40}};
const DECOS={flowers:{n:'Sugar flowers',i:'🌸',p:45},berries:{n:'Fresh berries',i:'🍓',p:20},gold:{n:'Gold leaf',i:'✨',p:35},pearls:{n:'Sugar pearls',i:'🤍',p:15},
  sprinkles:{n:'Sprinkles',i:'🎉',p:8},macarons:{n:'Macarons',i:'🍬',p:30},candles:{n:'Candles',i:'🕯️',p:5}};
const OCCASIONS=['Wedding','Birthday','Engagement','Baby Shower','Anniversary','Corporate','Just Because'];
const SIZES={1:[8],2:[10,6],3:[12,9,6],4:[14,11,8,5],5:[16,13,10,7,5]};
const PALETTES=[
  {n:'Blush & Gold',d:'Romantic and timeless',c:['#f8dfe3','#f4b6c2','#d9718b','#e9c46a','#fffaf3']},
  {n:'Sage & Cream',d:'Soft garden botanicals',c:['#eef3e6','#b8d8c6','#7fa48f','#f3e2bd','#fffaf3']},
