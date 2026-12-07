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
  {n:'Midnight & Silver',d:'Elegant evening glamour',c:['#2f2a3a','#4b4a6b','#a9b4c8','#e6e8ee','#c0c0c0']},
  {n:'Lavender Dream',d:'Whimsical and airy',c:['#f0e8f7','#c9b2dd','#9a7bbf','#f8dfe3','#fffaf3']},
  {n:'Terracotta Boho',d:'Warm and earthy',c:['#f3d9c4','#d99a6c','#b5654a','#7a8b5a','#fff4e6']},
  {n:'Ocean Breeze',d:'Fresh coastal vibes',c:['#e5f2f8','#a9c9e8','#5b8fb9','#f3e1a6','#ffffff']}
];
const BASE={occ:'Wedding',tiers:3,shape:'round',flavor:'vanilla',frost:'#fffaf3',finish:'smooth',deco:['flowers','pearls'],topper:'',guests:40};
const GALLERY=[
  {cat:'Wedding',n:'The Grand Bloom',d:'Five tiers of ivory buttercream with a cascade of sugar roses.',p:'from $640',cake:{tiers:5,frost:'#fffaf3',finish:'smooth',deco:['flowers','pearls'],flavor:'vanilla',shape:'round',occ:'Wedding'},bg:'#fdf0ef'},
  {cat:'Wedding',n:'Gilded Romance',d:'Blush ruffles, gold leaf and a hand-piped topper.',p:'from $520',cake:{tiers:3,frost:'#f8dfe3',finish:'ruffle',deco:['gold','pearls'],flavor:'pistachio',shape:'round',topper:'Forever',occ:'Wedding'},bg:'#fbeef0'},
  {cat:'Wedding',n:'Modern Midnight',d:'Square tiers in deep slate with silver pearls.',p:'from $480',cake:{tiers:3,frost:'#2f2a3a',finish:'smooth',deco:['pearls','gold'],flavor:'choc',shape:'square',occ:'Wedding'},bg:'#ecebf2'},
  {cat:'Cakes',n:'Berry Drip Celebration',d:'Chocolate drip loaded with fresh berries.',p:'from $85',cake:{tiers:2,frost:'#f4b6c2',finish:'drip',deco:['berries'],flavor:'choc',shape:'round',occ:'Birthday'},bg:'#fdeef1'},
  {cat:'Cakes',n:'Confetti Party',d:'Funfetti sponge, sprinkles and candles — pure joy.',p:'from $60',cake:{tiers:1,frost:'#a9c9e8',finish:'smooth',deco:['sprinkles','candles'],flavor:'funfetti',shape:'round',topper:'Happy Birthday',occ:'Birthday'},bg:'#eef5fb'},
  {cat:'Cakes',n:'Rustic Garden',d:'Semi-naked carrot cake with fresh flowers.',p:'from $75',cake:{tiers:2,frost:'#fffaf3',finish:'naked',deco:['flowers','berries'],flavor:'carrot',shape:'round',occ:'Just Because'},bg:'#f3f3e9'},
  {cat:'Cakes',n:'Macaron Tower',d:'Lavender buttercream crowned with macarons.',p:'from $95',cake:{tiers:2,frost:'#c9b2dd',finish:'smooth',deco:['macarons','pearls'],flavor:'lemon',shape:'round',occ:'Baby Shower'},bg:'#f4eef9'},
  {cat:'Bakes',n:'Signature Cupcakes',d:'Box of 12 with swirled buttercream.',p:'$36 / dozen',e:'🧁',bg:'linear-gradient(135deg,#fde2e7,#fbd0d9)'},
  {cat:'Bakes',n:'French Macarons',d:'Gift box of 24 in your colours.',p:'$42 / box',e:'🍬',bg:'linear-gradient(135deg,#e8f3ee,#cfe6da)'},
  {cat:'Bakes',n:'Butter Croissants',d:'Flaky, golden, baked every morning.',p:'$4 each',e:'🥐',bg:'linear-gradient(135deg,#fbecd3,#f4d6a8)'},
  {cat:'Bakes',n:'Fudge Brownies',d:'Dense, gooey and deeply chocolatey.',p:'$24 / 9',e:'🍫',bg:'linear-gradient(135deg,#efe1da,#dcc3b7)'},
  {cat:'Bakes',n:'Cookie Platter',d:'Mixed cookies for parties and favours.',p:'$30 / 20',e:'🍪',bg:'linear-gradient(135deg,#f8eddc,#eed9b8)'},
  {cat:'Bakes',n:'Fruit Tartlets',d:'Vanilla custard with glazed seasonal fruit.',p:'$28 / 8',e:'🥧',bg:'linear-gradient(135deg,#fff3d6,#fde3a7)'},
  {cat:'Wedding',n:'Dessert Table',d:'A styled spread of cupcakes, macarons and treats.',p:'from $8 / guest',e:'🍰',bg:'linear-gradient(135deg,#fdeef0,#f7d7dd)'}
];
const TASKS={
  Wedding:{'12+ months':['Set the overall budget','Draft the guest list','Book the venue','Choose the wedding party'],
    '9–6 months':['Book photographer & videographer','Choose outfit / dress','Book the caterer','Book a cake tasting 🎂','Send save-the-dates'],
    '5–3 months':['Order the wedding cake','Book the florist','Order invitations','Book hair & makeup','Plan the honeymoon'],
    '2–1 months':['Send invitations','Final outfit fitting','Confirm cake design & delivery','Create the seating plan','Buy the rings'],
    'Final week':['Confirm every vendor','Prepare payments & tips','Rehearsal','Relax & enjoy 💕']},
  Birthday:{'4+ weeks':['Pick a theme','Set the budget','Book the venue','Make the guest list'],
    '2–3 weeks':['Send invitations','Order the birthday cake 🎂','Plan games / entertainment','Plan the menu'],
    'Final week':['Buy decorations','Confirm RSVPs','Prepare party favours'],
    'Day before':['Decorate the space','Collect the cake','Charge the camera 📸']},
  _default:{'2+ months':['Set the budget','Book the venue','Make the guest list','Choose a colour theme'],
    '1 month':['Send invitations','Order cake & desserts 🎂','Book entertainment','Plan the menu'],
    'Final week':['Confirm RSVPs','Buy decorations','Confirm vendors'],
    'On the day':['Set up & decorate','Collect / receive cake','Enjoy! 🎉']}
};
const BUDGET_CATS=[['Venue',30,'#d9718b'],['Food & drinks',25,'#e9a38f'],['Cake & desserts',8,'#c9a35c'],['Decor & flowers',10,'#b8d8c6'],['Photography',10,'#a9c9e8'],['Attire & beauty',8,'#c9b2dd'],['Entertainment',5,'#7fa48f'],['Extras',4,'#9a8589']];

