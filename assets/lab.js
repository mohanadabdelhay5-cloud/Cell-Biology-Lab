const GROUPS=['A+','A−','B+','B−','AB+','AB−','O+','O−'];
const ag=(g,r)=>r=='A'?g.includes('A'):r=='B'?g.includes('B'):g.endsWith('+');
const PAPER={
type:{t:'كده بيجي في الورقة',q:'The figure shows a blood typing card: agglutination with Anti-A and Anti-D, no agglutination with Anti-B. What is the blood group? Explain.',a:'A+ (Rh positive). Agglutination with Anti-A → A antigen present. No agglutination with Anti-B → B antigen absent. Agglutination with Anti-D → D antigen present (Rh+).'},
trans:{t:'كده بيجي في الورقة',q:'Mention the blood group(s) that could be donated safely to: AB+, A−, B−, O+.',a:'AB+ ← all groups (A±, B±, AB±, O±) · A− ← A−, O− · B− ← B−, O− · O+ ← O+, O−.'},
osm:{t:'كده بيجي في الورقة',q:'Complete: normal hemolysis begins at …… NaCl and is complete at …… NaCl. Give two examples of increased osmotic fragility.',a:'Begins at 0.5% NaCl, complete at 0.3% NaCl. Increased fragility: hereditary spherocytosis and autoimmune hemolytic anemia.'},
dna:{t:'كده بيجي في الورقة',q:'Calculate concentration and yield of an RNA sample diluted 1:50 with A260 = 0.30, A280 = 0.190 and volume 0.5 mL.',a:'Concentration = 0.30 × 40 × 50 = 600 µg/mL (ng/µL). Yield = 600 × 0.5 = 300 µg. (Purity = 0.30/0.190 ≈ 1.58)'}};
function paperBox(k){const p=PAPER[k];return `<div class="card" style="margin-top:12px;border:2px dashed #a5740d77;background:#fffaf0"><div class="row"><span class="di" style="color:#a5740d">${ic('exam',20)}</span><h3>${p.t}</h3></div><p class="en" style="text-align:left;font:600 15px/1.65 var(--fe);margin-top:6px">${esc(p.q)}</p><button class="btn sm" style="margin-top:8px" onclick="this.nextElementSibling.style.display='block';this.remove()">اكشف الإجابة النموذجية</button><div class="fb ok en" style="display:none;text-align:left">${esc(p.a)}</div></div>`}
function pageLab(){
 $('#app').innerHTML=`<h1>جرّب وافهم</h1><p class="sub">تجارب على الشاشة تفهّمك الفكرة، عشان تعرف تحل أسئلتها في الامتحان الورقي.</p>
 <div class="banner"><span class="di">${ic('exam',20)}</span><div><b style="font:700 15px var(--fd)">ده مش معمل حقيقي</b><div class="sub">الامتحان العملي ورقي. الصفحة دي بتخليك تشوف اللي بيحصل بعينك: إزاي التلزن بيحدد الفصيلة، والكرة بتتكسر إمتى، والأرقام بتتحسب إزاي. وتحت كل تجربة سؤال ورقي بنفس الفكرة وإجابته النموذجية.</div></div></div>
 ${howto('lab','إزاي تستخدم الصفحة',['اختار التجربة من الأزرار.','اتبع المكتوب في التجربة (حط الكاشف، حرّك التركيز، غيّر الأرقام).','بص على النتيجة والسبب اللي تحتها.','في الآخر حل «كده بيجي في الورقة» في ورقة عندك، وبعدين اكشف الإجابة.'])}
 <div class="grid g2" style="margin-top:14px" id="tabs">${[['type','flask','تحليل فصيلة الدم','حط Anti-A وAnti-B وAnti-D واقرا التلزن'],['trans','list','نقل الدم','مين يدّي لمين، وإيه اللي يحصل لو غلط'],['osm','bolt','الأسموزية والهشاشة','كرة دم في ملح، واختبار الهشاشة'],['dna','exam','نقاوة وتركيز الـ DNA','الحسابات خطوة بخطوة ومسائل جديدة']].map(x=>`<button class="mini lt" id="t_${x[0]}" onclick="LT('${x[0]}')" style="text-align:right"><span class="di">${ic(x[1],22)}</span><span><b>${x[2]}</b><span>${x[3]}</span></span></button>`).join('')}</div><div id="lab"></div><div id="paper"></div>`;
 window.LT=t=>{$$('.lt').forEach(b=>b.style.outline=b.id=='t_'+t?'2.5px solid var(--ac)':'none');history.replaceState(null,'','#'+t);({type:labType,trans:labTrans,osm:labOsm,dna:labDna})[t]();$('#paper').innerHTML=paperBox(t)};
 LT(['type','trans','osm','dna'].includes(location.hash.slice(1))?location.hash.slice(1):'type')}
