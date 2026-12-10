/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي، ولن تقدر على أن تأخذه سوى باستئذانه أولًا. */
/* Every fact below is taken from the 9 lectures. Lines marked LINK or ANALOGY are explanation aids, labelled as such on screen. */
const LECNAME={l1:'محاضرة 1',l2:'محاضرة 2',l3:'محاضرة 3',l4:'محاضرة 4',l5:'محاضرة 5',l6:'محاضرة 6 Cell Cycle',l7:'محاضرة 7 Molecular',la:'Apoptosis',lc:'Cancer'};

/* ================= SUB-PATHWAYS (ordered chains) ================= */
const PATHS={
 rep:{t:'DNA Replication',ar:'نسخ الـ DNA',lec:'l7',where:'Nucleus · S phase',color:'#12865a',
  intro:'Semi-conservative: each new DNA = one old strand + one new strand. 3 steps: Initiation → Elongation → Termination.',
  steps:[
   {n:'DNA helicase',e:1,ph:'Initiation',d:'Unwinds the double helix by breaking the hydrogen bonds at replication origins → replication fork.',a:'بيفك الشريطين عن بعض (بيكسر روابط الهيدروجين) فيتعمل replication fork.'},
   {n:'SSB (single-stranded binding proteins)',e:0,ph:'Initiation',d:'Keep the parental DNA helix unwound.',a:'بروتينات بتمسك الشريطين مفتوحين عشان ما يقفلوش تاني.'},
   {n:'Topoisomerase / DNA gyrase',e:1,ph:'Initiation',d:'Prevents the DNA from becoming tangled or supercoiled. Topoisomerase in eukaryotes, DNA gyrase in prokaryotes.',a:'بيمنع الـ DNA يتلخبط أو يتلف زيادة. Topoisomerase في حقيقيات النواة، وGyrase في البكتيريا.'},
   {n:'RNA primase',e:1,ph:'Initiation',d:'Builds an RNA primer on the parent strand to initiate DNA replication.',a:'بيحط «بادئ» من RNA عشان النسخ يبدأ منه.'},
   {n:'DNA polymerase III',e:1,ph:'Elongation',d:'Adds complementary nucleotides (A–T, G–C), only in the 5′→3′ direction. Leading strand: continuous. Lagging strand: Okazaki fragments (discontinuous).',a:'بيبني الشريط الجديد 5′→3′ بس. الـ leading متصل، والـ lagging على هيئة قطع Okazaki.'},
   {n:'DNA polymerase I',e:1,ph:'Elongation',d:'After replication, the RNA primers are degraded by Polymerase I.',a:'بيشيل الـ RNA primers.'},
   {n:'DNA ligase',e:1,ph:'Elongation',d:'Closes the Okazaki fragments together, creating a continuous strand.',a:'بيلحم قطع Okazaki ببعض فيبقى الشريط متصل.'},
   {n:'Termination',e:0,ph:'Termination',d:'Two new double helices have been made from the original parental DNA.',a:'خلاص: بقى عندنا 2 DNA جداد.'}]},
 tx:{t:'Transcription',ar:'النسخ إلى mRNA',lec:'l7',where:'Nucleus',color:'#0f766e',
  intro:'Step 1 of protein synthesis: a segment of DNA is copied into mRNA.',
  steps:[
   {n:'Partial unwinding',e:0,d:'The DNA is partially unwound at the portion that codes for the needed protein.',a:'الـ DNA بيتفك في الحتة اللي فيها الجين المطلوب بس.'},
   {n:'RNA polymerase',e:1,d:'Creates a complementary strand of mRNA, using only one DNA strand as template; elongates 5′→3′ until a stop message. RNA uses uracil instead of thymine (TTGCAC → AACGUG).',a:'بيعمل mRNA من شريط واحد بس، وبيحط U بدل T.'},
   {n:'Codons',e:0,d:'Nucleotides are read in groups of three; each group is a codon that codes for an amino acid.',a:'كل 3 قواعد = codon.'},
   {n:'Release & exit',e:0,d:'At the stop codon mRNA is released, DNA rewinds, mRNA passes through a nuclear pore to ribosomes (cytoplasm or RER).',a:'الـ mRNA بيخرج من ثقب في النواة ويروح للريبوسومات.'}]},
 tl:{t:'Translation',ar:'الترجمة إلى بروتين',lec:'l7',where:'Ribosomes (cytoplasm / RER)',color:'#2456d6',
  intro:'Step 2: the mRNA sequence is translated into a sequence of amino acids.',
  steps:[
   {n:'1. Activation of amino acids',e:0,d:'Amino acids in the cytoplasm are inactive; ATP is required for activation.',a:'الأحماض الأمينية بتتنشط بالـ ATP.'},
   {n:'2. Charging of tRNA',e:0,d:'Each activated amino acid is transferred to its specific tRNA by formation of an ester bond.',a:'كل حمض أميني بيركب الـ tRNA بتاعه برابطة ester.'},
   {n:'3. Initiation (IFs)',e:0,d:'All proteins start with methionine. Initiation factors (IFs) dissociate the ribosome; small subunit binds Met-tRNA with mRNA; large subunit joins → initiation complex.',a:'البداية دايمًا methionine، والـ IFs بيفصلوا الريبوسوم ويركّبوا الـ initiation complex.'},
   {n:'4. Elongation',e:0,d:'Ester bond between first amino acid and tRNA is cut; amino acids form peptide bonds; two GTP hydrolyzed per amino acid.',a:'روابط peptide، و2 GTP لكل حمض أميني.'},
   {n:'5. Termination',e:0,d:'Ribosome reaches a stop codon (UAA, UAG or UGA) — non-coding, protein synthesis terminates.',a:'عند UAA أو UAG أو UGA بيقف.'}]},
 mit:{t:'Mitosis & Cytokinesis',ar:'الانقسام الميتوزي',lec:'l6',where:'M phase',color:'#7c3aed',
  intro:'Five phases + cytokinesis. Result: two daughter cells genetically identical to the mother cell.',
  steps:[
   {n:'Prophase',e:0,d:'Nucleolus & cytoskeleton disappear; chromosomes condense (two chromatids at the centromere); centrosomes migrate to opposite poles forming the mitotic spindle; nuclear envelope breaks up.',a:'التكثيف وتكوين المغزل وكسر غلاف النواة.'},
   {n:'Prometaphase',e:0,d:'Kinetochores attach to kinetochore fibers (microtubules of the spindle).',a:'الـ kinetochore يمسك في خيوط المغزل.'},
   {n:'Metaphase',e:0,d:'46 d-chromosomes maximally condensed and aligned at the center of the cell.',a:'الكروموسومات في النص، وأوضح شكل ليها.'},
   {n:'Anaphase',e:0,d:'Centromeres split; sister chromatids separate and move to opposite poles; poles move farther apart.',a:'الكروماتيدات بتتفصل وتروح للقطبين.'},
   {n:'Telophase',e:0,d:'Spindle dissociates; chromosomes disperse; nuclear envelope reassembles; cleavage furrow appears.',a:'رجوع غلاف النواة وظهور الـ cleavage furrow.'},
   {n:'Cytokinesis (actin + myosin)',e:0,d:'A contractile ring of actin and myosin deepens the cleavage furrow and pinches the cell into two identical daughter cells.',a:'حلقة actin وmyosin بتقسم السيتوبلازم.'}]},
 ext:{t:'Extrinsic pathway',ar:'المسار الخارجي للـ Apoptosis',lec:'la',where:'Receptor-mediated',color:'#c2410c',
  intro:'External stimulus. TNF from immune cells (after ionizing radiation, high temperature, viral infection, chemotherapy).',
  steps:[
   {n:'TNF',e:0,d:'Tumor necrosis factor: extracellular messenger protein from immune cells.',a:'الإشارة اللي جاية من برة.'},
   {n:'TNFR1 (death domain)',e:0,d:'TNF binds the transmembrane receptor TNFR1 → conformational change; cytoplasmic “death domain”.',a:'المستقبل على الغشاء، وفيه death domain.'},
   {n:'TRADD + RIP1K',e:0,d:'Activated receptor binds TRADD and the kinase RIP1K.',a:'بروتينات بتتربط بالمستقبل.'},
   {n:'FADD + procaspase-8 → DISC',e:0,d:'RIP1K associates with FADD and procaspase-8 → Death-Inducing Signaling Complex (DISC); two procaspase molecules cleave each other.',a:'الـ DISC = TRADD + RIP1K + FADD + procaspase-8.'},
   {n:'Caspase-8 (initiator)',e:1,d:'Active caspase-8, an initiator caspase.',a:'أول caspase نشط في الطريق ده.'},
   {n:'Caspase-3 (executioner)',e:1,d:'Caspase-8 activates procaspase-3 → caspase-3, which initiates degradation of the cell.',a:'المنفّذ.'}]},
 int:{t:'Intrinsic pathway',ar:'المسار الداخلي للـ Apoptosis',lec:'la',where:'Mitochondria-mediated',color:'#c2362b',
  intro:'Internal stimuli: irreparable genetic damage, hypoxia, very high cytosolic Ca²⁺, viral infection, severe oxidative stress.',
  steps:[
   {n:'BH3-only proteins (Bid, Bad, Puma, Bim)',e:0,d:'Absent or inhibited in a healthy cell; under stress they are expressed/activated: inhibit antiapoptotic Bcl-2 members or activate Bax/Bak.',a:'دول اللي بيقلبوا الميزان ناحية الموت.'},
   {n:'Bax / Bak (proapoptotic)',e:0,d:'Oligomerize in the outer mitochondrial membrane → channels → release of cytochrome c. (Antiapoptotic Bcl-2 and Bcl-xL protect the cell.)',a:'بيعملوا قنوات في غشاء الميتوكوندريا الخارجي.'},
   {n:'Cytochrome c',e:0,d:'Released from mitochondria into the cytosol.',a:'بيخرج للسيتوسول.'},
   {n:'Apoptosome',e:0,d:'Cytochrome c + Apaf-1 + procaspase-9, in the presence of ATP.',a:'الـ apoptosome محتاج ATP.'},
   {n:'Caspase-9 (initiator)',e:1,d:'Procaspase-9 is activated by joining the complex; does not require proteolytic cleavage.',a:'بيتنشط من غير ما يتقطع.'},
   {n:'Caspase-3 (executioner)',e:1,d:'Caspase-9 activates effector caspases such as caspase-3 → cell death by apoptosis.',a:'نفس المنفّذ بتاع المسار الخارجي.'}]},
 end:{t:'End of apoptosis',ar:'نهاية الخلية بهدوء',lec:'la',where:'Both pathways meet',color:'#16202c',
  intro:'Extrinsic and intrinsic pathways meet by activating the same executioner caspases.',
  steps:[
   {n:'Executioner caspase-3',e:1,d:'Cleaves proteins → cell shrinkage, DNA fragmentation, membrane blebbing.',a:'تكسير البروتينات.'},
   {n:'Apoptotic body',e:0,d:'Cell loses contact with neighbors, shrinks, disintegrates into a condensed membrane-enclosed apoptotic body.',a:'الخلية بتتحول لأجسام صغيرة مقفولة.'},
   {n:'Macrophages',e:0,d:'Apoptotic bodies are recognized by macrophages — no spilling of contents → no inflammation.',a:'الـ macrophages بتاكلها من غير التهاب.'}]},
 trans:{t:'Small-molecule transport',ar:'نقل المواد الصغيرة',lec:'l5',where:'Plasma membrane',color:'#c2410c',
  intro:'Passive (simple & facilitated diffusion) vs active transport.',
  steps:[
   {n:'Simple diffusion',e:0,d:'High → low concentration; no carrier proteins, no energy. e.g. O₂, CO₂, N₂, steroid hormones.',a:'من غير بروتين ولا طاقة.'},
   {n:'Facilitated diffusion',e:0,d:'Down the gradient through carrier or channel proteins; no energy; faster than simple diffusion for polar molecules and ions. e.g. glucose, amino acids.',a:'محتاج بروتين بس من غير طاقة.'},
   {n:'Active transport (Na⁺/K⁺ pump)',e:0,d:'Against the gradient; requires energy (usually ATP); carrier/pump proteins. Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in.',a:'ضد التركيز ومحتاج ATP.'}]}
};