/* =============== STATE =============== */
const S=Object.assign({design:{...BASE},designs:[],plan:{type:'Wedding',names:'',date:'',guests:80,budget:10000,alloc:Object.fromEntries(BUDGET_CATS.map(c=>[c[0],c[1]])),tasks:{},palette:null},sel:[]},
  JSON.parse(localStorage.getItem('crumbCouture')||'{}'));
const persist=()=>localStorage.setItem('crumbCouture',JSON.stringify(S));

/* =============== CAKE RENDERER =============== */
let uidN=0;
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const lum=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return(.299*r+.587*g+.114*b)/255};
function flower(x,y,s,col){
  let o=`<g transform="translate(${x} ${y}) scale(${s})">`;
  o+=`<ellipse cx="-13" cy="6" rx="10" ry="4.5" fill="#7fa48f" transform="rotate(-25 -13 6)"/><ellipse cx="13" cy="7" rx="10" ry="4.5" fill="#6c9580" transform="rotate(25 13 7)"/>`;
  for(let i=0;i<5;i++){const a=i*72*Math.PI/180;o+=`<circle cx="${Math.cos(a)*6.5}" cy="${Math.sin(a)*6.5}" r="6.8" fill="${col}" stroke="${mix(col,'#000000',.08)}" stroke-width=".6"/>`}
  return o+`<circle r="4.2" fill="#f3c969"/><circle r="1.8" cx="-1" cy="-1" fill="#fff3c4"/></g>`;
}
function cakeSVG(st,anim=false){
  const id='c'+(++uidN),r=rng(11),n=st.tiers,sizes=SIZES[n],h=n<=2?92:n===3?80:n===4?66:56;
  const fl=FLAVORS[st.flavor]||FLAVORS.vanilla,fc=st.frost,light=mix(fc,'#ffffff',.35),deco=new Set(st.deco||[]),cx=200,sq=st.shape==='square';
  const petal=lum(fc)>.8?'#f4a6b7':'#fffaf3',choc='#4a2a1c';
  let s=`<defs><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c1"/><stop offset=".5" stop-color="#d4a94f"/><stop offset="1" stop-color="#a77b2c"/></linearGradient></defs>`;
  // stand
  s+=`<path d="M170 392 L160 420 L240 420 L230 392Z" fill="#e8d9cc"/><ellipse cx="200" cy="420" rx="52" ry="7" fill="#dccbbd"/>
      <ellipse cx="200" cy="388" rx="178" ry="17" fill="#e9ddd2"/><ellipse cx="200" cy="384" rx="178" ry="17" fill="#f7efe8"/>`;
  let yb=380,top=null;
  for(let i=0;i<n;i++){
    const w=sizes[i]*20,rx=w/2,ry=sq?Math.max(6,rx*.1):Math.max(6,rx*.13),yt=yb-h,L=cx-rx,R=cx+rx;
    const edge=(x,y)=>sq?y:y+ry*Math.sqrt(Math.max(0,1-((x-cx)/rx)**2));
    const body=sq?`M${L} ${yt}L${L} ${yb}L${R} ${yb}L${R} ${yt}Z`:`M${L} ${yt}L${L} ${yb}A${rx} ${ry} 0 0 0 ${R} ${yb}L${R} ${yt}Z`;
    let g=`<g class="${anim?'drop':''}" style="animation-delay:${(n-1-i)*.1}s">`;
    g+=`<path d="${body}" fill="${st.finish==='naked'?fl.c:fc}"/>`;
    if(st.finish==='naked'){
      g+=`<path d="${body}" fill="${fc}" opacity=".38"/>`;
      [1,2].forEach(k=>{const y=yt+h*k/3;g+=sq?`<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="${fc}" stroke-width="6"/>`:`<path d="M${L} ${y}A${rx} ${ry} 0 0 0 ${R} ${y}" stroke="${fc}" stroke-width="6" fill="none"/>`});
    }
    if(st.finish==='ruffle'){
      for(let k=0;k<3;k++){const y=yt+h*(k+.62)/3;let d='';for(let x=L+2;x<R-2;x+=14){const ye=edge(x,y)-(sq?0:ry);d+=`M${x} ${ye}q7 ${10} 14 0`}g+=`<path d="${d}" stroke="${light}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`}
    }
    g+=`<path d="${body}" fill="url(#${id}s)"/>`;
    // top
    g+=sq?`<polygon points="${L},${yt} ${R},${yt} ${R-ry*1.2},${yt-ry*1.4} ${L+ry*1.2},${yt-ry*1.4}" fill="${st.finish==='naked'?fc:light}"/>`
         :`<ellipse cx="${cx}" cy="${yt}" rx="${rx}" ry="${ry}" fill="${st.finish==='naked'?fc:light}"/>`;
    if(st.finish==='drip'){
      let d=sq?`M${L} ${yt-ry*1.4}L${L} ${yt}`:`M${L} ${yt}`;
      for(let x=L;x<R-4;x+=16){const len=6+r()*h*.42,x2=Math.min(x+16,R);d+=`L${x+3} ${edge(x+3,yt)+len}a5 5 0 0 0 10 0L${x2} ${edge(x2,yt)}`}
      d+=sq?`L${R} ${yt}L${R} ${yt-ry*1.4}Z`:`L${R} ${yt}A${rx} ${ry} 0 0 0 ${L} ${yt}Z`;
      g+=`<path d="${d}" fill="${choc}"/><ellipse cx="${cx-rx*.35}" cy="${yt-ry*.2}" rx="${rx*.25}" ry="${ry*.3}" fill="#fff" opacity=".18"/>`;
    }
    if(deco.has('sprinkles')){const cols=['#f25f8b','#ffd166','#06d6a0','#4cc9f0','#9b5de5','#fff'];
      for(let k=0;k<w/5;k++){const x=L+8+r()*(w-16),y=yt+ry+8+r()*(h-ry-12);g+=`<rect x="${x}" y="${y}" width="7" height="2.6" rx="1.3" fill="${cols[k%6]}" transform="rotate(${r()*180} ${x} ${y})"/>`}}
    if(deco.has('gold')){for(let k=0;k<4;k++){const x=L+12+r()*w*.45,y=yt+ry+10+r()*(h-ry-24);g+=`<polygon points="${x},${y} ${x+9+r()*8},${y+3} ${x+12},${y+12+r()*6} ${x+2},${y+10}" fill="url(#${id}g)" opacity=".95"/>`}}
    if(deco.has('pearls')){for(let x=L+6;x<=R-6;x+=11)g+=`<circle cx="${x}" cy="${edge(x,yb)-4}" r="4.3" fill="#fffdf8" stroke="#e0d4c4" stroke-width=".8"/><circle cx="${x-1.3}" cy="${edge(x,yb)-5.5}" r="1.3" fill="#fff"/>`}
    if(deco.has('flowers')){const side=i%2?-1:1;g+=flower(cx+side*rx*.62,yt+h*.42,.95+(w/320)*.4,petal)+flower(cx+side*rx*.38,yt+h*.72,.7,mix(petal,'#d9718b',.25))}
    g+='</g>';s+=g;top={yt,rx,ry};yb=sq?yt-ry*.7:yt;
  }
  // top decorations
  const T=top;let ty=T.yt;
  if(deco.has('berries')){for(let k=0;k<7;k++){const x=cx+(r()-.5)*T.rx*1.3,y=T.yt-r()*T.ry*.6;const red=k%3!==2;
    s+=red?`<path d="M${x-7} ${y-4}Q${x} ${y-10} ${x+7} ${y-4}Q${x+5} ${y+8} ${x} ${y+9}Q${x-5} ${y+8} ${x-7} ${y-4}Z" fill="#d7263d"/><path d="M${x-4} ${y-6}l4 -4 4 4" stroke="#3f8f4f" stroke-width="2.2" fill="none"/>`
          :`<circle cx="${x}" cy="${y}" r="5.5" fill="#3a4f9c"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.4" fill="#8ea2e0"/>`}ty-=10}
  if(deco.has('macarons')){const cols=['#f4b6c2','#b8d8c6','#c9b2dd'];
    cols.forEach((c,k)=>{const y=T.yt-8-k*11;s+=`<rect x="${cx-15}" y="${y-5}" width="30" height="5" rx="2.5" fill="${c}"/><rect x="${cx-13}" y="${y}" width="26" height="3" fill="#fff8ef"/><rect x="${cx-15}" y="${y+3}" width="30" height="5" rx="2.5" fill="${c}"/>`});
    [[-150,380],[150,380],[-120,394],[120,394]].forEach(([dx,y],k)=>{const c=cols[k%3];s+=`<rect x="${cx+dx-14}" y="${y-6}" width="28" height="6" rx="3" fill="${c}"/><rect x="${cx+dx-12}" y="${y}" width="24" height="3" fill="#fff8ef"/><rect x="${cx+dx-14}" y="${y+3}" width="28" height="6" rx="3" fill="${c}"/>`});ty-=34}
  if(deco.has('candles')){const m=Math.min(5,Math.max(1,Math.round(T.rx/22)));for(let k=0;k<m;k++){const x=cx+(k-(m-1)/2)*Math.min(20,T.rx*1.4/m),y=T.yt-2;
    s+=`<rect x="${x-3}" y="${y-30}" width="6" height="30" rx="2" fill="${['#f4b6c2','#a9c9e8','#f3e1a6','#b8d8c6','#c9b2dd'][k%5]}"/><line x1="${x}" x2="${x}" y1="${y-30}" y2="${y-34}" stroke="#333"/>
       <ellipse class="flame" cx="${x}" cy="${y-40}" rx="4" ry="7.5" fill="#ffb627"/><ellipse class="flame" cx="${x}" cy="${y-38.5}" rx="2" ry="4" fill="#fff3b0"/>`}ty=Math.min(ty,T.yt-50)}
  if(st.topper){const tyy=ty-26;s+=`<line x1="${cx-30}" x2="${cx-24}" y1="${tyy+6}" y2="${T.yt}" stroke="#c9a35c" stroke-width="2"/><line x1="${cx+30}" x2="${cx+24}" y1="${tyy+6}" y2="${T.yt}" stroke="#c9a35c" stroke-width="2"/>
    <text x="${cx}" y="${tyy}" text-anchor="middle" font-family="Great Vibes, Brush Script MT, cursive" font-size="34" fill="url(#${id}g)" stroke="#a77b2c" stroke-width=".4">${esc(st.topper)}</text>`}
  return`<svg viewBox="0 ${st.topper?-10:20} 400 ${st.topper?440:410}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}

/* =============== PRICING =============== */
function calc(st){
  const sizes=SIZES[st.tiers],mult=st.shape==='square'?1.27:1;
  const serves=Math.round(sizes.reduce((a,d)=>a+.4*d*d,0)*mult);
  const fl=FLAVORS[st.flavor];let price=serves*fl.r,parts=[`${serves} × ${CUR}${fl.r.toFixed(2)} sponge`];
  const fin=FINISHES[st.finish].p;if(fin){price+=fin;parts.push(`${st.finish} ${fin>0?'+':'−'}${CUR}${Math.abs(fin)}`)}
  (st.deco||[]).forEach(d=>{price+=DECOS[d].p});if(st.deco?.length)parts.push(`decor +${CUR}${st.deco.reduce((a,d)=>a+DECOS[d].p,0)}`);
  if(st.tiers>1){price+=25*(st.tiers-1);parts.push(`structure +${CUR}${25*(st.tiers-1)}`)}
  if(st.topper){price+=15;parts.push(`topper +${CUR}15`)}
  return{serves,price:Math.round(price),parts};
}
function servesFor(n,shape='round'){return calc({...BASE,tiers:n,shape,deco:[],topper:''}).serves}

/* =============== STUDIO =============== */
const D=S.design;
function opt(container,items,isOn,onClick){
  $(container).innerHTML='';items.forEach(([val,label])=>{const b=document.createElement('button');b.className='opt'+(isOn(val)?' on':'');b.innerHTML=label;b.onclick=()=>onClick(val);$(container).appendChild(b)});
}
function renderControls(){
  opt('#oOcc',OCCASIONS.map(o=>[o,o]),v=>D.occ===v,v=>{D.occ=v;if(v==='Birthday'&&!D.deco.includes('candles'))D.deco.push('candles');update()});
  $('#oTiers').innerHTML=[1,2,3,4,5].map(t=>`<button class="${D.tiers===t?'on':''}" data-t="${t}">${t}</button>`).join('');
  $$('#oTiers button').forEach(b=>b.onclick=()=>{D.tiers=+b.dataset.t;update(true)});
  opt('#oShape',[['round','◯ Round'],['square','▢ Square']],v=>D.shape===v,v=>{D.shape=v;update(true)});
  opt('#oFlavor',Object.entries(FLAVORS).map(([k,f])=>[k,`<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${f.c};margin-right:6px;vertical-align:-1px;box-shadow:0 0 0 1px #0002"></span>${f.n}`]),v=>D.flavor===v,v=>{D.flavor=v;update()});
  $('#oFrost').innerHTML=FROSTS.map(c=>`<button class="sw${D.frost===c?' on':''}" style="background:${c}" data-c="${c}" title="${c}"></button>`).join('')+
    `<label class="sw sw-custom${FROSTS.includes(D.frost)?'':' on'}" title="Custom colour"><input type="color" id="customFrost" value="${D.frost}"></label>`;
  $$('#oFrost [data-c]').forEach(b=>b.onclick=()=>{D.frost=b.dataset.c;update()});
  $('#customFrost').oninput=e=>{D.frost=e.target.value;update(false,true)};
  const pal=PALETTES.find(p=>p.n===S.plan.palette);
  $('#oPalette').innerHTML=pal?`<small style="color:var(--muted);width:100%">From your mood board · ${pal.n}</small>`+pal.c.map(c=>`<button class="sw${D.frost===c?' on':''}" style="background:${c}" data-c="${c}"></button>`).join(''):'';
  $$('#oPalette [data-c]').forEach(b=>b.onclick=()=>{D.frost=b.dataset.c;update()});
  opt('#oFinish',Object.entries(FINISHES).map(([k,f])=>[k,f.n+(f.p?` <small style="opacity:.6">${f.p>0?'+':'−'}${CUR}${Math.abs(f.p)}</small>`:'')]),v=>D.finish===v,v=>{D.finish=v;update()});
  opt('#oDeco',Object.entries(DECOS).map(([k,d])=>[k,`${d.i} ${d.n} <small style="opacity:.6">+${CUR}${d.p}</small>`]),v=>D.deco.includes(v),v=>{const i=D.deco.indexOf(v);i<0?D.deco.push(v):D.deco.splice(i,1);update()});
  $('#oTopper').value=D.topper;$('#oGuests').value=D.guests;
}
function update(anim=false,skipControls=false){
  $('#preview').innerHTML=cakeSVG(D,anim);
  const c=calc(D);
  animateNum($('#price'),c.price,CUR);animateNum($('#serves'),c.serves,'');
  $('#breakdown').textContent=c.parts.join(' · ');
  $('#bgTxt').textContent=D.occ==='Wedding'?'Forever':D.occ==='Birthday'?'Celebrate':D.occ==='Baby Shower'?'Hello baby':'Sweet';
  const g=+D.guests||0,sn=$('#serveNote');
  if(!g)sn.textContent='';
  else if(c.serves>=g){sn.className='servenote ok';sn.textContent=`✓ Perfect — this cake serves about ${c.serves}, enough for ${g} guests${c.serves>g*1.6?' (with plenty left over!)':''}.`}
  else{let need=[1,2,3,4,5].find(t=>servesFor(t,D.shape)>=g);sn.className='servenote';
    sn.textContent=need?`This serves ~${c.serves}. For ${g} guests try ${need} tiers, or add a dessert table.`:`For ${g} guests, pair a 5-tier cake with cupcakes or a cutting cake.`}
  if(!skipControls)renderControls();persist();
}
function animateNum(el,to,prefix){const from=+(el.dataset.v||0);el.dataset.v=to;const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/500),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=prefix+v.toLocaleString();if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
$('#oTopper').oninput=e=>{D.topper=e.target.value;update(false,true)};
$('#oGuests').oninput=e=>{D.guests=+e.target.value;update(false,true)};
$('#surprise').onclick=()=>{const pk=a=>a[Math.floor(Math.random()*a.length)];
  Object.assign(D,{tiers:1+Math.floor(Math.random()*5),shape:Math.random()<.75?'round':'square',flavor:pk(Object.keys(FLAVORS)),frost:pk(FROSTS),finish:pk(Object.keys(FINISHES)),
    deco:Object.keys(DECOS).filter(()=>Math.random()<.35)});update(true);burst(innerWidth*.3,innerHeight*.5,60)};