/* ---------- blood typing ---------- */
let BT=null;
function labType(){BT={g:shuf(GROUPS)[0],add:{},score:ST.get('bt',{ok:0,n:0})};btDraw()}
function well(r){const on=BT.add[r],a=on&&ag(BT.g,r);let dots='';if(a){for(let i=0;i<26;i++){const x=20+Math.random()*60,y=20+Math.random()*60;if((x-50)**2+(y-50)**2<30**2)dots+=`<circle cx="${x}" cy="${y}" r="${2+Math.random()*3}" fill="#9b1020"/>`}}
 return `<div style="text-align:center;flex:1 1 0;min-width:0"><div style="font:800 15px var(--fe)">Anti-${r}</div><svg viewBox="0 0 100 100" style="width:100%;max-width:110px;height:auto"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#16202c40" stroke-width="2"/><circle cx="50" cy="50" r="34" fill="${on?(a?'#fbe3e3':'#c8102e'):'#d4142f'}" opacity="${on?1:.95}"/>${dots}</svg>
 <button class="btn sm ${on?'':'ac'}" ${on?'disabled':''} onclick="BT.add['${r}']=1;btDraw()">${on?'✓':'حط'}</button><div class="sub" style="font-size:12.5px;min-height:20px">${on?(a?'تلزن (+)':'مفيش تلزن (−)'):''}</div></div>`}
function btDraw(){const all=['A','B','D'].every(r=>BT.add[r]);
 $('#lab').innerHTML=`<div class="card" style="margin-top:14px"><h3>تحليل فصيلة دم لمريض مجهول</h3><p class="sub">قدامك كارت عليه 3 نقط من نفس الدم. حط الكاشف المناسب على كل نقطة واتفرج: التلزن معناه إن الأنتيجين ده موجود على الكرات.</p>
 <div dir="ltr" style="display:flex;gap:8px;justify-content:space-around;margin-top:12px;padding:14px;border-radius:16px;background:#f7f2ea;border:1px solid var(--ln)">${['A','B','D'].map(well).join('')}</div>
 ${all?`<h3 style="margin-top:14px">الفصيلة إيه؟</h3><div class="opts" style="grid-template-columns:repeat(4,1fr)">${GROUPS.map(g=>`<button class="opt" style="justify-content:center;direction:ltr" onclick="btAns('${g}',this)"><b>${g}</b></button>`).join('')}</div><div id="btfb"></div>`:''}
 <div class="row" style="margin-top:12px"><button class="btn sm" onclick="labType()">مريض جديد</button><span class="sub">نتيجتك: ${BT.score.ok}/${BT.score.n}</span></div></div>
 <div class="card" style="margin-top:12px"><h3>القاعدة</h3><div class="tbl"><table><tr><th>Agglutination with</th><th>Group</th></tr>${[['Anti-A','A−'],['Anti-B','B−'],['Anti-A & Anti-B','AB−'],['Anti-A & Anti-D','A+'],['Anti-B & Anti-D','B+'],['Anti-A & Anti-B & Anti-D','AB+'],['Anti-D','O+'],['None','O−']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div></div>`}