/* ================= THE BIG MAP (one connected journey) ================= */
/* kind: st=station, cp=checkpoint, br=branch end */
const JOURNEY=[
 {id:'g0',k:'st',t:'G0',ar:'خلية مرتاحة',lec:['l6'],c:'#64748b',
  en:['Resting, non-dividing state (e.g. nerve cells, eye lens).','A growth-promoting signal is needed to go from G0 to G1.'],
  ar2:'الخلية خرجت من الدورة. عشان ترجع لازم توصلها إشارة نمو.'},
 {id:'g1',k:'st',t:'G1',ar:'النمو والشغل',lec:['l6','l7','l2','l3'],c:'#2456d6',sub:['tx','tl'],
  en:['Longest period: RNA and protein synthesis; the cell attains its full size and performs its function; centrosomes duplicate.'],
  ar2:'هنا بتتصنع الـ RNA والبروتينات. دوس على المسارات الفرعية تحت عشان تشوف الإنزيمات.',
  where:[['Nucleus','Transcription (RNA polymerase)','l2'],['RER ribosomes','Protein synthesis','l3'],['Golgi','Packing & modification','l3']],
  drv:'Cyclin–CDK: the “driver” of the cycle (cyclin binds CDK → phosphorylates key proteins).'},
 {id:'cp1',k:'cp',t:'G1 checkpoint',ar:'نقطة التفتيش الأولى',lec:['l6'],c:'#d97706',
  en:['Between G1 and S. Also called the restriction point (lecture MCQ).','Checks: appropriate cellular growth, no DNA damage.'],
  ok:'S',bad:'DNA damage → p53 inhibits the cyclin–Cdk complex in G1 → the cell uses the delay to repair.',fail:'Damage cannot be repaired → apoptosis is promoted.',mut:'Mutated p53 → cell proceeds with damaged DNA → more mutations → malignant.'},
 {id:'s',k:'st',t:'S phase',ar:'نسخ الـ DNA',lec:['l6','l7','l4'],c:'#12865a',sub:['rep'],
  en:['DNA replication is restricted to the S phase.','DNA amount doubles but not the chromosomal number; d-chromosome = two chromatids at the centromere.'],
  ar2:'الـ DNA بيتنسخ هنا بالإنزيمات. افتح «نسخ الـ DNA» تحت.'},
 {id:'g2',k:'st',t:'G2',ar:'التحضير للانقسام',lec:['l6'],c:'#0891b2',
  en:['Proteins and energy essential to mitosis are stored.','Duplication of the centrosome is completed.'],
  ar2:'الخلية بتخزن بروتين وطاقة للانقسام.',link:'الطاقة دي ATP، والميتوكوندريا هي «محطة الطاقة» (محاضرة 2). الربط ده للفهم.'},
 {id:'cp2',k:'cp',t:'G2 checkpoint',ar:'نقطة التفتيش التانية',lec:['l6'],c:'#d97706',
  en:['Between G2 and M.','Checks: appropriate growth, proper DNA replication, no DNA damage.'],
  ok:'M',bad:'Cycle arrests (G1, S or G2) so the cell can repair the damage.',fail:'Damage cannot be repaired → apoptosis is promoted.'},
 {id:'m',k:'st',t:'M phase',ar:'الانقسام (حوالي ساعة)',lec:['l6','l3'],c:'#7c3aed',sub:['mit'],
  en:['Mitosis (5 phases) + cytokinesis. Usually lasts only an hour.'],
  ar2:'المغزل من microtubules (tubulin)، وحلقة الـ cytokinesis من actin وmyosin.',link:'الـ microtubules «Form spindle fibers» من جدول الـ cytoskeleton في محاضرة 3.'},
 {id:'cp3',k:'cp',t:'M checkpoint',ar:'نقطة التفتيش التالتة',lec:['l6'],c:'#d97706',
  en:['All chromosomes are properly attached to the mitotic spindle.'],
  ok:'Daughter cells',bad:'Chromosome alignment not properly completed → the cycle is stopped.',fail:'Mutations damaging checkpoint controls let cells with improperly attached chromosomes proceed.'},
 {id:'d',k:'st',t:'Daughter cells',ar:'خليتين زي بعض',lec:['l6'],c:'#2456d6',
  en:['Cyclin destruction → CDKs inactivated → nuclear envelope reassembly, chromosome decondensation, exit from mitosis.','Two genetically identical daughter cells (46 chromosomes each) → G1 again or G0.'],
  ar2:'الدورة بتقفل وترجع من الأول.'}
];
const BRANCHES=[
 {id:'apo',t:'Apoptosis',ar:'موت مبرمج منظم',c:'#c2362b',lec:'la',sub:['ext','int','end'],
  en:['Programmed cell death: normal, neat and orderly; requires ATP; no inflammation.','Eliminates cells with genomic damage, because that damage can result in cancer.'],
  link:'Bid → tBid (by caspase-8) links the extrinsic to the intrinsic pathway.'},
 {id:'nec',t:'Necrosis',ar:'موت بإصابة',c:'#78350f',lec:'la',
  en:['Pathological, induced by acute injury or disease.','Cell swells, membrane bursts, contents spill → inflammation. No ATP needed. Released enzymes are measured in serum for diagnosis.']},
 {id:'can',t:'Cancer',ar:'خلية خرجت عن السيطرة',c:'#16202c',lec:'lc',
  en:['Starts when a single cell accumulates DNA damage that it neither repairs nor self-destructs (apoptosis).','Driver mutations: oncogenes overactive (RAS, HER2), tumor suppressor genes inhibited (TP53), DNA repair genes fail (BRCA).','Too much Bcl-2 (protects from death) and too little or faulty p53 (triggers death).'],
  hall:['Own growth signals','Resist death','Telomerase → divide forever','VEGF → angiogenesis','Invade & spread','Changed energy production','Avoid immune system','Do not differentiate']}
];

