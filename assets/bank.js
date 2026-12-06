const L='ABCDE';
const NOTE={keyfix:'ملحوظة: ملف الإجابات الرسمي مظلّل فيه Leucoplast، وده غلط واضح لأن السكشن نفسه بيقول إن الـ leucoplast نوع من البلاستيدات. الإجابة الصح: Lysosome.',nokey:'ملحوظة: السؤال ده مش متظلل في ملف الإجابات. الإجابة من سؤال التوصيل في نفس الملف: Monocyte ← becomes Macrophage.'};
function qCard(q,idx,opts={}){
 const id='q'+Math.random().toString(36).slice(2,8);
 const order=opts.shuffle?shuf(q.o.map((_,i)=>i)):q.o.map((_,i)=>i);
 return `<div class="card qc" id="${id}" data-a="${q.a}" style="margin-top:12px"><div class="row" style="margin-bottom:6px">${q.src=='d'?`<span class="pill d">بنك الدكتور · سؤال ${q.n}</span>`:'<span class="pill n">سؤال جديد على نفس النمط</span>'}${opts.sec?`<span class="pill">${esc(opts.sec)}</span>`:''}<span class="sub" style="font-size:12.5px;margin-inline-start:auto">#${idx+1}</span></div>
 <div class="q">${esc(q.q)}</div><div class="opts">${order.map((i,k)=>`<button class="opt" data-i="${i}" onclick="pick('${id}',${i})"><span class="k">${L[k]}</span><span>${esc(q.o[i])}</span></button>`).join('')}</div>
 <div class="fbx"></div><template>${esc(q.x||'')}|||${esc(q.note?NOTE[q.note]:'')}</template></div>`}
function pick(id,i){const c=document.getElementById(id);if(c.dataset.done)return;c.dataset.done=1;const a=+c.dataset.a;
 $$('.opt',c).forEach(b=>{const v=+b.dataset.i;if(v===a)b.classList.add('ok');else if(v===i)b.classList.add('no');else b.classList.add('dim')});
 const [x,nt]=c.querySelector('template').innerHTML.split('|||');const ok=i===a;
 c.querySelector('.fbx').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح ✓':'الإجابة الصح متعلّمة بالأخضر'}</b>${x?'<br>'+x:''}${nt?'<br>'+nt:''}</div>`;
 const s=ST.get('stats',{ok:0,n:0});s.n++;if(ok)s.ok++;ST.set('stats',s)}