$('#saveDesign').onclick=e=>{const c=calc(D);S.designs.unshift({...JSON.parse(JSON.stringify(D)),id:Date.now(),name:`${D.occ} cake #${S.designs.length+1}`,price:c.price,serves:c.serves});
  S.sel.push(S.designs[0].id);persist();renderSaved();burst(e.clientX,e.clientY,120);toast('♥ Saved to your designs — find them in “Get a quote”')};
function loadDesign(st,anim=true){Object.assign(D,{...BASE,...JSON.parse(JSON.stringify(st)),deco:[...(st.deco||[])]});update(anim);document.querySelector('#studio').scrollIntoView({behavior:'smooth'})}

/* =============== GALLERY =============== */
const cats=['All','Cakes','Bakes','Wedding'];
$('#filters').innerHTML=cats.map(c=>`<button class="${c==='All'?'on':''}" data-c="${c}">${c}</button>`).join('');
$('#gallery').innerHTML=GALLERY.map((g,i)=>`<div class="item reveal" data-cat="${g.cat}" style="transition-delay:${(i%4)*.08}s"><div class="inner"><div class="glare"></div>
  <div class="pic" style="background:${g.bg}"><span class="lbl">${g.cat}</span>${g.cake?cakeSVG({...BASE,deco:[],topper:'',...g.cake}):`<span class="em">${g.e}</span>`}</div>
  <div class="info"><h3>${g.n}</h3><p>${g.d}</p><div class="foot"><span class="price">${g.p}</span>${g.cake?`<button class="btn primary sm" data-g="${i}">✦ Customise</button>`:`<button class="btn ghost sm" data-add="${i}">Add to quote</button>`}</div></div></div></div>`).join('');