/* ================= ENZYME / PROTEIN ID CARDS ================= */
/* g: group, e: 1 enzyme / 0 protein or complex (as described in the lectures) */
const ENZ=[
 ['DNA helicase','rep',1,'l7','Unwinds the double helix by breaking hydrogen bonds at replication origins.','بيفك الشريطين.'],
 ['SSB proteins','rep',0,'l7','Keep the parental DNA helix unwound.','بتمسك الشريطين مفتوحين.'],
 ['Topoisomerase / DNA gyrase','rep',1,'l7','Prevent DNA from becoming tangled or supercoiled (topoisomerase: eukaryotes; gyrase: prokaryotes).','بيمنع اللف الزيادة.'],
 ['RNA primase','rep',1,'l7','Builds an RNA primer on the parent strand to initiate replication.','بيحط الـ primer.'],
 ['DNA polymerase III','rep',1,'l7','Adds complementary nucleotides; works only 5′→3′.','بيبني الشريط الجديد.'],
 ['DNA polymerase I','rep',1,'l7','Degrades the RNA primers after replication.','بيشيل الـ primers.'],
 ['DNA ligase','rep',1,'l7','Joins Okazaki fragments into a continuous strand.','بيلحم القطع.'],
 ['DNA & RNA polymerases (nucleoplasm)','nuc',1,'l2','Present in the nucleoplasm (for DNA, mRNA and tRNA synthesis). The nucleolus has RNA polymerase but no DNA polymerase.','النيوكليولس فيه RNA polymerase بس.'],
 ['RNA polymerase','tx',1,'l7','Creates the complementary mRNA strand from one DNA template, 5′→3′.','بيعمل الـ mRNA.'],
 ['Initiation factors (IFs)','tl',0,'l7','Dissociate the large and small ribosomal subunits at initiation.','بيبدأوا الترجمة.'],
 ['tRNA','tl',0,'l4','Transports amino acids to the ribosome (15% of cellular RNA). Not an enzyme.','بيوصّل الأحماض الأمينية. مش إنزيم.'],
 ['Cyclins','cyc',0,'l6','Proteins that accumulate during interphase and are destroyed during mitosis.','بيتجمع ويتكسر.'],
 ['CDKs (cyclin-dependent kinases)','cyc',1,'l6','Protein kinases activated upon binding cyclin; the “driver” of the cycle; phosphorylate key proteins.','السوّاق.'],
 ['p53 (TP53)','cyc',0,'l6','Tumor suppressor: after DNA damage inhibits the cyclin–Cdk complex in G1; triggers death. Mutated/faulty in cancer.','الفرامل.'],
 ['TNF / TNFR1','ext',0,'la','TNF (from immune cells) binds the receptor TNFR1, which has a death domain.','بداية المسار الخارجي.'],
 ['TRADD · RIP1K · FADD','ext',0,'la','Adaptor/signaling proteins; with procaspase-8 they form the DISC.','مكونات الـ DISC.'],
 ['Caspase-8','ext',1,'la','Initiator caspase of the extrinsic pathway; activates caspase-3; converts Bid → tBid.','initiator.'],
 ['Bax / Bak','int',0,'la','Proapoptotic Bcl-2 members; oligomerize in the OMM → cytochrome c release.','بيفتحوا الميتوكوندريا.'],
 ['Bcl-2 / Bcl-xL','int',0,'la','Antiapoptotic Bcl-2 members (protect from apoptosis). Bcl-2 is called an oncogene in the cancer lecture.','بيحموا من الموت.'],
 ['BH3-only: Bid, Bad, Puma, Bim','int',0,'la','Promote apoptosis indirectly: inhibit antiapoptotic members or activate Bax/Bak.','بيقلبوا الميزان.'],
 ['tBid','int',0,'la','Made from Bid by caspase-8; moves to mitochondria and promotes Bax/Bak.','الرابط بين المسارين.'],
 ['Cytochrome c · Apaf-1','int',0,'la','Form the apoptosome with procaspase-9 (with ATP).','الـ apoptosome.'],
 ['Caspase-9','int',1,'la','Initiator caspase of the intrinsic pathway; activated in the apoptosome without proteolytic cleavage.','initiator.'],
 ['Caspase-3','end',1,'la','Executioner (effector) caspase: shrinkage, DNA fragmentation, blebbing. Meeting point of both pathways.','المنفّذ.'],
 ['Telomerase','can',0,'lc','Lets cancer cells multiply forever; healthy cells lack it.','الخلود.'],
 ['VEGF','can',0,'lc','Released by cancer cells → nearby blood vessels grow (angiogenesis).','أوعية جديدة.'],
 ['Cathepsins','org',1,'l2','Lysosomal proteases; help tumor cells break down the extracellular matrix → invasion & metastasis.','بتساعد على الانتشار.'],
 ['Acid phosphatase','org',1,'l2','Marker enzyme of lysosomes.','علامة الليسوسوم.'],
 ['Catalase / peroxidase','org',1,'l2','Metabolize H₂O₂ made by peroxisomal oxidases.','بتعادل H₂O₂.'],
 ['Porin','org',0,'l2','Channels in the outer mitochondrial membrane: substances < 10,000 M.wt diffuse freely.','قنوات الغشاء الخارجي.'],
 ['Tubulin','cyt',0,'l3','Building block of microtubules (spindle fibers, cilia, flagella).','المغزل.'],
 ['Actin & myosin','cyt',0,'l6','Contractile ring of cytokinesis (actin also = microfilaments, lecture 3).','حلقة القسمة.'],
 ['Na⁺/K⁺ pump','mem',0,'l5','Active transport: 3 Na⁺ out, 2 K⁺ in, using ATP.','مضخة.'],
 ['GLUTs','mem',0,'l5','Glucose transporters — example of a uniport system.','uniport.']
];
const ENZG={rep:'نسخ الـ DNA',nuc:'النواة',tx:'Transcription',tl:'Translation',cyc:'دورة الخلية',ext:'Apoptosis خارجي',int:'Apoptosis داخلي',end:'نهاية Apoptosis',can:'Cancer',org:'العضيات',cyt:'الهيكل الخلوي',mem:'الغشاء'};

