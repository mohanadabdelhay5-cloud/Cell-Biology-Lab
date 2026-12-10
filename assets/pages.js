function secProg(id){const d=ST.get('read_'+id,{});return Object.keys(d).length}
function pageHome(){
 const tot=SECS.reduce((a,x)=>a+(SECN[x[0]]||0),0),rd=SECS.reduce((a,x)=>a+secProg(x[0]),0),last=ST.get('last',null),lm=last&&secOf(last);
 $('#app').innerHTML=`<div class="verse vwait" id="verse"><div class="salla">صلِّ على النبي ﷺ</div><div class="ayah"><span class="orn">﴿</span> وَقُل رَّبِّ زِدْنِي عِلْمًا <span class="orn">﴾</span></div><div class="vref">سورة طه · ١١٤</div></div><section class="hero2"><div><span class="kicker">Cell Biology · MD-114 · الامتحان العملي (ورقي)</span>
 <h1 style="margin-top:12px">سكاشن الـ Cell Biology كلها<br><span class="grad">تفهمها، تشوفها، وتمتحن نفسك فيها</span></h1>
 <p class="sub" style="margin-top:10px;max-width:640px;font-size:16px">كل سلايد مشروح بالإنجليزي وتحته العربي، كل صور السكاشن، تجارب على الشاشة بتفهّمك أسئلة الامتحان الورقي، و${BANKN} سؤال بإجاباتهم.</p>
 <div class="row" style="margin-top:16px">${lm?`<a class="btn pri" href="${last}.html">كمّل من سكشن ${lm[1]}: ${esc(lm[3])}</a>`:'<a class="btn pri" href="s1.html">ابدأ من سكشن 1</a>'}<a class="btn" href="#how">إزاي أستخدم الموقع؟</a></div></div>
 <div class="hero2-stats">${[[BANKN,'سؤال'],[ATLAS.length,'صورة'],[9,'سكاشن'],[rd+'/'+tot,'كروت فهمتها']].map(x=>`<div><b class="en">${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>
 <h2>ابدأ من هنا</h2>
 <div class="grid g3">
 <a class="door" href="sections.html" style="background:linear-gradient(140deg,#2456d6,#1b3f9e)"><span class="di">${ic('book',24)}</span><b>الشرح</b><span>كل سكشن كروت: كلام السلايد بالإنجليزي، وتحته الشرح بالعربي، وصورة السلايد.</span></a>
 <a class="door" href="lectures.html" style="background:linear-gradient(140deg,#c2362b,#16202c)"><span class="di">${ic('book',24)}</span><b>شرح المحاضرات (جديد)</b><span>المحاضرات التسعة، وخريطة واحدة تربطها: دورة الخلية، النسخ، الـ Apoptosis، والسرطان.</span></a>
 <a class="door" href="atlas.html" style="background:linear-gradient(140deg,#12865a,#0b5c3d)"><span class="di">${ic('photo',24)}</span><b>الصور (الأطلس)</b><span>${ATLAS.length} صورة من السكاشن. كبّرها وقلّب بينها، لأن أي رسمة ممكن تيجي في سؤال.</span></a>
 <a class="door" href="lab.html" style="background:linear-gradient(140deg,#c2410c,#8f2d07)"><span class="di">${ic('flask',24)}</span><b>جرّب وافهم</b><span>تجارب على الشاشة (فصيلة الدم، الأسموزية، حسابات الـ DNA) عشان تحل أسئلتها في الورقة.</span></a></div>
 <div class="grid g2" style="margin-top:12px">
 ${[['bank.html','list','بنك الأسئلة','289 سؤال من بنوك الدكتور بإجاباتهم + '+(BANKN-289)+' سؤال جديد على نفس النمط'],['exam.html','exam','الامتحان','اختار السكاشن اللي عايزها، والعدد، والوقت، وخد تصحيح كامل'],['review.html','bolt','مراجعة سريعة','الأرقام اللي لازم تتحفظ، وأسئلة «أكمل» و«اذكر» الورقية بإجاباتها'],['game.html','game','اللعبة Cell Quest','9 عوالم × 5 مستويات بتثبّت المعلومة وإنت بتلعب']].map(x=>`<a class="mini" href="${x[0]}"><span class="di">${ic(x[1],22)}</span><span><b>${x[2]}</b><span>${x[3]}</span></span></a>`).join('')}</div>
 <h2 id="how">إزاي تستخدم الموقع</h2>
 <div class="steps">
 <div><h3>افهم</h3><p class="sub">افتح «الشرح» واختار السكشن. اقرا كل كارت، وبعدها دوس «فهمتها» عشان تقدّمك يتحفظ.</p></div>
 <div><h3>شوف</h3><p class="sub">افتح «الصور» وبص على رسومات السكشن. دوس على أي صورة تكبرها.</p></div>
 <div><h3>جرّب</h3><p class="sub">في «جرّب وافهم» حلّل فصيلة دم، وشوف الكرة بتتكسر، واحسب نقاوة الـ DNA بإيدك.</p></div>
 <div><h3>اتدرب وامتحن</h3><p class="sub">حل أسئلة السكشن في «الأسئلة»، وبعدين اعمل امتحان على السكاشن اللي تختارها.</p></div></div>
 <div class="banner"><span class="di">${ic('exam',20)}</span><div><b style="font:700 15px var(--fd)">الامتحان العملي ورقي</b><div class="sub">مفيش معمل حقيقي هنا. صفحة «جرّب وافهم» تجارب على الشاشة بس، عشان تفهم الفكرة وتعرف تجاوب أي سؤال ورقي عنها (تحليل فصيلة من رسمة، أرقام الهشاشة، مسائل الـ DNA).</div></div></div>
 <h2>السكاشن</h2><div class="seclist">${SECS.map(x=>tile(x)).join('')}</div>`;
 function showVerse(){const v=document.getElementById('verse');if(v)v.classList.remove('vwait')}
 try{Promise.race([Promise.all([document.fonts.load('40px "Amiri Quran"','وَقُل رَّبِّ'),document.fonts.load('700 18px Amiri','صلِّ')]),new Promise(r=>setTimeout(r,1400))]).then(showVerse,showVerse)}catch(e){showVerse()}}
function tile(x){const n=SECN[x[0]]||1,r=secProg(x[0]);return `<a class="sec-tile" href="${x[0]}.html"><div class="row"><span class="no" style="background:${x[4]}">${x[1]}</span><span class="sub" style="font-size:12.5px;margin-inline-start:auto">${r}/${n} كارت</span></div><h3>${esc(x[2])}</h3><p>${esc(x[3])}</p><div class="bar"><i style="width:${r/n*100}%"></i></div></a>`}
function pageSections(){$('#app').innerHTML=`<h1>الشرح</h1><p class="sub">عندك اختيارين: شرح السكاشن، أو شرح المحاضرات.</p>
 <div class="choose2"><a class="choice on" href="#secs" style="background:linear-gradient(140deg,#2456d6,#1b3f9e)"><b>📘 شرح السكاشن</b><span>السكاشن الـ 8 كروت وصور (تحت).</span></a><a class="choice" href="lectures.html" style="background:linear-gradient(140deg,#c2362b,#16202c)"><b>🎓 شرح المحاضرات</b><span>المحاضرات التسعة + خريطة رحلة الخلية والإنزيمات والأسئلة ←</span></a></div>
 <h2 id="secs">شرح السكاشن</h2><p class="sub">اختار السكشن. كل كارت فيه المعلومة زي ما هي في السلايد، وتحتها الشرح بالعربي، وصورة السلايد نفسها.</p>
 ${howto('sec','إزاي تذاكر السكشن',['افتح السكشن، وفوق هتلاقي فهرس بكل الكروت. اللي عليه ★ مهم للامتحان.','في كل كارت: السطر الإنجليزي هو كلام السلايد بالظبط، وتحته الشرح بالعربي.','دوس على صورة السلايد عشان تكبّرها.','لما تفهم الكارت دوس «فهمتها»، والشريط بيوريك فاضل كام.','في آخر كل سكشن فيه اختبار سريع من 5 أسئلة.'])}
 <div class="seclist" style="margin-top:16px">${SECS.map(x=>tile(x)).join('')}</div>`}
function secBtns(f,fn){return `<div class="seg" style="margin-top:12px">${SECS.map(x=>`<button class="${f==x[0]?'on':''}" onclick="${fn}('${x[0]}')">${x[1]}${x[0]=='s7me'?' Meiosis':x[0]=='s7mi'?' Mitosis':''}</button>`).join('')}</div>`}
function pageAtlas(){
 let f=location.hash.slice(1)||'all';if(f!='all'&&!secOf(f))f='all';
 const draw=()=>{const list=ATLAS.filter(a=>f=='all'||a[0]==f);const srcs=list.map(a=>'img/'+a[1]+'.jpg');
  $('#app').innerHTML=`<h1>الصور (الأطلس)</h1><p class="sub">كل صور السكاشن، وهي السلايدات نفسها.</p>
  ${howto('atl','إزاي تستخدم الصور',['اختار السكشن من الأزرار، أو سيبها على «الكل».','دوس على أي صورة تكبرها، وقلّب بالأسهم.','ركّز على الرسومات: أسئلة زي «Mention the names of the following stages» بتيجي على نفس الرسمة.'])}
  <div class="seg" style="margin-top:12px"><button class="${f=='all'?'on':''}" onclick="AF('all')">الكل</button>${SECS.map(x=>`<button class="${f==x[0]?'on':''}" onclick="AF('${x[0]}')">${x[1]}${x[0]=='s7me'?' Meiosis':x[0]=='s7mi'?' Mitosis':''}</button>`).join('')}</div>
  ${SECS.filter(x=>f=='all'||x[0]==f).map(x=>`<h2 class="en" style="text-align:left">Section ${x[1]} · ${esc(x[2])}</h2><div class="slides">${list.filter(a=>a[0]==x[0]).map(a=>`<figure onclick="zoom('img/${a[1]}.jpg',ATL)"><img loading="lazy" src="img/${a[1]}.jpg" alt=""><figcaption>Slide ${a[1].split('-')[1]}</figcaption></figure>`).join('')}</div>`).join('')}`;window.ATL=srcs};
 window.AF=v=>{f=v;history.replaceState(null,'','#'+v);draw()};draw()}
function pageBank(){
 let f=location.hash.slice(1)||'s1',src='all';if(!secOf(f))f='s1';
 const draw=()=>{const k=f.slice(1),B=BANK[k],m=secOf(f);let list=B.filter(q=>src=='all'||q.src==src);
  let h=`<h1>بنك الأسئلة</h1><p class="sub">كل أسئلة الدكتور بإجاباتها من ملفات الإجابات، وبعدها أسئلة جديدة على نفس طريقة أسئلته.</p>
  ${howto('bank','إزاي تستخدم البنك',['اختار السكشن من الأزرار.','اختار: كل الأسئلة، أو أسئلة الدكتور بس، أو الجديدة بس.','دوس على الإجابة اللي شايفها صح. الصح هيتلوّن أخضر، وتحته السبب.','عايز امتحان بالوقت والدرجة؟ روح لصفحة «الامتحان».'])}
  ${secBtns(f,'BF')}
  <div class="row" style="margin-top:10px"><div class="seg">${[['all','الكل'],['d','أسئلة الدكتور'],['n','أسئلة جديدة']].map(([v,t])=>`<button class="${src==v?'on':''}" onclick="BSRC('${v}')">${t}</button>`).join('')}</div><span class="pill">${list.length} سؤال</span></div>
  <h2 class="en" style="text-align:left">Section ${m[1]} · ${esc(m[2])}</h2>`;
  h+=list.map((q,i)=>qCard(q,i)).join('');
  if(k=='4'&&src!='n')h+=matchBlock();
  h+=`<div class="row" style="margin-top:16px"><a class="btn pri" href="exam.html#${f}">امتحن نفسك على السكشن ده</a></div>`;
  $('#app').innerHTML=h};
 window.BSRC=v=>{src=v;draw()};window.BF=v=>{f=v;history.replaceState(null,'','#'+v);draw();scrollTo(0,0)};draw()}
function matchBlock(){const M=BANK.m4;return `<div class="card" style="margin-top:16px"><h3>Part 2: Matching (بنك الدكتور)</h3><p class="sub">وصّل كل حاجة في العمود A باللي يناسبها في العمود B. دوس على السطر تشوف الإجابة.</p>${M.map((p,i)=>`<div class="pt" style="margin-top:8px;cursor:pointer" onclick="this.querySelector('.a').style.filter='none'"><div class="e">${i+1}. ${esc(p[0])}</div><div class="a en" style="filter:blur(6px);text-align:left">→ ${esc(p[1])}</div></div>`).join('')}</div>`}
