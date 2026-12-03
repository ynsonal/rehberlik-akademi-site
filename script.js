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
