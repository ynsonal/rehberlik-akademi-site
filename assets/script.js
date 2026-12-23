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
  const ring=document.createElement('div'); ring.className='ring'; ring.tabIndex=0; ring.setAttribute('aria-label','Kaynak kapakları: sağa sola kaydırın');
  const items=covers.map(c=>{const a=c.cloneNode(false),i=c.querySelector('img').cloneNode();i.loading='eager';i.alt=c.querySelector('strong').textContent;a.className='';a.append(i);ring.append(a);return a});
  const nav=document.createElement('div'); nav.className='ring-nav';
  nav.innerHTML='<button type="button" aria-label="Önceki">‹</button><span></span><button type="button" aria-label="Sonraki">›</button>';
  let k=0,x=null,moved=false; const n=items.length;
  const show=()=>{items.forEach((a,i)=>{let d=((i-k)%n+n)%n;if(d>n/2)d-=n;const m=Math.abs(d);
    a.style.transform=`translateX(${d*48}%) translateZ(${-m*130}px) rotateY(${-d*24}deg)`;a.style.zIndex=10-m;a.style.opacity=m>2?0:1;a.style.pointerEvents=m>2?'none':'auto';a.tabIndex=d?-1:0});
   nav.querySelector('span').textContent=items[k].querySelector('img').alt};
  const go=d=>{k=(k+d+n)%n;show()};
  const [prev,next]=nav.querySelectorAll('button'); prev.onclick=()=>go(-1); next.onclick=()=>go(1);
  ring.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  ring.addEventListener('pointerdown',e=>{x=e.clientX;moved=false});
  addEventListener('pointermove',e=>{if(x!==null&&Math.abs(e.clientX-x)>60){go(e.clientX<x?1:-1);x=e.clientX;moved=true}});
  addEventListener('pointerup',()=>x=null); addEventListener('pointercancel',()=>x=null);
  ring.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const i=items.indexOf(a);if(moved||i!==k){e.preventDefault();if(!moved){k=i;show()}}});
  const test=new Image(); test.onload=()=>{art.className='ring-wrap';art.replaceChildren(ring,nav);show()}; test.src=items[0].querySelector('img').getAttribute('src');
 }
 // İç sayfalar: renkli ikonlar, sayfa süsü, Instagram
 const IG='https://www.instagram.com/rehberlikakademii/';
 const icons=[[/kaygı|sakin|nefes|öfke/i,'🌿'],[/veli|aile|ebeveyn|ergen/i,'🏡'],[/dikkat|odak/i,'🎯'],[/deneme|analiz|test|net /i,'📊'],[/pano|seminer|atölye|öğretmen|PDR/i,'📌'],[/plan|program|koç|çalışma|görev/i,'🗓️'],[/danışman|görüşme/i,'💬']];
 document.querySelectorAll('.tile,.articlecard,a.card').forEach(el=>{const h=el.querySelector('h3');if(!h)return;
  const b=document.createElement('span');b.className='orb';b.setAttribute('aria-hidden','true');b.textContent=(icons.find(i=>i[0].test(h.textContent))||[0,'📘'])[1];
  const old=el.querySelector('img.art');old?old.replaceWith(b):el.prepend(b)});
 const head=document.querySelector('.pagehero .container');
 if(head){const d=document.createElement('div');d.className='cube';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i>'.repeat(6);head.append(d)}
 const main=document.querySelector('main');
 if(main){const sec=document.createElement('section');sec.className='ig';
  sec.innerHTML=`<div class="container"><div><h2>Sorun mu var? Instagram’dan yaz.</h2><p>@rehberlikakademii</p></div><a class="btn" href="${IG}" target="_blank" rel="noopener">Instagram’da aç</a></div>`;main.append(sec)}
 const foot=document.querySelector('.footgrid>div:last-child');
 if(foot){const a=document.createElement('a');a.href=IG;a.target='_blank';a.rel='noopener';a.textContent='Instagram: @rehberlikakademii';foot.append(a)}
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