function btAns(g,b){if(BT.done)return;BT.done=1;const ok=g===BT.g;BT.score.n++;if(ok)BT.score.ok++;ST.set('bt',BT.score);
 $$('#lab .opts .opt').forEach(x=>{const v=x.textContent.trim();if(v===BT.g)x.classList.add('ok');else if(v===g)x.classList.add('no')});
 const why=['A','B','D'].map(r=>`Anti-${r}: ${ag(BT.g,r)?'تلزن ← الأنتيجين '+(r=='D'?'D موجود (Rh+)':r+' موجود'):'مفيش ← '+(r=='D'?'مفيش D (Rh−)':'مفيش '+r)}`).join('<br>');
 $('#btfb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح ✓':'الفصيلة '+BT.g}</b><br>${why}</div>`}
/* ---------- transfusion ---------- */
function canGive(d,r){const dA=d.includes('A'),dB=d.includes('B'),rA=r.includes('A'),rB=r.includes('B');const abo=(!dA||rA)&&(!dB||rB);const rh=!(d.endsWith('+')&&r.endsWith('−'));return [abo,rh]}
function labTrans(){let D='O−',R='A+';const draw=()=>{const [abo,rh]=canGive(D,R),ok=abo&&rh;
 $('#lab').innerHTML=`<div class="card" style="margin-top:14px"><h3>مين يدّي لمين؟</h3><p class="sub">اختار المتبرع والمستقبل، وشوف ينفع ولا لأ وليه. لو مينفعش هتشوف إيه اللي هيحصل بالترتيب.</p>
 <div class="grid g2" style="margin-top:10px"><div><b style="font:700 14px var(--fd)">المتبرع (Donor)</b><div class="row" style="margin-top:6px">${GROUPS.map(g=>`<button class="btn sm ${g==D?'pri':''} en" onclick="TD('${g}')">${g}</button>`).join('')}</div></div>
 <div><b style="font:700 14px var(--fd)">المستقبل (Recipient)</b><div class="row" style="margin-top:6px">${GROUPS.map(g=>`<button class="btn sm ${g==R?'pri':''} en" onclick="TR('${g}')">${g}</button>`).join('')}</div></div></div>
 <div class="fb ${ok?'ok':'no'}" style="font-size:15px"><b>${ok?'ينفع ✓ الدم متوافق':'مينفعش ✗'}</b><br>
 ABO: ${abo?'الكرات اللي جاية مفيش عليها أنتيجين يهاجمه بلازما المستقبل.':'بلازما المستقبل فيها أجسام مضادة ضد أنتيجين '+(D.includes('A')&&!R.includes('A')?'A':'B')+' اللي على كرات المتبرع.'}<br>
 Rh: ${rh?'تمام.':'المستقبل Rh− ولازم ياخد Rh− بس (قاعدة عامة).'}
 ${ok?'':'<br><br><b>اللي هيحصل:</b> Mismatch → Agglutination → Blockage → Hemolysis → Toxic hemoglobin (ممكن يضر الكلى والدورة الدموية).'}</div>
 <div class="tip"><b>القاعدة:</b> O بيدّي للكل (universal donor)، وAB بياخد من الكل (universal recipient) في نظام ABO.</div></div>`};
 window.TD=g=>{D=g;draw()};window.TR=g=>{R=g;draw()};draw()}
/* ---------- osmosis & fragility ---------- */
const PAT={n:['طبيعي',0.5,0.3],hs:['Hereditary spherocytosis (هشاشة زايدة)',0.65,0.45],ida:['Iron deficiency anemia (هشاشة قليلة)',0.3,0.2]};
function hemo(c,p){const [_,b,e]=PAT[p];if(c>b+1e-9)return 0;if(c<=e+1e-9)return 1;return Math.max(.15,(b-c)/(b-e))}
function cellSVG(c){if(c>0.95){let pts='';for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=i%2?30:38;pts+=`${60+Math.cos(a)*r},${60+Math.sin(a)*r} `}return `<polygon points="${pts}" fill="#d4142f"/>`}
 if(c>=0.8)return `<ellipse cx="60" cy="60" rx="44" ry="40" fill="#d4142f"/><ellipse cx="60" cy="60" rx="18" ry="16" fill="#ef6b7c"/>`;
 if(c>0.5)return `<circle cx="60" cy="60" r="44" fill="#d4142f"/><circle cx="60" cy="60" r="12" fill="#e5475b"/>`;
 return `<circle cx="60" cy="60" r="46" fill="none" stroke="#d4142f" stroke-width="2" stroke-dasharray="5 5"/>${Array.from({length:30},()=>`<circle cx="${20+Math.random()*80}" cy="${20+Math.random()*80}" r="2.4" fill="#d4142f" opacity=".7"/>`).join('')}`}
function labOsm(){let c=0.9,p='n';const draw=()=>{const t=c>0.95?'Hypertonic':c>=0.85?'Isotonic':'Hypotonic';const st=c>0.95?'Crenation (انكماش): الماية خرجت برّه الكرة.':c>=0.85?'طبيعية biconcave: مفيش حركة صافية للماية.':c>0.5?'الماية داخلة، والكرة بتنفخ لكورة (لسه متكسرتش لأن عندها غشاء زيادة).':'Hemolysis: الكرة اتكسرت والهيموجلوبين خرج.';
 const tubes=[0.9,0.8,0.7,0.6,0.5,0.45,0.4,0.35,0.3,0.25,0.2,0.1];
 $('#lab').innerHTML=`<div class="card" style="margin-top:14px"><h3>كرة دم حمرا في محلول ملح</h3><p class="sub">حرّك التركيز وشوف الكرة بتعمل إيه. 0.9% NaCl محلول متساوي (isotonic) لكرات الدم.</p>
 <div class="grid g2" style="align-items:center;margin-top:8px"><div style="text-align:center"><svg viewBox="0 0 120 120" width="190" height="190">${cellSVG(c)}</svg><div class="en" style="font:800 22px var(--fe)">${c.toFixed(2)}% NaCl</div><span class="pill ${t=='Isotonic'?'ok':'n'}">${t}</span></div>
 <div><input dir="ltr" type="range" min="0.1" max="2" step="0.05" value="${c}" oninput="OC(this.value)" style="width:100%"><div class="fb ${c>=0.85&&c<=0.95?'ok':'no'}" style="margin-top:10px">${st}</div></div></div></div>
 <div class="card" style="margin-top:12px"><h3>اختبار الهشاشة الأسموزية (Osmotic fragility)</h3><p class="sub">دم طازة في أنابيب من 0.9% لـ 0.1%. الأنبوبة الحمرا الرايقة من غير راسب = hemolysis كامل.</p>
 <div class="seg" style="margin-top:8px">${Object.entries(PAT).map(([k,v])=>`<button class="${p==k?'on':''}" onclick="OP('${k}')">${v[0]}</button>`).join('')}</div>
 <div dir="ltr" style="display:flex;gap:6px;overflow-x:auto;margin-top:14px;padding-bottom:6px">${tubes.map(x=>{const h=hemo(x,p);return `<div style="text-align:center;flex:none"><div style="width:34px;height:96px;border:2px solid #16202c55;border-top:none;border-radius:0 0 17px 17px;position:relative;overflow:hidden;background:linear-gradient(to top,rgba(200,16,46,${(1-h)*0.95}) 0 ${Math.max(8,22*(1-h))}%,rgba(212,20,47,${0.08+h*0.85}) ${Math.max(8,22*(1-h))}% 100%)"></div><div class="en" style="font:700 11px var(--fe);margin-top:3px">${x}%</div></div>`}).join('')}</div>
 <div class="fb ok" style="margin-top:8px"><div>بداية التكسير (hemolysis begins): <b class="en">${PAT[p][1]}% NaCl</b></div><div>التكسير كامل (complete): <b class="en">${PAT[p][2]}% NaCl</b></div>${p=='n'?'الطبيعي: يبدأ 0.5% ويكمل 0.3%.':p=='hs'?'Increased fragility: الكرات بتتكسر في تركيز أعلى من الطبيعي (0.6–0.7%). ومعاها كمان Autoimmune hemolytic anemia.':'Decreased fragility: الكرات مقاومة، ومحتاجة تركيز أقل (0.3–0.2%). ومعاها كمان Sickle cell anemia.'}</div>
 <div class="sub" style="font-size:12.5px;margin-top:6px">الأرقام بالظبط للطبيعي من السكشن. أرقام المرضين أمثلة جوه المدى اللي في السكشن.</div></div>`};
 window.OC=v=>{c=+v;draw()};window.OP=v=>{p=v;draw()};draw()}
/* ---------- DNA calculator ---------- */
function labDna(){let s={t:'DNA',a260:0.2,a280:0.1,df:100,v:0.1},prob=null;
 const calc=()=>{const k=s.t=='DNA'?50:40,conc=s.a260*k*s.df,qty=conc*s.v,pur=s.a280?s.a260/s.a280:0;return {k,conc,qty,pur}};
 const draw=()=>{const r=calc(),ideal=s.t=='DNA'?1.8:2.0;
  $('#lab').innerHTML=`<div class="card" style="margin-top:14px"><h3>حاسبة النقاوة والتركيز والكمية</h3><p class="sub">نفس قوانين السكشن بالظبط. غيّر الأرقام وشوف الخطوات.</p>
  <div class="seg" style="margin-top:8px">${['DNA','RNA'].map(t=>`<button class="${s.t==t?'on':''}" onclick="DS('t','${t}')">${t}</button>`).join('')}</div>
  <div class="grid g2" style="margin-top:10px">${[['a260','A260'],['a280','A280'],['df','Dilution factor (1:x)'],['v','Volume (mL)']].map(([k,t])=>`<label><b class="en" style="font:700 13px var(--fe)">${t}</b><input class="en" type="number" step="any" value="${s[k]}" oninput="DS('${k}',this.value)" style="width:100%;margin-top:4px;padding:10px;border-radius:11px;border:1.5px solid var(--ln2);font:600 15px var(--fe)"></label>`).join('')}</div>
  <div class="pts" style="margin-top:14px"><div class="pt"><div class="e"><b>Purity</b> = A260 / A280 = ${s.a260} / ${s.a280} = <b>${r.pur.toFixed(2)}</b></div><div class="a">${Math.abs(r.pur-ideal)<=0.05?'نقي ✓ ('+s.t+' النقي حوالي '+ideal+')':'النقي حوالي '+ideal+'. الرقم ده '+(r.pur<ideal?'أقل':'أعلى')+' منه.'}</div></div>
  <div class="pt"><div class="e"><b>Concentration</b> = A260 × ${r.k} × ${s.df} = <b>${+r.conc.toFixed(3)} ng/µL</b> (= µg/mL)</div><div class="a">ثابت الامتصاص ${r.k} للـ ${s.t}.</div></div>
  <div class="pt"><div class="e"><b>Quantity</b> = concentration × volume = ${+r.conc.toFixed(3)} µg/mL × ${s.v} mL = <b>${+r.qty.toFixed(3)} µg</b></div><div class="a">لو الحجم بالـ µL: الكمية = ng/µL × µL = ng.</div></div></div></div>
  <div class="card" style="margin-top:12px"><h3>تمرين جديد</h3><div id="pr"></div><button class="btn ac" style="margin-top:10px" onclick="NP()">مسألة جديدة</button></div>`;pr()};
 const pr=()=>{if(!prob){$('#pr').innerHTML='<p class="sub">دوس "مسألة جديدة" وحلها في ورقة، وبعدين اكشف.</p>';return}
  const p=prob,k=p.t=='DNA'?50:40,c=+(p.a260*k*p.df).toFixed(3);
  $('#pr').innerHTML=`<p class="en" style="text-align:left;font:500 15px/1.7 var(--fe)">A ${p.t} sample diluted 1:${p.df} gave A260 = ${p.a260} and A280 = ${p.a280}, volume ${p.v} mL. Calculate purity, concentration and quantity.</p><button class="btn sm" onclick="this.nextElementSibling.style.display='block';this.remove()">اكشف الحل</button><div class="fb ok en" style="display:none;text-align:left">Purity = ${p.a260}/${p.a280} = ${(p.a260/p.a280).toFixed(2)}<br>Concentration = ${p.a260} × ${k} × ${p.df} = ${c} µg/mL<br>Quantity = ${c} × ${p.v} = ${+(c*p.v).toFixed(3)} µg</div>`};
 window.DS=(k,v)=>{s[k]=k=='t'?v:+v;if(k=='t')draw();else{const sc=scrollY;draw();scrollTo(0,sc);const el=$$('#lab input')[['a260','a280','df','v'].indexOf(k)];if(el){el.focus();const l=el.value.length;try{el.setSelectionRange(l,l)}catch(e){}}}};
 window.NP=()=>{const t=Math.random()<.5?'DNA':'RNA',ideal=t=='DNA'?1.8:2,a260=+(0.1+Math.random()*0.6).toFixed(2),pur=ideal+(Math.random()*.4-.2);prob={t,a260,a280:+(a260/pur).toFixed(3),df:shuf([10,20,50,100])[0],v:shuf([0.1,0.2,0.5,1])[0]};pr()};draw()}