/* ================= WHAT IF ? (each answer + its sentence from the lecture) ================= */
const WHATIF=[
 ['G1 checkpoint finds DNA damage.','p53 inhibits the cyclin–Cdk complex in G1 → the cell uses the delay to repair the damage.','تعدّي على طول لـ S','تقف وتصلّح (p53 يوقف cyclin–Cdk)','تعمل necrosis فورًا',1,'l6','DNA damage leads to the synthesis of proteins such as p53 that directly inhibit the cyclin–Cdk complex in G1.'],
 ['The damage cannot be repaired.','Checkpoints promote apoptosis — irreparable genetic damage is a trigger of the intrinsic pathway.','Apoptosis (المسار الداخلي)','الخلية تكمل عادي','Necrosis',0,'l6 + la','(3) Promote apoptosis if damage cannot be repaired. / Internal stimuli, such as irreparable genetic damage… trigger apoptosis by the intrinsic pathway.'],
 ['p53 is mutated.','Cells with damaged DNA proceed through the cycle, acquire more mutations → higher chance of becoming malignant.','الخلية تقف أكتر','الخلايا التالفة تعدّي وتبقى سرطانية',' مفيش أي تأثير',1,'l6','Mutations such as mutated p53 damage checkpoint controls… increasing the chance that they will become malignant.'],
 ['A chromosome is not attached to the spindle.','The M checkpoint stops the cycle until all chromosomes are properly attached.','الـ M checkpoint يوقف الدورة','الـ G1 checkpoint','الـ cytokinesis يكمل',0,'l6','Third Checkpoint (Mitosis or M checkpoint): All chromosomes are properly attached to the mitotic spindle.'],
 ['Cyclin is destroyed at the end of mitosis.','CDKs are inactivated → nuclear envelope reassembles, chromosomes decondense, the cell exits mitosis.','الـ CDK يتنشط أكتر','الـ CDK يقف والخلية تخرج من الـ mitosis','الـ DNA يتنسخ تاني',1,'l6','Following cyclin destruction, CDKs are inactivated, leading to nuclear envelope reassembly… and exit from mitosis.'],
 ['A G0 cell receives no growth signal.','It stays in G0 — a growth-promoting signal is required to go from G0 to G1.','تفضل في G0','تدخل S على طول','تموت',0,'l6','A cell must receive a growth‐promoting signal to proceed from G0 to the G1 phase.'],
 ['Caspase-8 is activated (extrinsic).','It activates caspase-3 AND converts Bid → tBid, which goes to mitochondria and promotes Bax/Bak (joins the intrinsic pathway).','يشغّل caspase-3 بس','يشغّل caspase-3 ويحوّل Bid لـ tBid','يقفل الميتوكوندريا',1,'la','Active caspase-8 can also activate a specific protein (Bid to tBid). tBid moves to the mitochondria and promotes Bax/Bak activity.'],
 ['Bax/Bak oligomerize in the outer mitochondrial membrane.','Channels form → cytochrome c is released → apoptosome (with Apaf-1 + procaspase-9 + ATP) → caspase-9 → caspase-3.','Cytochrome c يخرج ← apoptosome','الـ DISC يتكوّن','الخلية تنتفخ وتنفجر',0,'la','…forming channels that increase the permeability of the OMM and promote the release of cytochrome c.'],
 ['A cell has too much Bcl-2 and faulty p53.','It escapes death — typical of cancer cells.','بتموت أسرع','بتهرب من الموت (صفة السرطان)','بتدخل G0',1,'lc','Cancer cells often contain too much Bcl‐2 and too little, or faulty, p53.'],
 ['A cell dies by necrosis instead of apoptosis.','Membrane bursts, contents spill → inflammation; enzymes appear in serum (used in diagnosis).','مفيش التهاب','التهاب وإنزيمات في الدم','الـ macrophages تاكلها بهدوء',1,'la','Necrotic cells have ruptured cell membranes… often inducing an inflammatory response.'],
 ['RNA primers remain on the lagging strand.','DNA polymerase I degrades them, then DNA ligase joins the Okazaki fragments.','Pol I يشيلها والـ ligase يلحم','Helicase يشيلها','تفضل كده',0,'l7','After replication, the RNA primers are degraded by Polymerase I. These fragments are then closed together by DNA ligase.'],
 ['The ribosome reaches UAG.','Termination — UAA, UAG and UGA are stop codons that code for no amino acid.','يضيف methionine','الترجمة تقف','يبدأ من الأول',1,'l7','Termination happens when the ribosome reaches one of the three stop codons (UAA, UAG or UGA).'],
 ['One lysosomal enzyme is missing.','Materials accumulate in the cell → lysosomal diseases such as Tay-Sachs and Gaucher.','Zellweger','Tay-Sachs / Gaucher','Diabetes',1,'l2','Lack of one or more of lysosomal enzymes causes accumulation… Tay-Sachs disease & Gaucher disease.'],
 ['A cell has no peroxisomes.','Zellweger’s syndrome.','Zellweger’s syndrome','Gaucher','Arthritis',0,'l2','Lack of peroxisomes result in Zellweger\'s syndrome.'],
 ['Insulin is processed wrongly in the Golgi.','Some cases of diabetes (zinc is added to proinsulin in the Golgi to form active insulin).','Some cases of diabetes','Tay-Sachs','Cancer',0,'l3','Some cases of diabetes are due to defective processing of insulin in Golgi complex.'],
 ['An RBC is put in a hypotonic solution.','Water enters → the cell swells and may burst (lysed).','بتنكمش','بتنتفخ وممكن تنفجر','مفيش تغيير',1,'l5','Hypotonic solution… Lysed (cell swells and may burst).'],
 ['A tumor releases VEGF.','Nearby blood vessels grow (angiogenesis) → oxygen and nutrients for the tumor.','Angiogenesis','Apoptosis','Differentiation',0,'lc','Cancer cells release a tiny protein called VEGF that informs nearby blood vessels to grow (angiogenesis).'],
 ['A tumor is still localized vs. it metastasized.','Localized: usually curable by surgery. Metastases: no longer responsive to surgical removal.','الاتنين يتشالوا جراحة بنفس السهولة','المحلي يتشال جراحة، والمنتشر لأ','المنتشر أسهل',1,'lc','As long as the growth of the tumor remains localized, the disease can usually be treated and cured by surgical removal.']
];