$$('#filters button').forEach(b=>b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.item').forEach(it=>{const show=b.dataset.c==='All'||it.dataset.cat===b.dataset.c;it.classList.toggle('hide',!show);if(show){it.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>it.classList.add('in')))}})});
$$('[data-g]').forEach(b=>b.onclick=()=>{const g=GALLERY[b.dataset.g];loadDesign({...BASE,deco:[],topper:'',...g.cake,guests:D.guests});toast(`Loaded “${g.n}” — make it yours!`)});
$$('[data-add]').forEach(b=>b.onclick=e=>{const g=GALLERY[b.dataset.add];S.extras=S.extras||[];if(!S.extras.includes(g.n))S.extras.push(g.n);persist();renderSaved();burst(e.clientX,e.clientY,50);toast(`🧁 ${g.n} added to your quote`)});
// 3D tilt
$$('.item').forEach(it=>{const inner=it.querySelector('.inner');
  it.addEventListener('mousemove',e=>{const r=it.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    inner.style.transform=`rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*14}deg)`;inner.style.setProperty('--gx',x*100+'%');inner.style.setProperty('--gy',y*100+'%')});
  it.addEventListener('mouseleave',()=>inner.style.transform='')});

/* =============== PLANNER =============== */
const P=S.plan;
$('#pType').innerHTML=OCCASIONS.filter(o=>o!=='Just Because').map(o=>`<option>${o}</option>`).join('');
$('#qType').innerHTML=$('#pType').innerHTML;
function tasksFor(type){if(!P.tasks[type]){const tpl=TASKS[type]||TASKS._default;P.tasks[type]=Object.entries(tpl).flatMap(([g,arr])=>arr.map(t=>({t,g,done:false})))}return P.tasks[type]}
function renderProfile(){
  $('#pType').value=P.type;$('#pNames').value=P.names;$('#pDate').value=P.date;$('#pGuests').value=P.guests;$('#pBudget').value=P.budget;
  const nm=P.names.trim();$('#eventTitle').textContent=nm?`${nm}'s ${P.type}`:`Your ${P.type}`;
  $('#qDate').value=$('#qDate').value||P.date;$('#qType').value=P.type;if(!$('#qGuests').value)$('#qGuests').value=P.guests;
}
['pType','pNames','pDate','pGuests','pBudget'].forEach(id=>$('#'+id).addEventListener('input',e=>{
  const k={pType:'type',pNames:'names',pDate:'date',pGuests:'guests',pBudget:'budget'}[id];
  P[k]=['guests','budget'].includes(k)?+e.target.value:e.target.value;
  if(k==='date')$('#qDate').value=P.date;if(k==='guests')$('#qGuests').value=P.guests;
  persist();renderProfile();renderBudget();renderTasks();renderCalc();
}));
$$('#ptabs button').forEach(b=>b.onclick=()=>{$$('#ptabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.ppanel').forEach(p=>p.classList.toggle('on',p.id==='pp-'+b.dataset.p))});
// countdown
$('#countdown').innerHTML=['Days','Hours','Minutes','Seconds'].map(u=>`<div class="cd"><b>0</b><span>${u}</span></div>`).join('');
function tickCountdown(){
  const els=$$('.cd b');
  if(!P.date){els.forEach(e=>e.textContent='–');$('#cdNote').textContent='Pick your event date above to start the countdown.';return}
  let diff=new Date(P.date+'T00:00:00')-new Date();
  if(diff<=0){els.forEach(e=>e.textContent='0');$('#cdNote').textContent='🎉 It’s celebration time!';return}
  const v=[Math.floor(diff/864e5),Math.floor(diff/36e5)%24,Math.floor(diff/6e4)%60,Math.floor(diff/1e3)%60];
  els.forEach((e,i)=>{if(e.textContent!=String(v[i])){e.textContent=v[i];e.classList.remove('tick');void e.offsetWidth;e.classList.add('tick')}});
  $('#cdNote').textContent=`Until ${new Date(P.date+'T00:00:00').toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}`+(v[0]>90?' — perfect time to book your cake tasting.':v[0]>30?' — time to finalise your cake design!':' — the countdown is on! ✨');
}
setInterval(tickCountdown,1000);
// budget
function renderBudget(){
  const tot=P.budget||0,sum=BUDGET_CATS.reduce((a,c)=>a+(P.alloc[c[0]]||0),0);
  $('#brows').innerHTML=BUDGET_CATS.map(([n,,col])=>{const p=P.alloc[n]||0;return`<div class="brow"><i style="background:${col}"></i><span>${n}</span><input type="range" min="0" max="60" value="${p}" data-b="${n}"><span>${p}%</span><b>${CUR}${Math.round(tot*p/100).toLocaleString()}</b></div>`}).join('');
  $$('[data-b]').forEach(i=>i.oninput=()=>{P.alloc[i.dataset.b]=+i.value;persist();renderBudget()});
  let acc=0;const stops=BUDGET_CATS.map(([n,,col])=>{const p=(P.alloc[n]||0)/(sum||1)*100,s=`${col} ${acc}% ${acc+p}%`;acc+=p;return s});
  $('#donut').style.background=`conic-gradient(${stops.join(',')})`;
  $('#dTotal').textContent=CUR+tot.toLocaleString();$('#dPer').textContent=P.guests?`≈ ${CUR}${Math.round(tot/P.guests).toLocaleString()} per guest`:'';
  $('#bSum').innerHTML=sum===100?'<span class="okc">✓ Allocated 100%</span>':`<span class="warn">Allocated ${sum}% — ${sum>100?'over':'under'} by ${Math.abs(100-sum)}%</span>`;
}
$('#bBalance').onclick=()=>{const sum=BUDGET_CATS.reduce((a,c)=>a+(P.alloc[c[0]]||0),0)||1;let run=0;
  BUDGET_CATS.forEach(([n],i)=>{if(i===BUDGET_CATS.length-1)P.alloc[n]=100-run;else{P.alloc[n]=Math.round((P.alloc[n]||0)/sum*100);run+=P.alloc[n]}});persist();renderBudget()};
// tasks
function renderTasks(){
  const list=tasksFor(P.type),groups=[...new Set(list.map(t=>t.g))],done=list.filter(t=>t.done).length;
  $('#tProg').textContent=`${done} of ${list.length} done`;$('#tBar').style.width=(list.length?done/list.length*100:0)+'%';
  $('#newTaskGroup').innerHTML=groups.map(g=>`<option>${g}</option>`).join('');
  $('#tasks').innerHTML=groups.map(g=>`<div class="tgroup"><h4>${g}</h4>${list.map((t,i)=>t.g!==g?'':`<label class="task${t.done?' done':''}"><input type="checkbox" data-t="${i}" ${t.done?'checked':''}><span>${esc(t.t)}</span><button type="button" data-del="${i}" title="Remove">✕</button></label>`).join('')}</div>`).join('');
  $$('[data-t]').forEach(c=>c.onchange=e=>{list[c.dataset.t].done=c.checked;persist();renderTasks();if(c.checked){const r=c.getBoundingClientRect();burst(r.left,r.top,25)}
    if(list.every(t=>t.done)){burst(innerWidth/2,innerHeight/3,200);toast('🎉 Everything is done — enjoy your celebration!')}});
  $$('[data-del]').forEach(b=>b.onclick=e=>{e.preventDefault();list.splice(+b.dataset.del,1);persist();renderTasks()});
}
$('#addTask').onclick=()=>{const v=$('#newTask').value.trim();if(!v)return;tasksFor(P.type).push({t:v,g:$('#newTaskGroup').value,done:false});$('#newTask').value='';persist();renderTasks()};
$('#newTask').onkeydown=e=>{if(e.key==='Enter')$('#addTask').click()};
// dessert calc
let dMode='cake';
$$('#dMode .opt').forEach(b=>b.onclick=()=>{dMode=b.dataset.m;$$('#dMode .opt').forEach(x=>x.classList.toggle('on',x===b));renderCalc()});
function recTiers(){const g=P.guests||0,need=dMode==='table'?g*.65:g;return[1,2,3,4,5].find(t=>servesFor(t)>=need)||5}
function renderCalc(){
  const g=P.guests||0,t=recTiers(),items=[[t,`cake tier${t>1?'s':''} (serves ~${servesFor(t)})`]];
  if(dMode==='table')items.push([Math.ceil(g*.5),'cupcakes'],[Math.ceil(g*1.5),'macarons'],[Math.ceil(g*.75),'cookies'],[Math.ceil(g*.4),'brownie bites']);
  else if(servesFor(5)<g)items.push([Math.ceil((g-servesFor(5))/12),'kitchen cutting cakes (extra portions)']);
  $('#calc').innerHTML=items.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')+`<div><b>${g}</b><span>guests planned</span></div>`;
}
$('#useCalc').onclick=()=>{D.tiers=recTiers();D.guests=P.guests;D.occ=OCCASIONS.includes(P.type)?P.type:D.occ;update(true);$('#studio').scrollIntoView({behavior:'smooth'})};
// mood
function renderPalettes(){
  $('#palettes').innerHTML=PALETTES.map(p=>`<button class="pal${P.palette===p.n?' on':''}" data-pal="${p.n}"><div class="cols">${p.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div><b>${p.n}</b><small>${p.d}</small></button>`).join('');
  $$('[data-pal]').forEach(b=>b.onclick=e=>{P.palette=b.dataset.pal;applyPalette();persist();renderPalettes();renderControls();burst(e.clientX,e.clientY,40);toast('🎨 Palette added to the cake studio swatches')});
}
function applyPalette(){const p=PALETTES.find(x=>x.n===P.palette);if(!p)return;const main=p.c.slice().sort((a,b)=>lum(a)-lum(b))[1];document.documentElement.style.setProperty('--theme',lum(main)>.75?'#d9718b':main)}

/* =============== SAVED + QUOTE =============== */
function renderSaved(){
  const ex=S.extras||[];
  $('#saved').innerHTML=(S.designs.length||ex.length)?S.designs.map(d=>`<div class="sv${S.sel.includes(d.id)?' sel':''}"><button class="x" data-rm="${d.id}" title="Delete">✕</button>${cakeSVG(d)}
     <b>${esc(d.name)}</b><small>${CUR}${d.price} · serves ${d.serves}</small>
     <div class="acts"><button class="btn sm ${S.sel.includes(d.id)?'primary':'ghost'}" data-sel="${d.id}">${S.sel.includes(d.id)?'✓ In quote':'Add'}</button><button class="btn ghost sm" data-ed="${d.id}">Edit</button></div></div>`).join('')
     +ex.map(n=>`<div class="sv sel"><button class="x" data-rx="${esc(n)}">✕</button><div style="font-size:3.4rem;height:130px;display:flex;align-items:center;justify-content:center">${GALLERY.find(g=>g.n===n)?.e||'🍰'}</div><b>${esc(n)}</b><small>${GALLERY.find(g=>g.n===n)?.p||''}</small></div>`).join('')
    :'<p style="color:var(--muted)">No designs yet — create one in the <a href="#studio" style="color:var(--rose)">cake studio</a> and press “Save design”.</p>';
  $$('[data-rm]').forEach(b=>b.onclick=()=>{const id=+b.dataset.rm;S.designs=S.designs.filter(d=>d.id!==id);S.sel=S.sel.filter(x=>x!==id);persist();renderSaved()});
  $$('[data-sel]').forEach(b=>b.onclick=()=>{const id=+b.dataset.sel,i=S.sel.indexOf(id);i<0?S.sel.push(id):S.sel.splice(i,1);persist();renderSaved()});
  $$('[data-ed]').forEach(b=>b.onclick=()=>loadDesign(S.designs.find(d=>d.id===+b.dataset.ed)));
  $$('[data-rx]').forEach(b=>b.onclick=()=>{S.extras=ex.filter(n=>n!==b.dataset.rx);persist();renderSaved()});
}
$('#qform').onsubmit=e=>{
  e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
  const ds=S.designs.filter(d=>S.sel.includes(d.id)),ex=S.extras||[];
  const lines=[`QUOTE REQUEST — Crumb & Couture`,``,`Name: ${f.name}`,`Email: ${f.email}`,f.phone?`Phone: ${f.phone}`:'',`Event: ${f.type}${f.date?' on '+f.date:''}`,`Guests: ${f.guests||'—'}`,`Delivery: ${f.delivery}`,``,
    `CAKES (${ds.length}):`,...(ds.length?ds.map((d,i)=>`${i+1}. ${d.name} — ${d.tiers} tier ${d.shape}, ${FLAVORS[d.flavor].n}, ${FINISHES[d.finish].n} finish, frosting ${d.frost}${d.deco.length?', '+d.deco.map(x=>DECOS[x].n).join(', '):''}${d.topper?`, topper “${d.topper}”`:''} · serves ~${d.serves} · est. ${CUR}${d.price}`):['(none selected)']),
    ex.length?``:'',ex.length?`BAKES: ${ex.join(', ')}`:'',``,f.notes?`Notes: ${f.notes}`:'',``,`Estimated cake total: ${CUR}${ds.reduce((a,d)=>a+d.price,0)}`].filter((l,i,a)=>l!==''||a[i-1]!=='');
  const txt=lines.join('\n');
  $('#modalBox').innerHTML=`<h2 style="font-family:var(--serif)">Your request is ready 💌</h2><p style="color:var(--muted);margin-top:6px;font-size:.9rem">Here’s a summary of your request. Copy it to send by email or message, or print it for your records.</p><pre>${esc(txt)}</pre>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary sm" id="mCopy">📋 Copy summary</button><button class="btn ghost sm" id="mPrint">🖨 Print</button><button class="btn ghost sm" id="mClose">Close</button></div>`;
  $('#modal').classList.add('open');burst(innerWidth/2,innerHeight/2,180);
  $('#mCopy').onclick=()=>navigator.clipboard.writeText(txt).then(()=>toast('Copied to clipboard ✓'),()=>toast('Select the text and copy it manually'));
  $('#mPrint').onclick=()=>{const w=open('','_blank');w.document.write(`<pre style="font-family:sans-serif;white-space:pre-wrap">${esc(txt)}</pre>`);w.document.close();w.print()};
  $('#mClose').onclick=()=>$('#modal').classList.remove('open');
};
$('#modal').onclick=e=>{if(e.target.id==='modal')$('#modal').classList.remove('open')};

/* =============== EFFECTS =============== */
// typing
(function(){const words=['weddings.','birthdays.','baby showers.','anniversaries.','just because.'];let w=0,c=0,del=false;const el=$('#typed');
  (function loop(){const word=words[w];el.textContent=word.slice(0,c);if(!del&&c===word.length){del=true;return setTimeout(loop,1600)}
    if(del&&c===0){del=false;w=(w+1)%words.length}c+=del?-1:1;setTimeout(loop,del?45:95)})()})();
// marquee
$('#mq').innerHTML=Array(2).fill(['Wedding cakes','✦','Birthday cakes','✦','Cupcakes','✦','Macarons','✦','Dessert tables','✦','Custom toppers','✦','Celebration planning','✦']).flat().map(t=>`<span>${t}</span>`).join('');
// hero cake
$('#heroCake').innerHTML=cakeSVG({...BASE,tiers:3,frost:'#fffaf3',deco:['flowers','pearls','gold'],finish:'smooth',topper:''});
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
$$('[data-count]').forEach(el=>{const to=+el.dataset.count,t0=performance.now()+400;const st=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1600));el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString()+(el.dataset.plus!==undefined&&k===1?'+':'');if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
// nav + progress
addEventListener('scroll',()=>{$('#nav').classList.toggle('scrolled',scrollY>40);$('#progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
// cursor + sparkles
(function(){if(matchMedia('(pointer:coarse)').matches)return;const cur=$('#cursor');let x=-100,y=-100,cx=x,cy=y,last=0;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;const now=performance.now();
    if(!reduce&&now-last>40){last=now;const s=document.createElement('span');s.className='spark';s.textContent=['✦','✧','·','❀'][Math.random()*4|0];
      s.style.left=x+'px';s.style.top=y+'px';s.style.color=['#c9a35c','#d9718b','#f4b6c2'][Math.random()*3|0];s.style.setProperty('--dx',(Math.random()-.5)*40+'px');s.style.setProperty('--dy',(Math.random()*30+10)+'px');
      document.body.appendChild(s);setTimeout(()=>s.remove(),900)}});
  (function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;cur.style.transform=`translate(${cx-17}px,${cy-17}px)`;requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,.item,label.sw')));
})();
// magnetic buttons + ripple
document.addEventListener('mousemove',e=>{const m=e.target.closest('.magnet');$$('.magnet').forEach(b=>{if(b!==m)b.style.transform=''});
  if(m){const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`}});
document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
  s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)});
// hero particles
(function(){const cv=$('#fx'),c=cv.getContext('2d');let W,H,ps=[],mx=-999,my=-999;const hero=$('#home');
  const size=()=>{W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight};size();addEventListener('resize',size);
  hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hero.addEventListener('mouseleave',()=>{mx=my=-999});
  const cols=['#f4b6c2','#d9718b','#e9c46a','#b8d8c6','#c9b2dd','#a9c9e8'];
  for(let i=0;i<(reduce?0:90);i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vy:.3+Math.random()*.7,vx:(Math.random()-.5)*.3,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.04,
    t:Math.random()<.2?'petal':Math.random()<.3?'dot':'sprinkle',col:cols[i%6],s:.7+Math.random()*.8});
  (function draw(){c.clearRect(0,0,W,H);
    ps.forEach(p=>{const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<120){p.x+=dx/d*3;p.y+=dy/d*3}
      p.y+=p.vy;p.x+=p.vx+Math.sin(p.y/60)*.3;p.r+=p.vr;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}
      c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(p.s,p.s);c.fillStyle=p.col;c.globalAlpha=.85;
      if(p.t==='sprinkle'){c.beginPath();c.roundRect?c.roundRect(-7,-2,14,4,2):c.rect(-7,-2,14,4);c.fill()}
      else if(p.t==='dot'){c.beginPath();c.arc(0,0,3.5,0,7);c.fill()}
      else{c.beginPath();c.ellipse(0,0,9,5,0,0,7);c.fill();c.globalAlpha=.4;c.fillStyle='#fff';c.beginPath();c.ellipse(-2,-1,4,2,0,0,7);c.fill()}
      c.restore()});
    requestAnimationFrame(draw)})();
})();
// confetti bursts
const cf=$('#confetti'),cc=cf.getContext('2d');let bits=[],cfRunning=false;
const cfSize=()=>{cf.width=innerWidth;cf.height=innerHeight};cfSize();addEventListener('resize',cfSize);
function burst(x,y,n=80){if(reduce)return;const cols=['#d9718b','#f4b6c2','#e9c46a','#c9a35c','#b8d8c6','#a9c9e8','#c9b2dd'];
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=3+Math.random()*7;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,r:Math.random()*6,vr:(Math.random()-.5)*.3,w:5+Math.random()*6,h:3+Math.random()*4,col:cols[i%7],life:1,heart:Math.random()<.15})}
  if(!cfRunning){cfRunning=true;requestAnimationFrame(cfLoop)}}
function cfLoop(){cc.clearRect(0,0,cf.width,cf.height);
  bits.forEach(b=>{b.vy+=.18;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;b.life-=.007;cc.save();cc.globalAlpha=Math.max(0,b.life);cc.translate(b.x,b.y);cc.rotate(b.r);cc.fillStyle=b.col;
    if(b.heart){cc.font='14px serif';cc.fillText('♥',-5,5)}else cc.fillRect(-b.w/2,-b.h/2,b.w,b.h);cc.restore()});
  bits=bits.filter(b=>b.life>0&&b.y<cf.height+40);if(bits.length)requestAnimationFrame(cfLoop);else{cfRunning=false;cc.clearRect(0,0,cf.width,cf.height)}}

/* =============== INIT =============== */
D.deco=D.deco||[];
renderControls();update();renderProfile();renderBudget();renderTasks();renderCalc();renderPalettes();applyPalette();renderSaved();tickCountdown();
