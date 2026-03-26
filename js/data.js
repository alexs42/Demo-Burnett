/**
 * Burnett Lab — Data Layer (Single Source of Truth)
 * Dr. Lindsey A. Burnett, MD, PhD
 * UC San Diego School of Medicine
 */

const LAB_DATA = {

  // ─── Lab Info ──────────────────────────────────────────────
  lab: {
    name: "Burnett Lab",
    tagline: "Translational Urogynecology Research",
    institution: "UC San Diego School of Medicine",
    department: "Department of Obstetrics, Gynecology & Reproductive Sciences",
    division: "Division of Urogynecology & Reconstructive Pelvic Surgery",
    address: "Leichtag Biomedical Research Building, 9500 Gilman Drive, La Jolla, CA 92093",
    clinicalAddress: "4520 Executive Drive, San Diego, CA 92121",
    phone: "(858) 534-2230",
    clinicalPhone: "(858) 657-8737",
    email: "liburnett@health.ucsd.edu",
    twitter: "@LindseyABurnett",
    twitterUrl: "https://x.com/LindseyABurnett",
    orcid: "https://orcid.org/0000-0002-6430-4498",
    googleScholar: "https://scholar.google.com/citations?user=-NVkQt4AAAAJ&hl=en",
    github: "https://github.com/lindseyburnett",
    labUrl: "https://obgyn.ucsd.edu/research/labs/burnett/index.html",
    ucsdProfile: "https://profiles.ucsd.edu/lindsey.burnett"
  },

  // ─── Mission & Vision ──────────────────────────────────────
  mission: "We apply molecular and cellular biology approaches to questions in urogynecology, advancing molecular insights into pelvic floor disorders through translational research. Our work bridges basic science discovery with clinical impact — from bench to bedside and back.",

  vision: "A future where pelvic floor disorders are understood at the molecular level, enabling precision therapies that restore function and quality of life for millions of women affected by childbirth injury, aging, and metabolic disease.",

  // ─── Research Themes ───────────────────────────────────────
  themes: [
    {
      id: "pelvic-muscle",
      title: "Pelvic Floor Muscle Biology & Birth Injury",
      color: "#006A96",
      icon: "muscle",
      summary: "Understanding how pregnancy remodels pelvic floor muscles — and what goes wrong during childbirth injury. We study the protective adaptations that pregnancy induces in pelvic floor muscle architecture, and why repeated birth injuries lead to long-term dysfunction.",
      detail: "Our lab has shown that pregnancy triggers remarkable protective adaptations in pelvic floor muscles, including changes in sarcomere architecture and proteomic signatures. When these protective mechanisms fail or are overwhelmed during delivery, the resulting injuries can cause lifelong pelvic organ prolapse and incontinence. We use preclinical rat models to study repeated birth injury and test novel interventions, including proregenerative extracellular matrix hydrogels that can mitigate pathological muscle changes. This work, published in Science Translational Medicine, represents a new frontier in biomaterial-based therapies for birth injury.",
      keyPubs: [39191364, 34801444, 37531414, 31047881]
    },
    {
      id: "urobiome",
      title: "Urinary Microbiome & Metabolomics",
      color: "#2DD4BF",
      icon: "microbiome",
      summary: "Mapping the urinary microbiome and metabolome in health and disease. We investigate how microbial communities and metabolic profiles in urine relate to recurrent UTI, and explore phage therapy as a novel treatment.",
      detail: "The urinary tract is not sterile — it harbors a complex microbial ecosystem (the 'urobiome') whose composition differs between healthy women and those with recurrent UTI. Our lab profiles these microbial communities alongside urinary metabolomics to identify signatures associated with disease. In collaboration with the Dorrestein lab at UCSD, we've established that urinary metabolomic profiles are robust to common storage conditions, enabling large-scale clinical studies. We are also pioneering phage therapy approaches for UTI, offering an alternative to antibiotics in an era of rising antimicrobial resistance.",
      keyPubs: [34036621, 39992370, 40358692]
    },
    {
      id: "metabolism",
      title: "Metabolism & Pelvic Floor Disorders",
      color: "#8B5CF6",
      icon: "metabolism",
      summary: "How obesity and metabolic dysfunction impact pelvic floor health. We study the molecular pathways linking diet-induced obesity to pelvic organ prolapse, incontinence, and altered immune environments during pregnancy.",
      detail: "Obesity is a major risk factor for pelvic floor disorders, yet the molecular mechanisms connecting metabolic dysfunction to pelvic pathology remain poorly understood. Our lab investigates how diet-induced obesity alters the immune environment during pregnancy and affects pelvic floor muscle recovery after birth injury. We combine animal models with clinical metabolomics to understand why women with metabolic syndrome face disproportionately higher rates of prolapse and incontinence. This work has direct implications for preventive strategies in an increasingly obese population.",
      keyPubs: [38564623, 31708240]
    },
    {
      id: "clinical",
      title: "Clinical Urogynecology & Health Equity",
      color: "#C41230",
      icon: "clinical",
      summary: "Improving clinical care through evidence-based practice, medical education, and equitable access. Our clinical research spans vulvodynia, postpartum pelvic health referral patterns, and surgical innovation.",
      detail: "Through the Pelvic Health After Birth (P-HAB) Program, we provide specialized care for complex postpartum conditions. Our research examines disparities in referral patterns for postpartum pelvic health, particularly among minority populations. We also study vulvodynia and vestibulodynia, investigating hormonal associations and patient experiences. Our clinical work extends to medical education — we've assessed resident comfort with sexual dysfunction management and advocate for improved training in this underserved area of women's health.",
      keyPubs: [41729774, 40048638, 40221919]
    },
    {
      id: "foundations",
      title: "Foundational Reproductive Biology",
      color: "#B87333",
      icon: "discovery",
      summary: "The PI's earlier discoveries in sperm chemotaxis, ion channel biology, and uterine cell signaling laid the groundwork for a career bridging basic science and clinical medicine.",
      detail: "Before transitioning to urogynecology, Dr. Burnett made foundational contributions to reproductive cell biology. During her PhD, she discovered and characterized allurin — the first vertebrate sperm chemoattractant — demonstrating cross-species activity from frogs to mammals. Her postdoctoral work at the University of Washington revealed a testicular-specific adenosine receptor (Adora3i2) with implications for male-directed contraception, and contributed to pharmacological characterization of CatSper channels essential for sperm hyperactivation. Her medical school research uncovered GPR30-mediated EMMPRIN release from uterine epithelial cells, linking estrogen signaling to embryo implantation. These diverse experiences in molecular biology, biophysics, and reproductive medicine uniquely inform her translational approach to pelvic floor research.",
      keyPubs: [22449486, 20732875, 23012390, 19718436]
    }
  ],

  // ─── PI ────────────────────────────────────────────────────
  pi: {
    name: "Lindsey A. Burnett",
    credentials: "MD, PhD",
    title: "Assistant Professor",
    role: "Principal Investigator & Director, P-HAB Program",
    photo: "images/team/burnett.png",
    email: "liburnett@health.ucsd.edu",
    orcid: "https://orcid.org/0000-0002-6430-4498",
    googleScholar: "https://scholar.google.com/citations?user=-NVkQt4AAAAJ&hl=en",
    twitter: "https://x.com/LindseyABurnett",
    bio: "Dr. Burnett is a physician-scientist and urogynecologist whose career spans an extraordinarily diverse arc of biology — from discovering the first vertebrate sperm chemoattractant during her PhD at Arizona State University, to characterizing sperm ion channels at the University of Washington, to her current focus on translational pelvic floor research at UC San Diego. She completed her MD at the University of Illinois College of Medicine, followed by OB/GYN residency and FPMRS fellowship at UCSD/Kaiser. As an RSDP Scholar, she bridges bench research with clinical care through the Pelvic Health After Birth (P-HAB) Program, which she directs. Her lab studies how pregnancy, obesity, and the microbiome influence pelvic floor health, using tools ranging from preclinical animal models to urinary metabolomics. She received the 2025 Dr. Pamela Mellon Excellence in Mentorship Award.",
    education: [
      { degree: "PhD, Molecular & Cellular Biology", institution: "Arizona State University" },
      { degree: "Postdoctoral Fellowship, Physiology & Biophysics", institution: "University of Washington" },
      { degree: "MD", institution: "University of Illinois College of Medicine" },
      { degree: "Residency, Obstetrics & Gynecology", institution: "UC San Diego / Kaiser" },
      { degree: "Fellowship, Female Pelvic Medicine & Reconstructive Surgery", institution: "UC San Diego / Kaiser" }
    ]
  },

  // ─── Team ──────────────────────────────────────────────────
  team: {
    staff: [
      {
        name: "Katelyn Fong",
        role: "Research Staff — P-HAB Program",
        photo: "images/team/fong.png",
        bio: "Katelyn supports research operations in the Pelvic Health After Birth Program. She has presented findings at the American Physiological Society meeting on pelvic floor muscle biology and birth injury outcomes."
      },
      {
        name: "Danahe Medina-Hernandez",
        role: "Lab Assistant",
        photo: "",
        email: "dmedinahernandez@health.ucsd.edu",
        bio: "Danahe provides essential laboratory support across the lab's research programs, maintaining experimental workflows and assisting with animal and tissue studies."
      }
    ],
    students: [
      {
        name: "Tiffany Aung",
        role: "Student Researcher",
        photo: "images/team/aung.png",
        bio: "Tiffany investigates molecular mechanisms underlying pelvic floor disorders. She has presented her research at the American Physiological Society annual meeting."
      },
      {
        name: "Ella Rust",
        role: "Student Researcher",
        photo: "images/team/rust.png",
        bio: "Ella's research focuses on pelvic floor muscle biology and recovery after birth injury. She presented at the American Physiological Society meeting alongside other Burnett Lab members."
      },
      {
        name: "Devika Rao",
        role: "Student Researcher",
        photo: "images/team/rao.jpg",
        bio: "Devika contributes to the lab's translational research program, bridging molecular findings with clinical observations in pelvic floor disorders."
      }
    ],
    alumni: [
      {
        name: "Megan Routzong",
        credentials: "PhD",
        formerRole: "Postdoctoral Scholar",
        currentPosition: "Assistant Professor, Department of Biomedical Engineering, UT Southwestern Medical Center",
        bio: "Megan's expertise in computational biomechanics of the female pelvis advanced the lab's understanding of pelvic floor mechanics. She received an NIH K99/R00 award during her time at UCSD."
      },
      {
        name: "Luna Glenn Reyes",
        formerRole: "CADRE Intern",
        currentPosition: "",
        bio: "Luna applied biostatistics approaches to analyze health disparities in postpartum pelvic floor referral patterns during a CADRE internship, featured in UC San Diego Today."
      }
    ]
  },

  // ─── Collaborators ─────────────────────────────────────────
  collaborators: [
    { name: "Marianna Alperin", credentials: "MD, MS", affiliation: "UC San Diego", area: "Pelvic floor muscle adaptations, biomaterials, birth injury models", theme: "pelvic-muscle" },
    { name: "Linda Brubaker", credentials: "MD, MS", affiliation: "UC San Diego", area: "Urinary microbiome, recurrent UTI", theme: "urobiome" },
    { name: "Pieter C. Dorrestein", credentials: "PhD", affiliation: "UC San Diego, Skaggs School of Pharmacy", area: "Metabolomics, urinary metabolomic profiling", theme: "urobiome" },
    { name: "Karen L. Christman", credentials: "PhD", affiliation: "UC San Diego, Bioengineering", area: "Extracellular matrix hydrogels for pelvic floor regeneration", theme: "pelvic-muscle" },
    { name: "Alan J. Wolfe", credentials: "PhD", affiliation: "Loyola University Chicago", area: "Urobiome composition, urinary microbiology", theme: "urobiome" },
    { name: "Stacy Aslam", credentials: "MD", affiliation: "UC San Diego", area: "Phage therapy for UTI", theme: "urobiome" },
    { name: "Catherine Putonti", credentials: "PhD", affiliation: "Loyola University Chicago", area: "Bacteriophage genomics", theme: "urobiome" },
    { name: "Charles Nager", credentials: "MD", affiliation: "UC San Diego (Emeritus)", area: "Urogynecology", theme: "clinical" }
  ],

  // ─── Publications (verified PMIDs, newest first) ───────────
  publications: [
    { year: 2026, title: "The association between hormonally mediated vestibulodynia and persistent urogenital symptoms: a retrospective chart review", authors: "Agrawal P, Kaba A, Nasseri R, An C, Burnett LA, Uloko M", journal: "J Sexual Medicine", pmid: "41729774", doi: "10.1093/jsxmed/qdag029", theme: "clinical" },
    { year: 2026, title: "Histomorphometry of the human dorsal nerve of the penis: analysis and clinical considerations", authors: "Ferrin PC, Uloko M, Burnett L, Hunter DA, Peters BR", journal: "J Sexual Medicine", pmid: "41689817", doi: "10.1093/jsxmed/qdag039", theme: "clinical" },
    { year: 2025, title: "Environmental and maternal imprints on infant gut metabolic development", authors: "Kvitne KE, Allaband C, Onuora JC, Perry D, ... Burnett LA, ..., Knight R", journal: "Cell Host & Microbe", pmid: "41308639", doi: "10.1016/j.chom.2025.11.002", theme: "urobiome" },
    { year: 2025, title: "A resource to empirically establish drug exposure records directly from untargeted metabolomics data", authors: "Zhao HN, Kvitne KE, Brungs C, ... Burnett LA, et al.", journal: "Nature Communications", pmid: "41366203", doi: "10.1038/s41467-025-65993-5", theme: "urobiome" },
    { year: 2025, title: "Fecal microbial and metabolic signatures in children with very early onset inflammatory bowel disease", authors: "Kvitne KE, Zuffa S, ... Burnett LA, et al.", journal: "NPJ Biofilms & Microbiomes", pmid: "41476253", doi: "10.1038/s41522-025-00899-0", theme: "urobiome" },
    { year: 2025, title: "Phage Therapy for Urinary Tract Infections: Progress and Challenges Ahead", authors: "Morgan CJ, Atkins H, Wolfe AJ, Brubaker L, Aslam S, Putonti C, Doud MB, Burnett LA", journal: "Int Urogynecol J", pmid: "40358692", doi: "10.1007/s00192-025-06136-8", theme: "urobiome" },
    { year: 2025, title: "Urinary Metabolomic Profile is Minimally Impacted by Common Storage Conditions and Additives", authors: "Weldon KC, Panitchpakdi M, Caraballo-Rodriguez AM, Wolfe AJ, Dorrestein PC, Brubaker L, Burnett LA", journal: "Int Urogynecol J", pmid: "39992370", doi: "10.1007/s00192-025-06069-2", theme: "urobiome" },
    { year: 2025, title: "Markers of mitochondrial function and oxidative metabolism in skeletal muscle do not display intrinsic circadian regulation in female mice", authors: "Fitzgerald LS, Reynoso Spurrier CS, ... Burnett LA, ..., Schenk S", journal: "Am J Physiol Endocrinol Metab", pmid: "41060722", doi: "10.1152/ajpendo.00027.2025", theme: "metabolism" },
    { year: 2025, title: "Assessing comfort levels with female sexual dysfunction among medical residents: a nationwide cross-sectional survey", authors: "Milazzo M, Kohut-Jackson A, ... Burnett L, Uloko M", journal: "J Sexual Medicine", pmid: "40221919", doi: "10.1093/jsxmed/qdaf071", theme: "clinical" },
    { year: 2025, title: "Understanding Patient Experiences of Vulvodynia Through Reddit: Qualitative Analysis", authors: "Grutman AJ, Perelmuter S, ... Burnett LA, Uloko M", journal: "JMIR Infodemiology", pmid: "40048638", doi: "10.2196/63072", theme: "clinical" },
    { year: 2024, title: "Repeated birth injuries lead to long-term pelvic floor muscle dysfunction in the preclinical rat model", authors: "Duran P, Zelus EI, Burnett LA, Christman KL, Alperin M", journal: "Am J Obstet Gynecol", pmid: "39191364", doi: "10.1016/j.ajog.2024.08.036", theme: "pelvic-muscle" },
    { year: 2024, title: "Understanding the Role of Obesity and Metabolism in Pelvic Floor Disorders", authors: "Koenig JB, Burnett LA", journal: "Urogynecology", pmid: "38564623", doi: "10.1097/SPV.0000000000001478", theme: "metabolism" },
    { year: 2023, title: "Proregenerative extracellular matrix hydrogel mitigates pathological alterations of pelvic skeletal muscles after birth injury", authors: "Duran P, Boscolo Sesillo F, Cook M, Burnett L, ..., Christman KL, Alperin M", journal: "Science Translational Medicine", pmid: "37531414", doi: "10.1126/scitranslmed.abj3138", theme: "pelvic-muscle" },
    { year: 2023, title: "Laparoscopic Urogynecology: Principles and Practice", authors: "Nager CW, Burnett L", journal: "Urogynecology", pmid: "37695252", doi: "10.1097/SPV.0000000000001348", theme: "clinical" },
    { year: 2022, title: "Foundational science and mechanistic insights for a shared disease model: an expert consensus", authors: "Alperin M, Abramowitch S, Alarab M, ..., Burnett LA, ..., Northington GM", journal: "Int Urogynecol J", pmid: "35674811", doi: "10.1007/s00192-022-05253-y", theme: "pelvic-muscle" },
    { year: 2021, title: "Mechanisms governing protective pregnancy-induced adaptations of the pelvic floor muscles in the rat preclinical model", authors: "Rieger MM, Wong M, Burnett LA, Sesillo FB, Baynes BB, Alperin M", journal: "Am J Obstet Gynecol", pmid: "34801444", doi: "10.1016/j.ajog.2021.11.1353", theme: "pelvic-muscle" },
    { year: 2021, title: "Recurrent urinary tract infection: Association of clinical profiles with urobiome composition in women", authors: "Burnett LA, Hochstedler BR, Weldon K, Wolfe AJ, Brubaker L", journal: "Neurourol Urodyn", pmid: "34036621", doi: "10.1002/nau.24707", theme: "urobiome" },
    { year: 2021, title: "Urinary microbiota of women with recurrent urinary tract infection: collection and culture methods", authors: "Hochstedler BR, Burnett L, Price TK, Jung C, Wolfe AJ, Brubaker L", journal: "Int Urogynecol J", pmid: "33852041", doi: "10.1007/s00192-021-04780-4", theme: "urobiome" },
    { year: 2019, title: "Age-associated changes in the mechanical properties of human cadaveric pelvic floor muscles", authors: "Burnett LA, Cook M, Shah S, Wong M, Kado DM, Alperin M", journal: "J Biomechanics", pmid: "31708240", doi: "10.1016/j.jbiomech.2019.109436", theme: "pelvic-muscle" },
    { year: 2019, title: "Uncovering changes in proteomic signature of rat pelvic floor muscles in pregnancy", authors: "Burnett LA, Boscolo Sesillo F, Laurent LC, Wong M, Alperin M", journal: "Am J Obstet Gynecol", pmid: "31047881", doi: "10.1016/j.ajog.2019.04.025", theme: "pelvic-muscle" },
    { year: 2019, title: "The mysteries of menopause and urogynecologic health: clinical and scientific gaps", authors: "Alperin M, Burnett L, Lukacz E, Brubaker L", journal: "Menopause", pmid: "30300297", doi: "10.1097/GME.0000000000001209", theme: "clinical" },
    { year: 2016, title: "Exosomes mediate embryo and maternal interactions at implantation and during pregnancy", authors: "Burnett LA, Nowak RA", journal: "Front Bioscience (Scholar Ed)", pmid: "26709898", doi: "10.2741/s448", theme: "foundations" },
    { year: 2014, title: "Putative Role of Right Atrial Ablation in Atrial Fibrillation", authors: "Burnett LA, Kocheril AG", journal: "J Atrial Fibrillation", pmid: "27957069", doi: "10.4022/jafib.1085", theme: "foundations" },
    { year: 2013, title: "Characterization of store-operated Ca2+ channels in pancreatic duct epithelia", authors: "Kim MH, Seo JB, Burnett LA, Hille B, Koh DS", journal: "Cell Calcium", pmid: "23968882", doi: "10.1016/j.ceca.2013.07.002", theme: "foundations" },
    { year: 2012, title: "Stimulation of GPR30 increases release of EMMPRIN-containing microvesicles in human uterine epithelial cells", authors: "Burnett LA, Light MM, Mehrotra P, Nowak RA", journal: "J Clin Endocrinol Metab", pmid: "23012390", doi: "10.1210/jc.2012-2098", theme: "foundations" },
    { year: 2012, title: "Allurin, an amphibian sperm chemoattractant having implications for mammalian sperm physiology", authors: "Burnett LA, Washburn CA, Sugiyama H, Xiang X, Olson JH, Al-Anzi B, Bieber AL, Chandler DE", journal: "Int Rev Cell Mol Biol", pmid: "22449486", doi: "10.1016/B978-0-12-394306-4.00007-1", theme: "foundations" },
    { year: 2011, title: "Two types of assays for detecting frog sperm chemoattraction", authors: "Burnett LA, Tholl N, Chandler DE", journal: "J Vis Exp", pmid: "22231741", doi: "10.3791/3407", theme: "foundations" },
    { year: 2011, title: "Mouse sperm exhibit chemotaxis to allurin, a truncated member of the cysteine-rich secretory protein family", authors: "Burnett LA, Anderson DM, Rawls A, Bieber AL, Chandler DE", journal: "Dev Biol", pmid: "22008793", doi: "10.1016/j.ydbio.2011.09.028", theme: "foundations" },
    { year: 2011, title: "Egg jelly proteins stimulate directed motility in Xenopus laevis sperm", authors: "Burnett LA, Sugiyama H, Bieber AL, Chandler DE", journal: "Mol Reprod Dev", pmid: "21692128", doi: "10.1002/mrd.21325", theme: "foundations" },
    { year: 2010, title: "Testicular expression of Adora3i2 in Adora3 knockout mice reveals a role of mouse A3Ri2 and human A3Ri3 adenosine receptors in sperm", authors: "Burnett LA, Blais EM, Unadkat JD, Hille B, Tilley SL, Babcock DF", journal: "J Biol Chem", pmid: "20732875", doi: "10.1074/jbc.M110.156075", theme: "foundations" },
    { year: 2009, title: "Pharmacological targeting of native CatSper channels reveals a required role in maintenance of sperm hyperactivation", authors: "Carlson AE, Burnett LA, del Camino D, Quill TA, Hille B, Chong JA, Moran MM, Babcock DF", journal: "PLoS ONE", pmid: "19718436", doi: "10.1371/journal.pone.0006844", theme: "foundations" },
    { year: 2009, title: "Purification and multimer formation of allurin, a sperm chemoattractant from Xenopus laevis egg jelly", authors: "Sugiyama H, Burnett L, Xiang X, Olson J, Willis S, Miao A, Akema T, Bieber AL, Chandler DE", journal: "Mol Reprod Dev", pmid: "18951371", doi: "10.1002/mrd.20969", theme: "foundations" },
    { year: 2009, title: "A semi-automated analysis method of small sensory nerve fibers in human skin-biopsies", authors: "Tamura K, Mager VA, Burnett LA, ..., Herman RM", journal: "J Neurosci Methods", pmid: "19852982", doi: "10.1016/j.jneumeth.2009.10.011", theme: "foundations" },
    { year: 2008, title: "Xenopus tropicalis allurin: expression, purification, and characterization of a sperm chemoattractant that exhibits cross-species activity", authors: "Burnett LA, Boyles S, Spencer C, Bieber AL, Chandler DE", journal: "Dev Biol", pmid: "18342304", doi: "10.1016/j.ydbio.2008.01.046", theme: "foundations" },
    { year: 2008, title: "Crisp proteins and sperm chemotaxis: discovery in amphibians and explorations in mammals", authors: "Burnett LA, Xiang X, Bieber AL, Chandler DE", journal: "Int J Dev Biol", pmid: "18649262", doi: "10.1387/ijdb.072545lb", theme: "foundations" },
    { year: 2007, title: "Defective decapentaplegic signaling results in heart overgrowth and reduced cardiac output in Drosophila", authors: "Johnson AN, Burnett LA, Sellin J, Paululat A, Newfeld SJ", journal: "Genetics", pmid: "17507674", doi: "10.1534/genetics.107.073569", theme: "foundations" },
    { year: 2004, title: "The sperm chemoattractant 'allurin' is expressed and secreted from the Xenopus oviduct in a hormone-regulated manner", authors: "Xiang X, Burnett L, Rawls A, Bieber A, Chandler D", journal: "Dev Biol", pmid: "15501223", doi: "10.1016/j.ydbio.2004.08.011", theme: "foundations" }
  ],

  // ─── Grants & Funding ──────────────────────────────────────
  grants: [
    { source: "NIH K12 HD000849", title: "Reproductive Scientist Development Program", status: "Completed" },
    { source: "UCSD Academic Senate", title: "Pregnancy-Induced Adaptations to Protect Against Parturition-Associated Strains in Pelvic Floor Muscles", period: "2022–2024", status: "Completed" },
    { source: "UCSD Academic Senate A172825", title: "The Role of Bystander Empathy in Recovery from Birth Trauma", period: "2024–2025", status: "Active" },
    { source: "IUGA", title: "International Urogynecological Association Grant", status: "Active" },
    { source: "ACTRI Pilot", title: "Altman Clinical and Translational Research Institute Pilot Award", status: "Active" },
    { source: "Center for Perinatal Discovery", title: "Perinatal Research Grant", status: "Active" },
    { source: "Reproductive Sciences Seed Grant", title: "Departmental Seed Funding", status: "Active" },
    { source: "Center for Empathy", title: "Sanford Institute for Empathy and Compassion Grant", status: "Active" }
  ],

  // ─── News ──────────────────────────────────────────────────
  news: [
    { date: "2025-03", title: "Dr. Burnett Receives Pamela Mellon Excellence in Mentorship Award", excerpt: "Dr. Burnett was honored with the 2025 Dr. Pamela Mellon Excellence in Mentorship Award from the UCSD Department of OB-GYN, recognizing her dedication to training the next generation of physician-scientists.", url: "" },
    { date: "2025-01", title: "Top 10% Physician Rating Nationally", excerpt: "Dr. Burnett was recognized in the top 10% of physicians nationally with a 4.9+ star rating from UC San Diego Health, based on 158 patient reviews.", url: "" },
    { date: "2024", title: "Luna Glenn Reyes Featured in UC San Diego Today", excerpt: "CADRE intern Luna Glenn Reyes was profiled in 'The Language of Numbers' for her work in the Burnett Lab analyzing health disparities in postpartum pelvic floor referrals.", url: "https://today.ucsd.edu/story/the-language-of-numbers-luna-glenn-reyes" },
    { date: "2024", title: "Burnett Lab Spotlight in Fimbria Newsletter", excerpt: "The department's Fimbria quarterly newsletter featured a spotlight on the Burnett Lab, highlighting research directions, mentoring philosophy, and recent conference presentations.", url: "https://obgyn.ucsd.edu/about/news/fimbria/burnett-spotlight.html" },
    { date: "2023-08", title: "ECM Hydrogel Paper Published in Science Translational Medicine", excerpt: "Collaborative work with the Alperin and Christman labs demonstrating that proregenerative extracellular matrix hydrogels can mitigate pathological muscle changes after birth injury was published in Science Translational Medicine.", url: "" },
    { date: "2022-07", title: "Dr. Burnett Joins UCSD Faculty as Assistant Professor", excerpt: "After completing her FPMRS fellowship, Dr. Burnett joined the UC San Diego faculty as Assistant Professor and RSDP Scholar in the Department of OB-GYN & Reproductive Sciences.", url: "https://alperinmlab.org/2022/07/12/congratulations-to-dr-lindsey-burnett-on-graduating-from-the-fpmrs-fellowship-the-lab-is-excited-that-she-is-staying-on-as-assistant-professor-and-rsdp-scholar-at-ucsd/" }
  ],

  // ─── Opportunities ─────────────────────────────────────────
  opportunities: {
    intro: "We are always looking for motivated individuals who are passionate about women's health research. The Burnett Lab offers a collaborative, supportive environment where trainees gain experience in molecular biology, translational research, and clinical investigation.",
    positions: [
      {
        title: "Postdoctoral Scholars",
        description: "We seek postdocs with backgrounds in muscle biology, immunology, microbiome science, or metabolomics. Experience with animal models, flow cytometry, or mass spectrometry is valued. Fellows have the opportunity to develop independent research programs with mentorship from Dr. Burnett and access to UCSD's world-class core facilities."
      },
      {
        title: "Graduate Students",
        description: "PhD students may join through UCSD's Biomedical Sciences Graduate Program or related programs. Rotation students are welcome. Projects span pelvic floor muscle biology, urinary metabolomics, and immune modulation in pregnancy."
      },
      {
        title: "Medical Students",
        description: "Medical students interested in physician-scientist careers are encouraged to reach out. We offer mentored research experiences that can lead to scholarly publications and conference presentations."
      },
      {
        title: "Undergraduate Researchers",
        description: "Undergraduates with an interest in biomedical research can gain hands-on laboratory experience. We especially welcome students from underrepresented backgrounds through programs like UCSD's CADRE internship."
      }
    ],
    contact: "To inquire about positions, please email Dr. Burnett at liburnett@health.ucsd.edu with your CV and a brief statement of research interests."
  },

  // ─── Societies ─────────────────────────────────────────────
  societies: [
    "American Urogynecologic Society (AUGS)",
    "International Urogynecological Association (IUGA)",
    "Society for Reproductive Investigation (SRI)",
    "American Physiological Society (APS)",
    "Society for Gynecologic Surgeons (SGS)"
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = LAB_DATA;
}
