const SEC=[];
function renderSection(){
 ST.set('last',SEC[0].id);const S=SEC[0],m=secOf(S.id),i=SECS.indexOf(m),prev=SECS[i-1],next=SECS[i+1];
 const done=ST.get('read_'+S.id,{});
 const allImgs=[...new Set(S.cards.flatMap(c=>c.img||[]))].map(x=>'img/'+x+'.jpg');
 let h=`<div class="shero" style="background:linear-gradient(135deg,${S.color},${S.color}cc)"><span class="kicker" style="background:#ffffff26;border-color:#ffffff40;color:#fff">Section ${S.no} · ${esc(S.ar)}</span>
 <h1 class="en" style="text-align:left;margin-top:10px">${esc(S.title)}</h1><p>${esc(S.intro)}</p>
 <div class="row" style="margin-top:14px"><a class="btn sm" href="bank.html#${S.id}">أسئلة السكشن</a><a class="btn sm" href="exam.html#${S.id}">امتحان السكشن</a><a class="btn sm" href="game.html#${S.id}">العب السكشن</a><a class="btn sm" href="atlas.html#${S.id}">صور السكشن</a></div></div>
 <div class="card" style="margin-top:14px"><div class="row"><b style="font:700 14px var(--fd)">تقدّمك في السكشن</b><span class="pill" id="prog"></span></div><div class="bar"><i id="progbar"></i></div>
 <div class="toc">${S.cards.map((c,k)=>`<a href="#c${k}">${c.star?'★ ':''}${esc(c.t)}</a>`).join('')}</div></div>`;
 S.cards.forEach((c,k)=>{
  h+=`<article class="card lcard" id="c${k}"><div class="hd"><span class="pill" style="background:${S.color}18;color:${S.color}">${k+1}</span><h3>${esc(c.t)}</h3>${c.star?'<span class="star">مهم للامتحان</span>':''}</div>`;
  if(c.pts&&c.pts.length)h+=`<div class="pts">${c.pts.map(p=>`<div class="pt"><div class="e">${esc(p[0])}</div><div class="a">${esc(p[1])}</div></div>`).join('')}</div>`;
  if(c.tbl)h+=`<div class="tbl"><table><tr>${c.tbl.head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${c.tbl.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if(c.tip)h+=`<div class="tip"><b>افتكرها كده: </b>${esc(c.tip)}</div>`;
  if(c.img&&c.img.length)h+=`<div class="slides">${c.img.map(x=>`<figure onclick="zoom('img/${x}.jpg',ZS)"><img loading="lazy" src="img/${x}.jpg" alt="slide ${x}"><figcaption>Slide ${x.split('-')[1]}</figcaption></figure>`).join('')}</div>`;
  h+=`<div class="row" style="margin-top:12px"><button class="btn sm done-btn" data-k="${k}" onclick="mark(${k})"></button></div></article>`});
 const qz=shuf(BANK[S.id.slice(1)]).slice(0,5);
 h+=`<section class="card" style="margin-top:22px;border:2px solid ${S.color}55"><div class="row"><span class="pill" style="background:${S.color};color:#fff">اختبار سريع</span><h3>5 أسئلة على السكشن ده</h3><button class="btn sm" style="margin-inline-start:auto" onclick="location.reload()">أسئلة تانية</button></div>${qz.map((q,i)=>qCard(q,i)).join('')}</section>`;
 h+=`<div class="row" style="margin-top:20px;justify-content:space-between">${prev?`<a class="btn" href="${prev[0]}.html">→ ${esc(prev[2])}</a>`:'<span></span>'}${next?`<a class="btn pri" href="${next[0]}.html">${esc(next[2])} ←</a>`:`<a class="btn pri" href="exam.html">الامتحان الشامل ←</a>`}</div>`;
 $('#app').innerHTML=h;window.ZS=allImgs;paint();
 function paint(){const d=ST.get('read_'+S.id,{}),n=S.cards.length,c=Object.keys(d).length;$('#prog').textContent=c+' / '+n;$('#progbar').style.width=(c/n*100)+'%';
  $$('.done-btn').forEach(b=>{const on=d[b.dataset.k];b.textContent=on?'✓ فهمتها':'علّم إني فهمتها';b.classList.toggle('pri',!!on)})}
 window.mark=k=>{const d=ST.get('read_'+S.id,{});if(d[k])delete d[k];else d[k]=1;ST.set('read_'+S.id,d);paint();if(d[k])toast('عاش! كمّل')};
}