/* ================= DON'T MIX THEM UP ================= */
const CONFUSE=[
 ['Nucleus','Nucleolus','DNA replication & transcription; double envelope','rRNA synthesis & ribosomal subunits; no membrane; no DNA polymerase'],
 ['G1','G0','Longest phase; grows, works, makes RNA & protein','Resting, non-dividing; needs a signal to re-enter'],
 ['Prophase','Prometaphase','Condensation, spindle forms, envelope breaks','Kinetochores attach to kinetochore fibers'],
 ['Metaphase','Anaphase','Chromosomes aligned at center, maximally condensed','Centromeres split, chromatids separate'],
 ['G1 checkpoint','G2 checkpoint','G1/S: growth, no DNA damage','G2/M: growth, proper replication, no damage'],
 ['DNA pol III','DNA pol I','Adds nucleotides 5′→3′','Degrades RNA primers'],
 ['Leading strand','Lagging strand','Continuous','Okazaki fragments (discontinuous), joined by ligase'],
 ['Transcription','Translation','DNA → mRNA, nucleus, RNA polymerase','mRNA → protein, ribosomes, tRNA'],
 ['Caspase-8 / 9','Caspase-3','Initiators (extrinsic / intrinsic)','Executioner (both pathways)'],
 ['DISC','Apoptosome','Extrinsic: TRADD, RIP1K, FADD, procaspase-8','Intrinsic: cytochrome c, Apaf-1, procaspase-9, ATP'],
 ['Bax / Bak','Bcl-2 / Bcl-xL','Proapoptotic','Antiapoptotic'],
 ['Apoptosis','Necrosis','Condensation, intact membrane, ATP, no inflammation','Swelling, burst membrane, no ATP, inflammation'],
 ['Oncogene','Tumor suppressor','RAS, HER2, Bcl-2 — overactive in cancer','TP53 — inhibited in cancer'],
 ['Carcinoma','Sarcoma','Skin / tissues lining organs','Bone, cartilage, fat, muscle'],
 ['Cytoplasm','Cytosol','Cytosol + organelles + cytoskeleton','Fluid part only'],
 ['Rough ER','Smooth ER','Ribosomes; protein factory','No ribosomes; lipids & detox; microsomes'],
 ['Lysosome','Peroxisome','Hydrolytic enzymes, pH ~5, acid phosphatase','Oxidases, H₂O₂, catalase'],
 ['Symport','Antiport','Two solutes same direction','Two solutes opposite directions'],
 ['Stable cells','Labile cells','Liver: divide when stimulated','Blood stem cells, skin & GIT epithelia: high mitotic activity']
];
