SEC.push({id:'s8',no:'8',title:'DNA & RNA Extraction',ar:'استخلاص الـ DNA والـ RNA',color:'#0e7c86',
intro:'الأحماض النووية (التركيب والوظيفة)، خطوات الاستخلاص الأربعة، الطرق الكيميائية (ومين بيستخدم لإيه)، وفي الآخر الحسابات: النقاوة A260/A280 والتركيز والكمية. الحسابات دي أكيد في الامتحان، فاتدرب عليها في "الحاسبة".',
cards:[
{t:'Nucleic acid',img:['s8-02','s8-03'],star:1,pts:[
['A long molecule (polymer) made of repeating units called nucleotides.','بوليمر طويل من وحدات اسمها نيوكليوتيدات.'],
['Two main types: deoxyribonucleic acid (DNA), which encodes genetic blueprints, and ribonucleic acid (RNA).','نوعين: DNA (المخطط الوراثي) وRNA.'],
['Each nucleotide = a phosphate group + a 5-carbon sugar (deoxyribose in DNA, ribose in RNA) + a nitrogenous base.','النيوكليوتيد = فوسفات + سكر خماسي (deoxyribose في DNA وribose في RNA) + قاعدة نيتروجينية.'],
['Figure: DNA bases A, T, G, C (A–T, G–C base pairs; 2\'-deoxyribose) · RNA bases A, U, G, C (ribose).','RNA فيه Uracil بدل Thymine.']],
tip:'RNA: Ribose + Uracil. DNA: Deoxyribose + Thymine.'},
{t:'Functions of nucleic acids',img:['s8-04'],star:1,pts:[
['1. They are responsible for heredity.','مسؤولة عن الوراثة.'],
['2. Nucleic acids (both DNA and RNA) control protein synthesis in a cell: DNA codes the message, while RNA performs the actual synthesis.','بيتحكموا في تصنيع البروتين: الـ DNA بيكتب الرسالة، والـ RNA بينفذ.']]},
{t:'Nucleic acid extraction',img:['s8-05','s8-06'],star:1,pts:[
['A foundational process in molecular biology, involving the isolation and purification of DNA or RNA from biological samples.','الاستخلاص: عزل وتنقية الـ DNA أو RNA من عينات بيولوجية.'],
['Often the first step in numerous scientific investigations, enabling researchers to access the genetic material within cells, followed by purification and quantification.','غالبًا أول خطوة، وبعدها تنقية وقياس كمية.'],
['Sources: blood, saliva, tissue biopsies, hair follicles and urine.','المصادر: دم، لعاب، عينات أنسجة، بصيلات شعر، بول.']]},
{t:'General steps of extraction',img:['s8-07'],star:1,pts:[
['1. Cell disruption.','1. تكسير الخلايا.'],
['2. Removal of membrane lipids, proteins and other unwanted material.','2. إزالة الدهون والبروتين والحاجات غير المرغوبة.'],
['3. Nucleic acid purification.','3. تنقية الحمض النووي.'],
['4. Nucleic acid concentration.','4. تركيز الحمض النووي.']],
tip:'كسّر ← نضّف ← نقّي ← ركّز.'},
{t:'Extraction methods (for knowledge)',img:['s8-08'],pts:[
['Chemically driven methods: guanidinium thiocyanate-phenol-chloroform extraction · cesium chloride (CsCl) gradient centrifugation with ethidium bromide (EtBr) · cetyltrimethylammonium bromide (CTAB) extraction · Chelex extraction · alkaline extraction · purification of poly(A)+ RNA by oligo(dT)-cellulose chromatography.','الطرق الكيميائية (للمعرفة).'],
['Solid-phase nucleic acid extraction: silica matrices · glass particles · diatomaceous earth · magnetic beads · anion exchange material · cellulose matrix.','طرق الطور الصلب (للمعرفة).']]},
{t:'Choosing the extraction method',img:['s8-09'],star:1,pts:[
['Factors: 1. sample type and its volume 2. processing speed 3. required amount of DNA/RNA 4. required purity of DNA/RNA 5. ease of operation 6. cost of preparation 7. dangerous reagents.','7 عوامل لاختيار الطريقة: نوع وحجم العينة، السرعة، الكمية المطلوبة، النقاوة المطلوبة، السهولة، التكلفة، الكواشف الخطرة.']]},
{t:'Chemical extraction methods',img:['s8-10','s8-11'],star:1,tbl:{head:['Method','Use'],rows:[
['Phenol-chloroform extraction','General-purpose DNA and RNA extraction; suitable for tissues, cultured cells and liquid samples; research requiring high-purity nucleic acids'],
['Guanidinium thiocyanate-phenol-chloroform (e.g., TRIzol)','Commonly used for RNA isolation; particularly suitable for cells and tissues; widely used in gene expression studies'],
['Chelex® extraction','Forensic DNA extraction (hair, blood stains, buccal swabs); quick and simple DNA preparation for PCR']]},
tip:'جريمة = Chelex. RNA = TRIzol. نقاوة عالية عامة = Phenol-chloroform.'},
{t:'Nucleic acid analysis',img:['s8-12'],star:1,pts:[
['DNA or RNA is characterized using several methods for assessing quality, quantity and molecular size.','بنقيس الجودة والكمية والحجم الجزيئي.'],
['1. UV spectrophotometry 2. Agarose gel electrophoresis 3. Fluorometry 4. Colorimetric blotting.','4 طرق.']]},
{t:'Purity (quality) by UV spectrophotometry',img:['s8-13'],star:1,pts:[
['260 nm: nucleic acids (DNA and RNA) absorb UV light.','260 نانومتر: الأحماض النووية بتمتص.'],
['280 nm: proteins absorb UV light.','280 نانومتر: البروتين بيمتص.'],
['Purity = A260/A280 ratio: pure DNA ≈ 1.8 · pure RNA ≈ 2.','النقاوة: DNA نقي حوالي 1.8، وRNA نقي حوالي 2.']],
tip:'الرقم الواطي عن 1.8 معناه فيه بروتين ملوث.'},
{t:'Concentration and quantity',img:['s8-14'],star:1,pts:[
['Concentration is determined using the Beer-Lambert law from the absorptivity constants: 50 for DNA and 40 for RNA.','ثابت الامتصاص: 50 للـ DNA و 40 للـ RNA.'],
['Concentration (ng/µL) = A260 × absorptivity constant × dilution factor.','التركيز = A260 × الثابت × معامل التخفيف.'],
['Purity: A260/A280 ≈ 1.8 for DNA and 2.0 for RNA.','النقاوة.'],
['Total amount / quantity (ng) = concentration (ng/µL) × sample volume (µL).','الكمية = التركيز × الحجم.']],
tip:'ng/µL = µg/mL (نفس القيمة). فلو الحجم بالـ mL، الكمية تطلع بالـ µg.'},
{t:'Worked example',img:['s8-15'],star:1,pts:[
['DNA diluted 1:100; A260 = 0.200, A280 = 0.100; volume = 0.1 mL.','المعطيات.'],
['Concentration = 0.200 × 50 × 100 = 1000 µg/mL.','التركيز = 1000.'],
['Quantity = 1000 × 0.1 mL = 100 µg.','الكمية = 100 ميكروجرام.'],
['Purity = 0.200 / 0.100 = 2.0.','النقاوة = 2.']]},
{t:'NanoDrop',img:['s8-16'],pts:[['The purity and concentration of nucleic acid can be determined automatically using NanoDrop.','جهاز NanoDrop بيحسب النقاوة والتركيز أوتوماتيك.']]},
{t:'Section questions (solved)',img:['s8-17','s8-18','s8-19'],star:1,pts:[
['Q1: DNA diluted 1:10, A260 = 0.560, A280 = 0.320 → purity = 0.560 / 0.320 = 1.75.','النقاوة 1.75 (أقل شوية من 1.8).'],
['Q2: RNA diluted 1:50, A260 = 0.30, A280 = 0.190, volume 0.5 mL → concentration = 0.30 × 40 × 50 = 600 µg/mL (ng/µL); yield = 600 × 0.5 = 300 µg. (Purity = 0.30/0.190 ≈ 1.58.)','التركيز 600، والكمية 300 ميكروجرام.'],
['Q3: criminal person blood → Chelex® extraction · RNA isolation → guanidinium thiocyanate-phenol-chloroform (TRIzol).','الجريمة Chelex، والـ RNA TRIzol.']]}
]});
