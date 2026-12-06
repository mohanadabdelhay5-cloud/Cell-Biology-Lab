SEC.push({id:'s5',no:'5',title:'Blood Grouping (ABO & Rh)',ar:'فصائل الدم',color:'#c0392b',
intro:'السكشن ده كله منطق: الأنتيجين على الكرة، والأجسام المضادة في البلازما، والتلزن معناه إن الأنتيجين موجود. لو فهمت القاعدة دي هتحل أي سؤال تحليل أو نقل دم.',
cards:[
{t:'Learning outcomes',img:['s5-02'],pts:[
['Identify the ABO and Rh blood group systems.','تعرف نظامي ABO و Rh.'],
['Differentiate between RBC antigens and plasma antibodies.','تفرق بين الأنتيجين على الكرة والأجسام المضادة في البلازما.'],
['Explain the clinical importance of blood group compatibility.','أهمية توافق الفصائل.'],
['Perform blood typing using Anti-A, Anti-B and Anti-D reagents.','تعمل التحليل بـ Anti-A وAnti-B وAnti-D.'],
['Interpret agglutination results to determine blood group.','تقرا نتيجة التلزن وتحدد الفصيلة.']]},
{t:'Introduction: antigens & antibodies',img:['s5-03','s5-04'],star:1,pts:[
['Differences in human blood groups are because of the antigens located on the surface of the red blood cells and the antibodies in the blood plasma; individuals have different types and combinations of these molecules.','اختلاف الفصائل سببه الأنتيجينات على سطح الكرات الحمرا والأجسام المضادة في البلازما.'],
['Blood group differences depend on the presence or absence of specific RBC antigens.','الفصيلة بتتحدد بوجود أو غياب أنتيجينات معينة.'],
['Antigen: a molecule recognized by the immune system that may trigger an immune response.','الأنتيجين: جزيء المناعة بتتعرف عليه وممكن يعمل استجابة مناعية.'],
['Antibody: an immunoglobulin that specifically recognizes and binds to its corresponding antigen.','الجسم المضاد: immunoglobulin بيتعرف على الأنتيجين بتاعه بالظبط ويرتبط بيه.'],
['Antigen–antibody binding is highly specific, similar to a lock-and-key interaction.','الارتباط متخصص جدًا زي القفل والمفتاح.']]},
{t:'Classification: ABO & Rh systems',img:['s5-05','s5-06'],star:1,pts:[
['1. ABO system (4 groups): A, B, AB and O; determined by the presence or absence of A and B antigens on RBCs.','نظام ABO: 4 فصائل، حسب وجود أنتيجين A و B.'],
['2. Rhesus system (2 groups): Rh-positive (Rh+) = D antigen (Rh factor) present on the RBC surface; Rh-negative (Rh−) = D antigen absent.','نظام Rh: موجب لو فيه أنتيجين D (عامل ريسس)، سالب لو مفيش.'],
['Together, these systems define 8 common blood types.','مع بعض بيعملوا 8 فصائل.']],
tip:'Rh = أنتيجين D. Anti-D هو اللي بيكشفه.'},
{t:'Antigens and antibodies of each group',img:['s5-07'],star:1,tbl:{head:['Group','Antigen on RBC','Antibodies in plasma'],rows:[
['A','A antigen','Anti-B'],['B','B antigen','Anti-A'],['AB','A and B antigens','None'],['O','None','Anti-A and Anti-B']]},
tip:'الجسم المضاد دايمًا عكس الأنتيجين: لو عندك A يبقى عندك Anti-B. الـ AB مفيهوش أجسام مضادة، والـ O مفيهوش أنتيجين.'},
{t:'Distribution of blood groups (figure)',img:['s5-08'],pts:[
['Rh+ 85% · Rh− 15%.','الموجب 85%، السالب 15%.'],
['O 46% (39% +, 7% −) · A 42% (36% +, 6% −) · B 9% (7.5% +, 1.5% −) · AB 3% (2.5% +, 0.5% −).','O الأكتر (46%) وAB الأقل (3%).']]},
{t:'Clinical significance',img:['s5-09'],star:1,pts:[
['1. In blood transfusion. 2. In pregnancy. 3. Hemolytic disease of newborn.','أهمية الفصائل: نقل الدم، الحمل، ومرض انحلال دم المولود.']]},
{t:'Incompatible blood transfusion',img:['s5-10','s5-11'],star:1,pts:[
['1. Agglutination occurs: the recipient\'s antibodies attack the donor red blood cells, causing them to clump together.','تلزن: أجسام المستقبل المضادة بتهاجم كرات المتبرع فتتكتّل.'],
['2. Blood vessels may become blocked: clumps obstruct small blood vessels, reducing or stopping blood flow to vital tissues and organs.','الكتل بتسد الأوعية الصغيرة.'],
['3. Red blood cells break apart (hemolysis): the agglutinated RBCs rupture and release their contents into the bloodstream.','الكرات بتتكسر (hemolysis).'],
['4. Hemoglobin is released into the plasma.','الهيموجلوبين بيخرج في البلازما.'],
['5. Toxic effects develop: free hemoglobin can lead to serious complications including kidney damage and circulatory problems.','الهيموجلوبين الحر سام: ممكن يضر الكلى والدورة الدموية.'],
['Mismatch → Agglutination → Blockage → Hemolysis → Toxic hemoglobin.','التسلسل بالترتيب.']],
tip:'احفظ الترتيب: تلزن ← سدّ ← تكسير ← هيموجلوبين حر ← سُمّية.'},
{t:'Blood grouping in blood transfusion',img:['s5-12'],star:1,tbl:{head:['Group','Antigens','Antibodies','Can give to','Can receive from'],rows:[
['AB','A and B','None','AB','AB, A, B, O'],['A','A','B','A and AB','A and O'],['B','B','A','B and AB','B and O'],['O','None','A and B','AB, A, B, O','O']]},
pts:[['O = universal donor (gives to all). AB = universal recipient (receives from all).','O بيدّي للكل، AB بياخد من الكل.'],
['Rh: an Rh− person should receive Rh− blood; an Rh+ person can receive Rh+ or Rh− (general rule used in the assignment).','قاعدة Rh: السالب ياخد سالب بس، والموجب ياخد موجب أو سالب (قاعدة عامة مطلوبة في الـ assignment).']]},
{t:'Experiment: Blood typing test',img:['s5-13','s5-14','s5-15','s5-16'],star:1,pts:[
['Principle: blood grouping is based on antigen–antibody agglutination.','المبدأ: تفاعل أنتيجين مع جسم مضاد = تلزن.'],
['Procedure: place separate blood samples on a typing card or slide → add Anti-A, Anti-B and Anti-D reagents to the corresponding samples → mix each sample using a separate applicator → observe for agglutination.','الخطوات: 3 نقط دم، نحط Anti-A وAnti-B وAnti-D، نقلّب كل واحدة بعصاية لوحدها، ونبص على التلزن.'],
['Interpretation: agglutination (+) = corresponding antigen is present; no agglutination (−) = corresponding antigen is absent.','التلزن (+) = الأنتيجين موجود. مفيش تلزن = مش موجود.']],
tip:'التلزن بيبان نقط حمرا متكتلة (زي الرمل). المفيش تلزن بيبان نقطة ناعمة متجانسة.'},
{t:'Reading the results',img:['s5-17'],star:1,tbl:{head:['Agglutination with','Blood group'],rows:[
['Anti-A','A−'],['Anti-B','B−'],['Anti-A & Anti-B','AB−'],['Anti-A & Anti-D','A+'],['Anti-B & Anti-D','B+'],['Anti-A & Anti-B & Anti-D','AB+'],['Anti-D','O+'],['None','O−']]},
tip:'اقرا كل دايرة لوحدها: A اتلزن؟ يبقى فيه أنتيجين A. B اتلزن؟ فيه B. D اتلزن؟ يبقى موجب. ومفيش ولا تلزن = O سالب.'},
{t:'Key takeaways',img:['s5-18'],pts:[
['ABO system: based on the presence or absence of A and B antigens.','ABO على أنتيجين A وB.'],
['Rh system: determined by the presence or absence of the D antigen.','Rh على أنتيجين D.'],
['Blood compatibility: essential for safe blood transfusion.','التوافق ضروري لنقل الدم.'],
['Agglutination (+) indicates the presence of the corresponding antigen.','التلزن = الأنتيجين موجود.'],
['Blood typing uses Anti-A, Anti-B and Anti-D reagents.','الكواشف: Anti-A وAnti-B وAnti-D.']]},
{t:'Assignment answers',img:['s5-19','s5-20','s5-21'],pts:[
['Q1: AB+ ← all 8 groups (A±, B±, AB±, O±) · A− ← A−, O− · B− ← B−, O− · O+ ← O+, O−.','إجابة س1 (باستخدام جدول النقل + قاعدة Rh).'],
['Q2: AB → antigens A and B, antibodies none · A → antigen A, antibody B (anti-B) · B → antigen B, antibody A (anti-A) · O → antigen none, antibodies A and B.','إجابة س2 من جدول الأنتيجينات.'],
['Q3 (cards): A, B, D all agglutinated = AB+ · A + D = A+ · B + D = B+ · D only = O+ · A + B only = AB− · A only = A− · B only = B− · none = O−.','إجابة س3: نفس قاعدة قراية الكارت.']]}
]});
