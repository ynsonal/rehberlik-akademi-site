document.addEventListener('DOMContentLoaded',()=>{
 const t=document.querySelector('.mobile-toggle'),n=document.querySelector('nav');
 if(t&&n)t.addEventListener('click',()=>{n.classList.toggle('open');t.setAttribute('aria-expanded',n.classList.contains('open')?'true':'false')});
 document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
 // Farkındalık testleri: yanıtlar yalnızca tarayıcıda hesaplanır, hiçbir yere gönderilmez.
 const q=document.getElementById('quiz'); if(!q||!window.QUIZ)return;
 const D=window.QUIZ, opts=["Hiç","Bazen","Sık sık","Neredeyse her zaman"]; let html='',n0=0;
 D.groups.forEach((g,gi)=>{html+=`<div class="qgroup"><h3>${g.name}</h3>`;g.items.forEach(it=>{n0++;html+=`<fieldset><legend>${n0}. ${it}</legend><div class="opts">`+opts.map((o,i)=>`<label><input type="radio" name="q${n0}" value="${i}" required>${o}</label>`).join('')+`</div></fieldset>`});html+='</div>'});
 q.querySelector('.items').innerHTML=html;
 const total=n0, prog=document.getElementById('prog');
 q.addEventListener('change',()=>{const a=q.querySelectorAll('input:checked').length;prog.textContent=a+' / '+total+' soru yanıtlandı'});
 q.addEventListener('submit',e=>{e.preventDefault();let idx=0,res=[],sum=0;
  D.groups.forEach(g=>{let s=0;g.items.forEach(()=>{idx++;s+=parseInt(q.querySelector('input[name=q'+idx+']:checked').value)});res.push({g,s,max:g.items.length*3});sum+=s});
  const max=total*3, level=D.levels.find(l=>sum<=l.upto), top=[...res].sort((a,b)=>b.s/b.max-a.s/a.max)[0];
  const low=[...res].sort((a,b)=>a.s/a.max-b.s/b.max)[0];
  const focus=D.mode==='high'?top:low;
  let h=`<h2>Sonucun</h2><p class="lead" style="margin-bottom:6px"><strong>${level.title}</strong> (${sum} / ${max})</p><p>${level.text}</p>`;
  h+=res.map(r=>`<div class="barrow"><b>${r.g.name}</b><div class="bar"><i style="width:${Math.round(r.s/r.max*100)}%"></i></div><span class="small">${r.s} / ${r.max}</span></div>`).join('');
  h+=`<h3 style="margin-top:26px">${D.mode==='high'?'En yüksek çıkan alan':'Geliştirmeye en açık alan'}: ${focus.g.name}</h3><ul>`+focus.g.tips.map(t=>`<li>${t}</li>`).join('')+`</ul>`;
  h+=`<div class="callout"><strong>Bu sonuç ne anlama gelmez?</strong><p>${D.disclaimer}</p></div><div class="btnrow"><a class="btn small" href="${D.link.href}">${D.link.text}</a><button type="button" class="btn small light" onclick="window.print()">Sonucu yazdır</button><a class="btn small light" href="iletisim.html#gorusme">Ön görüşme talep et</a></div>`;
  const r=document.getElementById('result');r.innerHTML=h;r.classList.add('show');r.scrollIntoView({behavior:'smooth',block:'start'});
 });
});

// 3B eğilme ve kaydırmalı kaynak rafı
document.addEventListener('DOMContentLoaded',()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!calm&&matchMedia('(hover: hover)').matches){
  document.querySelectorAll('.tilt,.card,.tile,.articlecard,.hero-art').forEach(el=>{
   el.classList.add('tilt');
   el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),m=el.matches('.shelf-cover,.hero-art')?14:6;
    el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*m+'deg');
    el.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*m+'deg')});
   el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
  });
 }
 const s=document.querySelector('.shelf'); if(!s)return;
 document.querySelectorAll('.shelf-nav button').forEach(b=>b.addEventListener('click',()=>s.scrollBy({left:b.dataset.dir*520,behavior:calm?'auto':'smooth'})));
 let x=null,start=0,moved=false;
 s.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x=e.clientX;start=s.scrollLeft;moved=false});
 addEventListener('pointermove',e=>{if(x===null)return;if(Math.abs(e.clientX-x)>5){moved=true;s.classList.add('drag');s.scrollLeft=start-(e.clientX-x)}});
 addEventListener('pointerup',()=>{x=null;s.classList.remove('drag')});
 s.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
});

// Tüm site: 3B kapak destesi, derinlikli arka plan, kaydırınca yükselen kartlar
document.addEventListener('DOMContentLoaded',()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const art=document.querySelector('.hero-art'), covers=[...document.querySelectorAll('.shelf-item')];
 if(art&&covers.length>2){
  const deck=document.createElement('div'); deck.className='deck';
  [covers[1],covers[4],covers[0]].filter(Boolean).forEach(c=>{const a=c.cloneNode(false),i=c.querySelector('img').cloneNode();i.loading='eager';i.alt=c.querySelector('strong').textContent;a.className='';a.append(i);deck.append(a)});
  // kapak resimleri yüklenemezse mevcut illüstrasyon kalır
  const test=new Image(); test.onload=()=>{art.className='deck-wrap';art.replaceChildren(deck)}; test.src=covers[0].querySelector('img').getAttribute('src');
  if(!calm)art.closest('.hero').addEventListener('pointermove',e=>{deck.style.setProperty('--ry',(e.clientX/innerWidth-.5)*28+'deg');deck.style.setProperty('--rx',(.5-e.clientY/innerHeight)*14+'deg')});
 }
 if(calm)return;
 document.querySelectorAll('.card,.tile,.articlecard').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')}));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rise','in'),700)}}),{threshold:.12});
 document.querySelectorAll('.card,.tile,.articlecard,.section-head').forEach(el=>{el.classList.add('rise');io.observe(el)});
 document.querySelectorAll('.hero,.pagehero,.dark').forEach(box=>{
  const c=document.createElement('canvas');c.className='depth';c.setAttribute('aria-hidden','true');box.prepend(c);
  const x=c.getContext('2d'),pts=Array.from({length:110},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));
  let mx=0,my=0,on=false,raf;
  const draw=()=>{const w=c.width=box.clientWidth,h=c.height=box.clientHeight;x.fillStyle='#d9a58e';
   pts.forEach(p=>{p.z-=.0012;if(p.z<=.05)p.z=1;const k=.45/p.z,px=w/2+(p.x+mx*.12)*w*k*.8,py=h/2+(p.y+my*.12)*h*k*.8;
    x.globalAlpha=Math.min(.8,(1-p.z));x.beginPath();x.arc(px,py,Math.min(3.5,k*1.4),0,7);x.fill()});
   if(on)raf=requestAnimationFrame(draw)};
  box.addEventListener('pointermove',e=>{mx=.5-e.clientX/innerWidth;my=.5-e.clientY/innerHeight});
  new IntersectionObserver(([e])=>{on=e.isIntersecting;cancelAnimationFrame(raf);if(on)draw()}).observe(box);
 });
});
