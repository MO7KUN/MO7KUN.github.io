document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preferredTheme;
  try { preferredTheme = localStorage.getItem('portfolio-theme'); } catch {}
  const themeCopy = {
    en: { light: 'Light', dark: 'Dark', label: 'Dark mode', toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    fr: { light: 'Clair', dark: 'Sombre', label: 'Mode sombre', toLight: 'Passer en mode clair', toDark: 'Passer en mode sombre' },
    ar: { light: 'فاتح', dark: 'داكن', label: 'الوضع الداكن', toLight: 'التبديل إلى الوضع الفاتح', toDark: 'التبديل إلى الوضع الداكن' }
  };
  const applyTheme = theme => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    const copy = themeCopy[document.documentElement.lang] || themeCopy.en;
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(dark));
      themeToggle.setAttribute('aria-label', copy.label);
      themeToggle.title = dark ? copy.toLight : copy.toDark;
      themeToggle.querySelector('.theme-icon').textContent = dark ? '☾' : '☀';
      themeToggle.querySelector('.theme-label').textContent = dark ? copy.toLight : copy.toDark;
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = dark ? '#1D1F22' : '#F5EFED';
  };
  applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
  themeToggle?.addEventListener('click', () => {
    preferredTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(preferredTheme);
    try { localStorage.setItem('portfolio-theme', preferredTheme); } catch {}
  });
  systemTheme.addEventListener('change', event => {
    if (preferredTheme !== 'light' && preferredTheme !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
  });

  // Snapshot text nodes once so translation preserves markup and original copy.
  const arabicText = {"Skip to content": "انتقل إلى المحتوى", "MOHAMED LAARIBI": "محمد لعريبي", "Building": "أبني", "intelligent": "أنظمة ذكية", "systems for the": "تخدم", "real world": "العالم الواقعي", "BASED IN LAAYOUNE, MOROCCO": "مقيم في العيون، المغرب", "INTELLIGENT SYSTEMS ENGINEERING · 2027": "هندسة الأنظمة الذكية · ٢٠٢٧", "AI · DATA · WEB": "ذكاء · بيانات · ويب", "27°09' N": "٢٧°٠٩′ شمالاً", "13°12' W": "١٣°١٢′ غرباً", "Machine Learning": "التعلّم الآلي", "Natural Language Processing": "معالجة اللغات الطبيعية", "Data Engineering": "هندسة البيانات", "Full-Stack Development": "تطوير التطبيقات المتكاملة", "01 / A LITTLE ABOUT ME": "٠١ / نبذة عني", "Curious by nature.": "فضولي بطبعي.", "Engineer by practice.": "مهندس بالممارسة.", "I’m a Master’s student in": "أنا طالب ماجستير في", "Intelligent Systems Engineering": "هندسة الأنظمة الذكية", "at Ibn Tofail University. I enjoy turning complex ideas into practical software, from training language models to building resilient web applications and containerized services.": "بجامعة ابن طفيل. أستمتع بتحويل الأفكار المعقدة إلى برمجيات عملية، من تدريب النماذج اللغوية إلى بناء تطبيقات ويب موثوقة وخدمات تعمل داخل حاويات.", "My experience spans machine learning, NLP, Docker microservices, CI/CD, and full-stack development. I’m currently seeking a PFE internship or an entry-level opportunity where I can help build useful, thoughtful technology.": "تشمل خبرتي التعلّم الآلي، ومعالجة اللغات الطبيعية، والخدمات المصغرة باستخدام دوكر، والتكامل والتسليم المستمرين، وتطوير التطبيقات المتكاملة. أبحث حالياً عن تدريب لمشروع نهاية الدراسة أو فرصة مهنية للمبتدئين أساهم من خلالها في بناء حلول تقنية مفيدة ومدروسة.", "CURRENTLY STUDYING": "أدرس حالياً", "Ibn Tofail University · Expected 2027": "جامعة ابن طفيل · التخرج المتوقع سنة ٢٠٢٧", "AREAS I WORK IN": "مجالات عملي", "AI / ML · NLP · Data · Web": "الذكاء الاصطناعي · التعلّم الآلي · اللغات الطبيعية · البيانات · الويب", "From research to production-minded builds": "من البحث إلى بناء حلول قابلة للتشغيل", "LANGUAGES": "اللغات", "Arabic · English · French": "العربية · الإنجليزية · الفرنسية", "Native · C1 (TOEIC 960/990) · Intermediate": "اللغة الأم · مستوى متقدم C1 (TOEIC: ٩٦٠/٩٩٠) · مستوى متوسط", "02 / SELECTED PROJECTS": "٠٢ / مشاريع مختارة", "Things I've": "مشاريع", "built.": "أنجزتها.", "ACADEMIC & PERSONAL WORK": "أعمال أكاديمية وشخصية", "MASTER'S PROJECT": "مشروع ماجستير", "REST · MICROSERVICES": "واجهات REST · خدمات مصغرة", "UniversiBot": "المساعد الجامعي الذكي", "An intelligent university chatbot": "مساعد محادثة ذكي للجامعة", "Designed a containerized chatbot architecture using Docker microservices communicating through REST APIs. Set up a CI/CD pipeline to automate build, test, and deployment workflows.": "صممت بنية لمساعد محادثة تعمل داخل حاويات دوكر، وتتواصل خدماتها المصغرة عبر واجهات REST. وأعددت مساراً للتكامل والتسليم المستمرين لأتمتة البناء والاختبار والنشر.", "Docker": "دوكر", "Microservices": "الخدمات المصغرة", "REST APIs": "واجهات REST البرمجية", "CI/CD": "التكامل والتسليم المستمران", "GitHub ↗": "غيت هاب ↗", "SEQ2SEQ · LSTM": "تسلسل إلى تسلسل · ذاكرة طويلة قصيرة المدى", "French Spell Checker": "المدقق الإملائي الفرنسي", "Neural correction for French text": "تصحيح النصوص الفرنسية بالشبكات العصبية", "Trained a Seq2Seq LSTM autoencoder on the Lexique383 lexicon and compared supervised correction with language-model-based strategies.": "دربت مُرمّزاً تلقائياً من نوع تسلسل إلى تسلسل باستخدام شبكات الذاكرة الطويلة قصيرة المدى على معجم Lexique383، وقارنت التصحيح الخاضع للإشراف بأساليب تعتمد على النماذج اللغوية.", "Python": "بايثون", "NLP": "معالجة اللغات الطبيعية", "Seq2Seq": "تسلسل إلى تسلسل", "LSTM": "ذاكرة طويلة قصيرة المدى", "TEAM OF 2": "فريق من شخصين", "MACHINE LEARNING": "التعلّم الآلي", "Player Value Prediction": "توقّع القيمة السوقية للاعبين", "Forecasting football player market value": "تقدير القيمة السوقية للاعبي كرة القدم", "Built a machine learning model to estimate the market value of professional football players as part of a two-person Master's project.": "طورت نموذج تعلّم آلي لتقدير القيمة السوقية للاعبي كرة القدم المحترفين ضمن مشروع ماجستير أنجزه فريق من شخصين.", "Data": "البيانات", "PERSONAL PROJECT": "مشروع شخصي", "129 GITHUB COMMITS": "١٢٩ إيداعاً برمجياً على غيت هاب", "Soubai-Shop": "متجر السوباعي", "A complete e-commerce experience": "تجربة متكاملة للتجارة الإلكترونية", "Built an online shop with product and category pages, shopping cart, checkout flow, and an admin area.": "أنشأت متجراً إلكترونياً يضم صفحات للمنتجات والتصنيفات، وسلة تسوق، ومساراً لإتمام الطلب، ولوحة للإدارة.", "JavaScript": "جافاسكريبت", "HTML": "لغة HTML", "CSS": "تنسيقات CSS", "LATEST FROM GITHUB": "أحدث أعمالي على غيت هاب", "Recent public repositories": "أحدث المستودعات العامة", "View all repositories ↗": "عرض جميع المستودعات ↗", "Loading selected repositories…": "جارٍ تحميل أحدث المستودعات…", "03 / WHERE I'VE BEEN": "٠٣ / مسيرتي المهنية", "Experience &": "الخبرة", "practice.": "والممارسة.", "PROFESSIONAL EXPERIENCE": "الخبرة المهنية", "MAY — JUN 2025": "مايو — يونيو ٢٠٢٥", "Web Developer Intern": "متدرب في تطوير الويب", "· Atlas Sahara": "· أطلس الصحراء", "Contributed to developing and optimizing a web application managing hundreds of gas stations across the Sahara region, from Guelmim to Lagouira, using ASP.NET and Blazor.": "ساهمت في تطوير وتحسين تطبيق ويب لإدارة مئات محطات الوقود في منطقة الصحراء، من كلميم إلى الكويرة، باستخدام ASP.NET وبلازور.", "Blazor": "بلازور", "Web Applications": "تطبيقات الويب", "MAY — JUN 2023": "مايو — يونيو ٢٠٢٣", "Digital Archivist": "مسؤول الأرشفة الرقمية", "· Provincial Directorate of Education": "· المديرية الإقليمية للتعليم", "Digitally and physically archived thousands of documents. Updated the archiving software using C# and a UI framework.": "أرشفت آلاف الوثائق رقمياً وورقياً، وحدّثت برنامج الأرشفة باستخدام لغة C# وإطار عمل لواجهات المستخدم.", "Digital Archiving": "الأرشفة الرقمية", "JUL 2022 — JAN 2023": "يوليو ٢٠٢٢ — يناير ٢٠٢٣", "Web Developer & Designer": "مطور ويب ومصمم", "· DEGILUX": "· ديجيلوكس", "Created logos, posters, and commercial materials for local projects, and contributed to websites and apps supporting regional initiatives.": "صممت شعارات وملصقات ومواد تجارية لمشاريع محلية، وساهمت في مواقع وتطبيقات تدعم مبادرات جهوية.", "Web Development": "تطوير الويب", "Photoshop": "فوتوشوب", "Illustrator": "إليستريتور", "04 / LEARNING JOURNEY": "٠٤ / مسيرتي التعليمية", "Education, skills": "التعليم والمهارات", "& more.": "والمزيد.", "Education": "التعليم", "2025 — 2027": "٢٠٢٥ — ٢٠٢٧", "Master's Degree · Intelligent Systems Engineering (AICS/ISI)": "ماجستير · هندسة الأنظمة الذكية (AICS/ISI)", "Ibn Tofail University, Faculty of Science · Kenitra": "جامعة ابن طفيل، كلية العلوم · القنيطرة", "2023 — 2024": "٢٠٢٣ — ٢٠٢٤", "Bachelor of Fundamental Studies · Mathematics & Computer Science": "إجازة في الدراسات الأساسية · الرياضيات وعلوم الحاسوب", "Includes DEUG in Mathematics and Computer Science · Ibn Tofail University": "تشمل دبلوم الدراسات الجامعية العامة في الرياضيات وعلوم الحاسوب · جامعة ابن طفيل", "2021 — 2023": "٢٠٢١ — ٢٠٢٣", "BTS · Information Systems Development": "شهادة التقني العالي · تطوير نظم المعلومات", "Lissane Eddine Ibn Al-Khatib High School": "ثانوية لسان الدين بن الخطيب", "Toolkit": "المهارات والأدوات", "PROGRAMMING": "البرمجة", "HTML & CSS": "بناء صفحات الويب وتنسيقها", "AI & DATA": "الذكاء الاصطناعي والبيانات", "Scientific Computing": "الحوسبة العلمية", "DEVOPS & WEB": "التطوير والتشغيل والويب", "Git & GitHub": "غيت وغيت هاب", "Bootstrap": "بوتستراب", "DESIGN": "التصميم", "Adobe Photoshop": "أدوبي فوتوشوب", "Adobe Illustrator": "أدوبي إليستريتور", "Certifications": "الشهادات", "Culture of Entrepreneurship and Innovation": "ثقافة ريادة الأعمال والابتكار", "Africa Business School · UM6P · Phosboucraa Foundation": "كلية أفريقيا للأعمال · جامعة محمد السادس متعددة التخصصات التقنية · مؤسسة فوسبوكراع", "Responsive Web Design": "تصميم الويب المتجاوب", "freeCodeCamp": "فري كود كامب", "Scientific Computing with Python": "الحوسبة العلمية باستخدام بايثون", "JavaScript Algorithms and Data Structures": "الخوارزميات وهياكل البيانات باستخدام جافاسكريبت", "Thoughtfully built in Morocco. ©": "صُمم بعناية في المغرب. ©", "Mohamed Laaribi.": "محمد لعريبي.", "LinkedIn ↗": "لينكدإن ↗", "Email ↗": "البريد الإلكتروني ↗", "Main navigation": "التنقل الرئيسي", "Mohamed Laaribi, home": "محمد لعريبي، الصفحة الرئيسية", "Language selector": "اختيار اللغة", "Focus areas": "مجالات التخصص"};
  const frenchText = {"Skip to content": "Aller au contenu", "MOHAMED LAARIBI": "MOHAMED LAARIBI", "Building": "Des systèmes", "intelligent": "intelligents", "systems for the": "pour le", "real world": "monde réel", "BASED IN LAAYOUNE, MOROCCO": "BASÉ À LAÂYOUNE, MAROC", "INTELLIGENT SYSTEMS ENGINEERING · 2027": "INGÉNIERIE DES SYSTÈMES INTELLIGENTS · 2027", "AI · DATA · WEB": "IA · DONNÉES · WEB", "27°09' N": "27°09′ N", "13°12' W": "13°12′ O", "Machine Learning": "Apprentissage automatique", "Natural Language Processing": "Traitement automatique des langues", "Data Engineering": "Ingénierie des données", "Full-Stack Development": "Développement web complet", "01 / A LITTLE ABOUT ME": "01 / À PROPOS DE MOI", "Curious by nature.": "Curieux de nature.", "Engineer by practice.": "Ingénieur dans l’action.", "I’m a Master’s student in": "Je prépare un master en", "Intelligent Systems Engineering": "ingénierie des systèmes intelligents", "at Ibn Tofail University. I enjoy turning complex ideas into practical software, from training language models to building resilient web applications and containerized services.": "à l’Université Ibn Tofaïl. J’aime transformer des idées complexes en logiciels utiles, de l’entraînement de modèles de langue à la création d’applications web fiables et de services conteneurisés.", "My experience spans machine learning, NLP, Docker microservices, CI/CD, and full-stack development. I’m currently seeking a PFE internship or an entry-level opportunity where I can help build useful, thoughtful technology.": "Mon expérience couvre l’apprentissage automatique, le traitement automatique des langues, les microservices Docker, l’intégration et le déploiement continus ainsi que le développement web complet. Je recherche un stage de fin d’études ou un premier emploi pour contribuer à des solutions technologiques utiles et bien conçues.", "CURRENTLY STUDYING": "FORMATION EN COURS", "Ibn Tofail University · Expected 2027": "Université Ibn Tofaïl · Diplôme prévu en 2027", "AREAS I WORK IN": "MES DOMAINES", "AI / ML · NLP · Data · Web": "IA · Apprentissage automatique · Langues · Données · Web", "From research to production-minded builds": "De la recherche aux solutions prêtes pour la production", "LANGUAGES": "LANGUES", "Arabic · English · French": "Arabe · Anglais · Français", "Native · C1 (TOEIC 960/990) · Intermediate": "Langue maternelle · C1 (TOEIC 960/990) · Intermédiaire", "02 / SELECTED PROJECTS": "02 / PROJETS SÉLECTIONNÉS", "Things I've": "Mes", "built.": "réalisations.", "ACADEMIC & PERSONAL WORK": "PROJETS UNIVERSITAIRES ET PERSONNELS", "MASTER'S PROJECT": "PROJET DE MASTER", "REST · MICROSERVICES": "REST · MICROSERVICES", "UniversiBot": "UniversiBot", "An intelligent university chatbot": "Un assistant conversationnel pour l’université", "Designed a containerized chatbot architecture using Docker microservices communicating through REST APIs. Set up a CI/CD pipeline to automate build, test, and deployment workflows.": "Conception d’un assistant conversationnel conteneurisé, reposant sur des microservices Docker communiquant via des API REST. Mise en place d’une chaîne d’intégration et de déploiement continus pour automatiser la compilation, les tests et la mise en production.", "Docker": "Docker", "Microservices": "Microservices", "REST APIs": "API REST", "CI/CD": "CI/CD", "GitHub ↗": "GitHub ↗", "SEQ2SEQ · LSTM": "SEQ2SEQ · LSTM", "French Spell Checker": "Correcteur orthographique français", "Neural correction for French text": "Correction du français par réseaux de neurones", "Trained a Seq2Seq LSTM autoencoder on the Lexique383 lexicon and compared supervised correction with language-model-based strategies.": "Entraînement d’un autoencodeur Seq2Seq LSTM sur le lexique Lexique383 et comparaison de la correction supervisée avec des méthodes fondées sur les modèles de langue.", "Python": "Python", "NLP": "Traitement des langues", "Seq2Seq": "Seq2Seq", "LSTM": "LSTM", "TEAM OF 2": "ÉQUIPE DE 2", "MACHINE LEARNING": "APPRENTISSAGE AUTOMATIQUE", "Player Value Prediction": "Estimation de la valeur des joueurs", "Forecasting football player market value": "Estimer la valeur marchande des footballeurs", "Built a machine learning model to estimate the market value of professional football players as part of a two-person Master's project.": "Développement d’un modèle d’apprentissage automatique pour estimer la valeur marchande de footballeurs professionnels, dans le cadre d’un projet de master réalisé en binôme.", "Data": "Données", "PERSONAL PROJECT": "PROJET PERSONNEL", "129 GITHUB COMMITS": "129 COMMITS SUR GITHUB", "Soubai-Shop": "Soubai-Shop", "A complete e-commerce experience": "Une boutique en ligne complète", "Built an online shop with product and category pages, shopping cart, checkout flow, and an admin area.": "Création d’une boutique en ligne comprenant des pages de produits et de catégories, un panier, un parcours de commande et un espace d’administration.", "JavaScript": "JavaScript", "HTML": "HTML", "CSS": "CSS", "LATEST FROM GITHUB": "DERNIERS PROJETS SUR GITHUB", "Recent public repositories": "Dépôts publics récents", "View all repositories ↗": "Voir tous les dépôts ↗", "Loading recent repositories…": "Chargement des dépôts récents…", "03 / WHERE I'VE BEEN": "03 / MON PARCOURS PROFESSIONNEL", "Experience &": "Expérience et", "practice.": "pratique.", "PROFESSIONAL EXPERIENCE": "EXPÉRIENCE PROFESSIONNELLE", "MAY — JUN 2025": "MAI — JUIN 2025", "Web Developer Intern": "Stagiaire en développement web", "· Atlas Sahara": "· Atlas Sahara", "Contributed to developing and optimizing a web application managing hundreds of gas stations across the Sahara region, from Guelmim to Lagouira, using ASP.NET and Blazor.": "Participation au développement et à l’optimisation d’une application web de gestion de centaines de stations-service dans la région du Sahara, de Guelmim à Lagouira, avec ASP.NET et Blazor.", "Blazor": "Blazor", "Web Applications": "Applications web", "MAY — JUN 2023": "MAI — JUIN 2023", "Digital Archivist": "Archiviste numérique", "· Provincial Directorate of Education": "· Direction provinciale de l’Éducation", "Digitally and physically archived thousands of documents. Updated the archiving software using C# and a UI framework.": "Archivage physique et numérique de milliers de documents. Mise à jour du logiciel d’archivage en C# à l’aide d’un framework d’interface utilisateur.", "Digital Archiving": "Archivage numérique", "JUL 2022 — JAN 2023": "JUIL. 2022 — JANV. 2023", "Web Developer & Designer": "Développeur web et graphiste", "· DEGILUX": "· DEGILUX", "Created logos, posters, and commercial materials for local projects, and contributed to websites and apps supporting regional initiatives.": "Création de logos, d’affiches et de supports commerciaux pour des projets locaux. Contribution à des sites web et à des applications au service d’initiatives régionales.", "Web Development": "Développement web", "Photoshop": "Photoshop", "Illustrator": "Illustrator", "04 / LEARNING JOURNEY": "04 / MON PARCOURS ACADÉMIQUE", "Education, skills": "Formation, compétences", "& more.": "et plus encore.", "Education": "Formation", "2025 — 2027": "2025 — 2027", "Master's Degree · Intelligent Systems Engineering (AICS/ISI)": "Master · Ingénierie des systèmes intelligents (AICS/ISI)", "Ibn Tofail University, Faculty of Science · Kenitra": "Université Ibn Tofaïl, Faculté des sciences · Kénitra", "2023 — 2024": "2023 — 2024", "Bachelor of Fundamental Studies · Mathematics & Computer Science": "Licence d’études fondamentales · Mathématiques et informatique", "Includes DEUG in Mathematics and Computer Science · Ibn Tofail University": "Comprend un DEUG en mathématiques et informatique · Université Ibn Tofaïl", "2021 — 2023": "2021 — 2023", "BTS · Information Systems Development": "BTS · Développement des systèmes d’information", "Lissane Eddine Ibn Al-Khatib High School": "Lycée Lissane Eddine Ibn Al-Khatib", "Toolkit": "Compétences et outils", "PROGRAMMING": "PROGRAMMATION", "HTML & CSS": "HTML et CSS", "AI & DATA": "IA ET DONNÉES", "Scientific Computing": "Calcul scientifique", "DEVOPS & WEB": "DEVOPS ET WEB", "Git & GitHub": "Git et GitHub", "Bootstrap": "Bootstrap", "DESIGN": "GRAPHISME", "Adobe Photoshop": "Adobe Photoshop", "Adobe Illustrator": "Adobe Illustrator", "Certifications": "Certifications", "Culture of Entrepreneurship and Innovation": "Culture de l’entrepreneuriat et de l’innovation", "Africa Business School · UM6P · Phosboucraa Foundation": "Africa Business School · UM6P · Fondation Phosboucraa", "Responsive Web Design": "Conception de sites web adaptatifs", "freeCodeCamp": "freeCodeCamp", "Scientific Computing with Python": "Calcul scientifique avec Python", "JavaScript Algorithms and Data Structures": "Algorithmes et structures de données en JavaScript", "Thoughtfully built in Morocco. ©": "Conçu avec soin au Maroc. ©", "Mohamed Laaribi.": "Mohamed Laaribi.", "LinkedIn ↗": "LinkedIn ↗", "Email ↗": "E-mail ↗", "Main navigation": "Navigation principale", "Mohamed Laaribi, home": "Mohamed Laaribi, accueil", "Language selector": "Choix de la langue", "Focus areas": "Domaines de spécialisation"};
  Object.assign(arabicText, {"DATA ANALYTICS":"تحليل البيانات","REGRESSION · CLUSTERING":"الانحدار · التجميع","Hotel Price Predictions":"توقّع أسعار الفنادق","Predicting room prices and exploring tourism data":"توقّع أسعار الغرف واستكشاف بيانات السياحة","Built a reproducible hotel analytics workflow with room-price regression, tuned tree models, K-Means positioning, and an interactive tourism dashboard.":"طورت مساراً قابلاً لإعادة الإنتاج لتحليل بيانات الفنادق، يشمل انحدار أسعار الغرف، وضبط نماذج الأشجار، وتجميع الفنادق بخوارزمية K-Means، ولوحة تفاعلية لتحليل السياحة.","K-Means":"خوارزمية التجميع K-Means","Data Analytics":"تحليل البيانات"});
  Object.assign(frenchText, {"DATA ANALYTICS":"ANALYSE DE DONNÉES","REGRESSION · CLUSTERING":"RÉGRESSION · REGROUPEMENT","Hotel Price Predictions":"Prévision des prix hôteliers","Predicting room prices and exploring tourism data":"Prévoir les prix des chambres et explorer les données touristiques","Built a reproducible hotel analytics workflow with room-price regression, tuned tree models, K-Means positioning, and an interactive tourism dashboard.":"Développement d’un workflow reproductible d’analyse hôtelière : régression des prix des chambres, optimisation de modèles d’arbres, segmentation K-Means et tableau de bord touristique interactif.","K-Means":"K-Means","Data Analytics":"Analyse de données"});
  Object.assign(arabicText, {"View preview ↗":"عرض الواجهة ↗","View project ↗":"عرض المشروع ↗","Open UniversiBot interface preview":"فتح معاينة واجهة المساعد الجامعي الذكي","Open Player Value Prediction project":"فتح مشروع توقّع القيمة السوقية للاعبين","Open Hotel Price Predictions project":"فتح مشروع توقّع أسعار الفنادق"});
  Object.assign(frenchText, {"View preview ↗":"Voir l’aperçu ↗","View project ↗":"Voir le projet ↗","Open UniversiBot interface preview":"Ouvrir l’aperçu de l’interface UniversiBot","Open Player Value Prediction project":"Ouvrir le projet d’estimation de la valeur des joueurs","Open Hotel Price Predictions project":"Ouvrir le projet de prévision des prix hôteliers"});
  const translateFrench = text => frenchText[text] || text;
  Object.assign(arabicText, {"LIVE SCORES · FIXTURES":"مباريات مباشرة · جدول المباريات","Live football match centre":"مركز متابعة كرة القدم مباشرة","Built a responsive match centre with live scores, historical standings, and knockout brackets, with web, desktop, and Android versions.":"طورت مركزاً متجاوباً لمتابعة النتائج المباشرة والترتيب التاريخي ومراحل خروج المغلوب، بإصدارات للويب وسطح المكتب وأندرويد.","Open Footy live match centre":"افتح مركز فوتي للمباريات المباشرة","MORE ON GITHUB":"المزيد على غيت هاب","More selected repositories":"مستودعات مختارة أخرى","Loading selected repositories…":"جارٍ تحميل المستودعات المختارة…"});
  Object.assign(frenchText, {"LIVE SCORES · FIXTURES":"SCORES EN DIRECT · CALENDRIER","Live football match centre":"Centre de suivi du football en direct","Built a responsive match centre with live scores, historical standings, and knockout brackets, with web, desktop, and Android versions.":"J’ai développé un centre de suivi adaptatif avec scores en direct, classements historiques et tableaux des phases à élimination directe, disponible sur le web, sur ordinateur et sur Android.","Open Footy live match centre":"Ouvrir le suivi des matchs Footy","MORE ON GITHUB":"PLUS SUR GITHUB","More selected repositories":"Autres dépôts sélectionnés","Loading selected repositories…":"Chargement des dépôts sélectionnés…"});
  const translateArabic = text => arabicText[text] || (/^\d{2,4}$/.test(text) ? text.replace(/\d/g, digit => '٠١٢٣٤٥٦٧٨٩'[digit]) : text);
  const staticText = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent.trim() && !node.parentElement.closest('[data-i18n],script,style,#github-projects,.theme-toggle')) staticText.push([node, node.textContent]);
  }
  const staticLabels = Array.from(document.querySelectorAll('[aria-label]'))
    .filter(element => !element.matches('.theme-toggle,.menu-toggle'))
    .map(element => [element, element.getAttribute('aria-label')]);
  const originalTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const originalDescription = description?.content;
  const menuLabel = open => document.documentElement.lang === 'ar' ? (open ? 'إغلاق القائمة' : 'فتح القائمة') : document.documentElement.lang === 'fr' ? (open ? 'Fermer le menu' : 'Ouvrir le menu') : (open ? 'Close navigation' : 'Open navigation');
  let refreshRepositories = () => {};

  const translations = {
    en: {
      navAbout: 'About', navWork: 'Work', navExperience: 'Experience', navEducation: 'Education', navContact: "Let's talk",
      availability: 'SEEKING GROWTH-FOCUSED ENGINEERING OPPORTUNITIES',
      heroLead: "I'm Mohamed — an AI & Machine Learning Engineer with a passion for NLP, data engineering, and full-stack development.",
      exploreWork: 'Explore my work', contactAction: 'Get in touch', contactEyebrow: "05 / WHAT'S NEXT?",
      contactHeading: "Let's build something", contactHeadingAccent: 'meaningful.',
      contactCopy: 'I’m eager to contribute to ambitious teams, deepen my expertise in AI and software engineering, and take on work that creates measurable value.',
      nameLabel: 'Your name', namePlaceholder: 'How should I address you?', emailLabel: 'Email address', emailPlaceholder: 'you@example.com',
      messageLabel: 'Your message', messagePlaceholder: 'Tell me a little about it...', submit: 'Open email draft',
      formNote: 'This form opens your email app. No message is stored on this site.'
    },
    fr: {
      navAbout: 'À propos', navWork: 'Projets', navExperience: 'Expérience', navEducation: 'Formation', navContact: 'Échangeons',
      availability: 'À LA RECHERCHE D’OPPORTUNITÉS D’INGÉNIERIE AXÉES SUR L’ÉVOLUTION PROFESSIONNELLE',
      heroLead: 'Je suis Mohamed, ingénieur en intelligence artificielle et apprentissage automatique, passionné par le traitement des langues, l’ingénierie des données et le développement web complet.',
      exploreWork: 'Découvrir mes projets', contactAction: 'Me contacter', contactEyebrow: '05 / ET MAINTENANT ?',
      contactHeading: 'Construisons quelque chose de', contactHeadingAccent: 'marquant.',
      contactCopy: 'Je souhaite contribuer à des équipes ambitieuses, approfondir mon expertise en IA et en génie logiciel, et réaliser des projets à forte valeur ajoutée.',
      nameLabel: 'Votre nom', namePlaceholder: 'Comment puis-je vous appeler ?', emailLabel: 'Adresse e-mail', emailPlaceholder: 'vous@exemple.com',
      messageLabel: 'Votre message', messagePlaceholder: 'Parlez-moi un peu de votre projet...', submit: 'Préparer un e-mail',
      formNote: 'Ce formulaire ouvre votre application e-mail. Aucun message n’est stocké sur ce site.'
    },
    ar: {
      navAbout: 'نبذة', navWork: 'المشاريع', navExperience: 'الخبرة', navEducation: 'التعليم', navContact: 'تواصل معي',
      availability: 'أبحث عن فرص هندسية تدعم النمو المهني',
      heroLead: 'أنا محمد، مهندس ذكاء اصطناعي وتعلّم آلي شغوف بمعالجة اللغات الطبيعية وهندسة البيانات وتطوير التطبيقات المتكاملة.',
      exploreWork: 'استكشف أعمالي', contactAction: 'تواصل معي', contactEyebrow: '٠٥ / الخطوة التالية',
      contactHeading: 'لنبنِ شيئاً', contactHeadingAccent: 'ذا قيمة.',
      contactCopy: 'أتطلع إلى المساهمة ضمن فرق طموحة، وتعميق خبرتي في الذكاء الاصطناعي وهندسة البرمجيات، والعمل على حلول تحقق قيمة ملموسة.',
      nameLabel: 'الاسم', namePlaceholder: 'كيف يمكنني مخاطبتك؟', emailLabel: 'البريد الإلكتروني', emailPlaceholder: 'you@example.com',
      messageLabel: 'رسالتك', messagePlaceholder: 'أخبرني قليلاً عن مشروعك...', submit: 'فتح رسالة بريد',
      formNote: 'يفتح هذا النموذج تطبيق البريد الإلكتروني لديك. لا يتم تخزين أي رسالة على هذا الموقع.'
    }
  };
  Object.assign(translations.en, {
  "availability": "AI/ML INTERNSHIP · FEBRUARY 2027",
  "freelanceAvailability": "Available for freelance work: APIs, automation, and internal tools.",
  "heroLead": "I’m Mohamed Laaribi, an MSc student in Intelligent Systems Engineering at Ibn Tofail University. I evaluate machine learning models and build French-language NLP applications.",
  "mlTitle": "Applied machine learning and NLP",
  "cvDownload": "Download CV",
  "footballResult": "Our two-person team studied 14,065 player-season records. On the 2025 holdout, the model’s mean absolute error was €7.65m. A player’s last valuation performed better on the matched subset. I redesigned the interactive results explorer with linked charts and responsive navigation.",
  "footballExplore": "Explore results",
  "footballSource": "View source",
  "botRecording": "Watch conversation",
  "hotelResult": "Tested room-price predictions on properties held out from training. Mean absolute error was €51.15 per night. Simple baselines remained competitive.",
  "botResult": "Built a French-language campus assistant with Rasa. When a student asks about opening hours, it asks which service they need. Three Docker services run the application, with automated tests in GitHub Actions."
});
  Object.assign(translations.fr, {
  "availability": "STAGE IA / ML · FÉVRIER 2027",
  "freelanceAvailability": "Disponible pour des missions freelance : API, automatisation et outils internes.",
  "heroLead": "Je suis Mohamed Laaribi, étudiant en master d’ingénierie des systèmes intelligents à l’Université Ibn Tofail. J’évalue des modèles prédictifs et développe des applications de traitement du français.",
  "mlTitle": "Apprentissage automatique et TAL",
  "cvDownload": "Télécharger le CV",
  "footballResult": "Notre binôme a étudié 14 065 observations joueur-saison. Sur le test de 2025, l’erreur absolue moyenne atteint 7,65 M€. La dernière valorisation connue est plus précise sur le sous-ensemble comparable. J’ai repensé l’explorateur de résultats avec des graphiques liés et une navigation adaptée aux mobiles.",
  "footballExplore": "Explorer les résultats",
  "footballSource": "Voir le code",
  "botRecording": "Voir la conversation",
  "hotelResult": "Sur des établissements exclus de l’entraînement, l’erreur absolue moyenne atteint 51,15 € par nuit. Les méthodes de référence simples restent compétitives.",
  "botResult": "J’ai développé un assistant universitaire francophone avec Rasa. Si un étudiant demande les horaires, il précise le service concerné. L’application utilise trois services Docker et des tests automatisés dans GitHub Actions."
});
  Object.assign(translations.ar, {
  "availability": "تدريب في الذكاء الاصطناعي · فبراير 2027",
  "freelanceAvailability": "متاح لمشاريع العمل الحر: واجهات برمجة التطبيقات، والأتمتة، والأدوات الداخلية.",
  "heroLead": "أنا محمد لعريبي، طالب ماستر هندسة الأنظمة الذكية بجامعة ابن طفيل. أقيّم نماذج التعلّم الآلي وأطوّر تطبيقات لمعالجة اللغة الفرنسية.",
  "mlTitle": "التعلّم الآلي التطبيقي ومعالجة اللغة الطبيعية",
  "cvDownload": "تنزيل السيرة الذاتية",
  "footballResult": "درس فريقنا المكوّن من شخصين 14,065 سجلًا للاعبين حسب الموسم. بلغ متوسط الخطأ المطلق 7.65 ملايين يورو في اختبار 2025، وكان التقييم السابق أدقّ على العيّنة القابلة للمقارنة. أعدت تصميم واجهة استكشاف النتائج برسوم بيانية مترابطة وتصفّح يتكيّف مع حجم الشاشة.",
  "footballExplore": "استكشف النتائج",
  "footballSource": "اعرض الشيفرة",
  "botRecording": "شاهد المحادثة",
  "hotelResult": "اختبرت النموذج على فنادق لم تُستخدم في التدريب. بلغ متوسط الخطأ المطلق 51.15 يورو لليلة، وظلّت الطرق المرجعية البسيطة منافسة.",
  "botResult": "طوّرت مساعدًا جامعيًا بالفرنسية باستخدام Rasa. عندما يسأل الطالب عن أوقات العمل، يستوضح المساعد أيّ مصلحة يقصد. يعمل التطبيق عبر ثلاث خدمات Docker مع اختبارات آلية في GitHub Actions."
});
  const languageButtons = document.querySelectorAll('.language-button');
  Object.assign(translations.en, {"greet":"Hello: I’m Mohamed 👋","hello":"Say hello 👋","together":"Let’s work together","stat":"Status","works":"Works","notes":"Project notes & process","resources":"Resources","guides":"Free technical resources","tools":"Tools I use","stack":"My daily stack","selected":"Selected projects and repositories","all":"All","journalTitle":"Testing football valuations"});
  Object.assign(translations.fr, {"greet":"Bonjour, moi c’est Mohamed 👋","hello":"Un petit bonjour 👋","together":"Travaillons ensemble","stat":"Statut","works":"Projets","notes":"Notes et méthodes","resources":"Ressources","guides":"Ressources techniques gratuites","tools":"Mes outils","stack":"Mes outils au quotidien","selected":"Projets et dépôts sélectionnés","all":"Tous","journalTitle":"Évaluer les estimations des joueurs"});
  Object.assign(translations.ar, {"greet":"مرحباً، أنا محمد 👋","hello":"قل مرحباً 👋","together":"لنعمل معاً","stat":"الحالة","works":"المشاريع","notes":"ملاحظات ومنهجية المشاريع","resources":"موارد","guides":"موارد تقنية مجانية","tools":"أدواتي","stack":"أدواتي اليومية","selected":"مشاريع ومستودعات مختارة","all":"الكل","journalTitle":"اختبار تقديرات قيمة اللاعبين"});
  Object.assign(translations.en,{"myWork":"My Work","goBack":"← Return","workIntro":"Explore my machine learning, language processing, and web projects. Select a card for details and links.","journalLabel":"Journal","journalIntro":"Browse project notes, from the problem each project tackles to its implementation.","summary0":"Find routes through a fictional campus with 24 locations and 32 passages using semantic web data.","summary1":"Estimates footballers’ market values and compares model predictions with each player’s last valuation.","summary2":"A football match centre for live scores, fixtures, standings, and knockout brackets.","summary3":"Forecasts home wins, draws, and away wins across five European football leagues using Python.","summary4":"Predicts nightly room prices and lets visitors explore hotel segments in an interactive tourism dashboard.","summary5":"My GitHub profile README introduces my AI and NLP work and links to selected projects.","summary6":"The source for this portfolio, including its pixel artwork, three languages, and light and dark themes.","summary7":"Corrects French spelling with a sequence-to-sequence LSTM trained on the Lexique383 lexicon.","summary8":"An online shop with a product catalogue, shopping cart, checkout, and administration area.","summary9":"A French-language university assistant built with Rasa and served by three Docker services."});
  Object.assign(translations.fr,{"myWork":"Mon travail","goBack":"← Retour","workIntro":"Découvrez mes projets en apprentissage automatique, en TAL et en développement web. Sélectionnez une carte pour consulter le projet.","journalLabel":"Journal","journalIntro":"Parcourez les notes sur chaque projet, de sa problématique à sa mise en œuvre.","summary0":"Calcule des itinéraires sur un campus fictif de 24 lieux et 32 passages grâce aux données du Web sémantique.","summary1":"Estime la valeur marchande des footballeurs et compare les prédictions à leur dernière valorisation.","summary2":"Un centre de matchs de football avec scores en direct, calendrier, classements et tableaux des phases finales.","summary3":"Prédit en Python les victoires à domicile, les nuls et les victoires à l’extérieur dans cinq championnats européens.","summary4":"Prédit le prix des nuitées et permet d’explorer les segments hôteliers dans un tableau de bord interactif.","summary5":"Le README de mon profil GitHub présente mes travaux en IA et en TAL et donne accès à mes projets.","summary6":"Le code de ce portfolio, avec ses illustrations en pixel art, ses trois langues et ses thèmes clair et sombre.","summary7":"Corrige l’orthographe française avec un modèle LSTM de séquence à séquence entraîné sur Lexique383.","summary8":"Boutique en ligne avec catalogue, panier, passage de commande et espace d’administration.","summary9":"Assistant universitaire francophone construit avec Rasa et déployé avec trois services Docker."});
  Object.assign(translations.ar,{"myWork":"أعمالي","goBack":"عودة","workIntro":"اكتشف مشاريعي في التعلم الآلي ومعالجة اللغة وتطوير الويب. اختر بطاقة للاطلاع على التفاصيل والروابط.","journalLabel":"المذكرات","journalIntro":"تصفح ملاحظات المشاريع من تحديد المشكلة إلى تنفيذ الحل.","summary0":"يحسب المسارات في حرم جامعي افتراضي يضم 24 موقعًا و32 ممرًا باستخدام بيانات الويب الدلالي.","summary1":"يقدّر القيمة السوقية للاعبين ويقارن التوقعات بآخر تقييم لكل لاعب.","summary2":"مركز لمتابعة نتائج كرة القدم مباشرةً والمواعيد والترتيب وأدوار خروج المغلوب.","summary3":"يتوقع باستخدام بايثون الفوز داخل الملعب أو خارجه والتعادل في خمس دوريات أوروبية.","summary4":"يتوقع أسعار الليالي الفندقية ويتيح استكشاف فئات الفنادق في لوحة تفاعلية.","summary5":"ملف تعريفي على غيت هاب يعرض أعمالي في الذكاء الاصطناعي ومعالجة اللغة ويربط بمشاريعي.","summary6":"شفرة هذا الموقع، بما فيها رسوم البكسل واللغات الثلاث والوضعان الفاتح والداكن.","summary7":"يصحح الأخطاء الإملائية بالفرنسية بنموذج LSTM مدرّب على معجم Lexique383.","summary8":"متجر إلكتروني يضم كتالوج منتجات وسلة مشتريات وإتمام الطلب ولوحة إدارة.","summary9":"مساعد جامعي باللغة الفرنسية مبني باستخدام Rasa ويعمل عبر ثلاث خدمات Docker."});
  const setLanguage = language => {
    const copy = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = copy[element.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => { element.placeholder = copy[element.dataset.i18nPlaceholder]; });
    staticText.forEach(([node, original]) => {
      const text = original.trim();
      node.textContent = language === 'en' ? original : original.replace(text, language === 'ar' ? translateArabic(text) : translateFrench(text));
    });
    staticLabels.forEach(([element, original]) => {
      const translated = arabicText[original] || original.replace(/^View (.*) repository on GitHub$/, (_, title) => `عرض مستودع ${translateArabic(title)} على غيت هاب`);
      const frenchLabel = frenchText[original] || original.replace(/^View (.*) repository on GitHub$/, (_, title) => `Voir le dépôt ${translateFrench(title)} sur GitHub`);
      element.setAttribute('aria-label', language === 'ar' ? translated : language === 'fr' ? frenchLabel : original);
    });
    document.title = language === 'ar' ? 'محمد لعريبي — مهندس الذكاء الاصطناعي والتعلّم الآلي' : language === 'fr' ? 'Mohamed Laaribi — Ingénieur en IA et apprentissage automatique' : originalTitle;
    if (description) description.content = language === 'ar' ? 'محمد لعريبي، مهندس ذكاء اصطناعي وتعلّم آلي ومطور تطبيقات متكاملة مقيم في المغرب. اكتشف مشاريعي وخبرتي ومهاراتي.' : language === 'fr' ? 'Mohamed Laaribi, ingénieur en intelligence artificielle et apprentissage automatique, passionné de données et développeur web au Maroc. Découvrez mes projets, mon parcours et mes compétences.' : originalDescription;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description.content;
    const menu = document.querySelector('.menu-toggle');
    if (menu) menu.setAttribute('aria-label', menuLabel(menu.getAttribute('aria-expanded') === 'true'));
    languageButtons.forEach(button => {
      const active = button.dataset.language === language;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('portfolio-language', language); } catch {}
    applyTheme(document.documentElement.dataset.theme);
    const yearLabel = document.querySelector('#year');
    if (yearLabel) yearLabel.textContent = new Intl.NumberFormat(language === 'ar' ? 'ar' : 'en', { useGrouping: false }).format(new Date().getFullYear());
    refreshRepositories();
  };
  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('portfolio-language'); } catch {}
  setLanguage(savedLanguage && translations[savedLanguage] ? savedLanguage : 'en');
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    const closeMenu = (restoreFocus = false) => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', menuLabel(false));
      links.classList.remove('is-open');
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', menuLabel(!open));
      links.classList.toggle('is-open', !open);
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      closeMenu();
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
    });
    document.addEventListener('click', event => {
      if (toggle.getAttribute('aria-expanded') === 'true' && !links.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
      if (event.matches) closeMenu();
    });
  }
  const form = document.querySelector('#contact-form');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const arabic = document.documentElement.lang === 'ar';
    const french = document.documentElement.lang === 'fr';
    const subject = `${arabic ? 'رسالة عبر الموقع من' : french ? 'Message du portfolio de' : 'Portfolio contact from'} ${String(data.get('name')).trim()}`;
    const body = `${arabic ? 'مرحباً محمد،' : french ? 'Bonjour Mohamed,' : 'Hi Mohamed,'}\n\n${String(data.get('message')).trim()}\n\n— ${String(data.get('name')).trim()}\n${String(data.get('email')).trim()}`;
    const note = document.querySelector('#form-note');
    if (note) note.textContent = arabic ? 'سيفتح تطبيق البريد الإلكتروني برسالة جاهزة للإرسال. إذا لم يفتح، راسلني مباشرة على mohamedlaaribi45@gmail.com.' : french ? 'Votre application e-mail va s’ouvrir avec le message prêt à envoyer. Si elle ne s’ouvre pas, écrivez directement à mohamedlaaribi45@gmail.com.' : 'Your email app should open with the message ready to send. If it does not, email mohamedlaaribi45@gmail.com directly.';
    window.location.href = `mailto:mohamedlaaribi45@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  const githubProjects = document.querySelector('#github-projects');
  const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  if (githubProjects) {
    const excludedRepositories = new Set(['cold-family-feud', 'minter-dapp']);
    const descriptions = {
  "CampusBot": [
    "Find routes through a fictional campus with 24 locations and 32 passages using semantic web data.",
    "Calcule des itinéraires sur un campus fictif de 24 lieux et 32 passages grâce aux données du Web sémantique.",
    "يحسب المسارات في حرم جامعي افتراضي يضم 24 موقعًا و32 ممرًا باستخدام بيانات الويب الدلالي."
  ],
  "Football-Player-Market-Value-Prediction": [
    "Estimates footballers’ market values and compares model predictions with each player’s last valuation.",
    "Estime la valeur marchande des footballeurs et compare les prédictions à leur dernière valorisation.",
    "يقدّر القيمة السوقية للاعبين ويقارن التوقعات بآخر تقييم لكل لاعب."
  ],
  "Footy": [
    "A football match centre for live scores, fixtures, standings, and knockout brackets.",
    "Un centre de matchs de football avec scores en direct, calendrier, classements et tableaux des phases finales.",
    "مركز لمتابعة نتائج كرة القدم مباشرةً والمواعيد والترتيب وأدوار خروج المغلوب."
  ],
  "Games-predictor": [
    "Forecasts home wins, draws, and away wins across five European football leagues using Python.",
    "Prédit en Python les victoires à domicile, les nuls et les victoires à l’extérieur dans cinq championnats européens.",
    "يتوقع باستخدام بايثون الفوز داخل الملعب أو خارجه والتعادل في خمس دوريات أوروبية."
  ],
  "Hotel-Price-Prediction-and-Tourism-Analytics": [
    "Predicts nightly room prices and lets visitors explore hotel segments in an interactive tourism dashboard.",
    "Prédit le prix des nuitées et permet d’explorer les segments hôteliers dans un tableau de bord interactif.",
    "يتوقع أسعار الليالي الفندقية ويتيح استكشاف فئات الفنادق في لوحة تفاعلية."
  ],
  "MO7KUN": [
    "My GitHub profile README introduces my AI and NLP work and links to selected projects.",
    "Le README de mon profil GitHub présente mes travaux en IA et en TAL et donne accès à mes projets.",
    "ملف تعريفي على غيت هاب يعرض أعمالي في الذكاء الاصطناعي ومعالجة اللغة ويربط بمشاريعي."
  ],
  "MO7KUN.github.io": [
    "The source for this portfolio, including its pixel artwork, three languages, and light and dark themes.",
    "Le code de ce portfolio, avec ses illustrations en pixel art, ses trois langues et ses thèmes clair et sombre.",
    "شفرة هذا الموقع، بما فيها رسوم البكسل واللغات الثلاث والوضعان الفاتح والداكن."
  ],
  "Smart-Spell-Checker": [
    "Corrects French spelling with a sequence-to-sequence LSTM trained on the Lexique383 lexicon.",
    "Corrige l’orthographe française avec un modèle LSTM de séquence à séquence entraîné sur Lexique383.",
    "يصحح الأخطاء الإملائية بالفرنسية بنموذج LSTM مدرّب على معجم Lexique383."
  ],
  "Soubai-Shop": [
    "An online shop with a product catalogue, shopping cart, checkout, and administration area.",
    "Boutique en ligne avec catalogue, panier, passage de commande et espace d’administration.",
    "متجر إلكتروني يضم كتالوج منتجات وسلة مشتريات وإتمام الطلب ولوحة إدارة."
  ],
  "UniversiBot": [
    "A French-language university assistant built with Rasa and served by three Docker services.",
    "Assistant universitaire francophone construit avec Rasa et déployé avec trois services Docker.",
    "مساعد جامعي باللغة الفرنسية مبني باستخدام Rasa ويعمل عبر ثلاث خدمات Docker."
  ]
};
    const loadRepositories = async () => {
      const repositories = [];
      for (let page = 1; ; page += 1) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 12000);
        try {
          const response = await fetch(`https://api.github.com/users/MO7KUN/repos?sort=created&direction=desc&per_page=100&page=${page}`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
            cache: 'no-cache'
          });
          if (!response.ok) throw new Error('GitHub repositories could not be loaded.');
          const batch = await response.json();
          if (!Array.isArray(batch)) throw new Error('Unexpected GitHub response.');
          repositories.push(...batch);
          if (batch.length < 100) return repositories;
        } finally {
          clearTimeout(timeout);
        }
      }
    };

    let repositories = Object.keys(descriptions).map(name => ({ name }));
    refreshRepositories = () => {
      const knownNames = Object.keys(descriptions);
      const titles = ["CampusBot","Player Value Prediction","Footy","Games Predictor","Hotel Price Predictions","GitHub Profile","Portfolio","Smart Spell Checker","Soubai Shop","UniversiBot"];
      githubProjects.innerHTML = repositories.map(repo => {
        const id = knownNames.indexOf(repo.name);
        const href = id < 0 ? 'https://github.com/MO7KUN/'+encodeURIComponent(repo.name) : '#note-'+id+'-work';
        return '<a class="gallery-card" href="'+href+'"><img alt="" width="310" height="310" src="assets/studio/'+(id < 0 ? 6 : id)+'.webp"><h3>'+escapeHtml(titles[id] || repo.name)+'</h3></a>';
      }).join('');
      document.dispatchEvent(new Event('galleryupdate'));
    };
    refreshRepositories();
    const startLoading = async () => {
      try {
        const latest = await loadRepositories();
        repositories = latest.filter(repo => repo.private === false && !excludedRepositories.has(repo.name.toLowerCase()))
          .sort((a, b) => a.name.localeCompare(b.name, 'en'));
        refreshRepositories();
      } catch {
        // Keep the bundled public catalogue available when GitHub is offline or rate-limited.
      }
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); startLoading(); }
      }, { rootMargin: '500px' });
      observer.observe(githubProjects);
    } else startLoading();
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar' : 'en', { useGrouping: false }).format(new Date().getFullYear());
});

document.addEventListener('DOMContentLoaded', () => {
  const views = Array.from(document.querySelectorAll('main > section'));
  const trail = [];
  function route() {
    const key = location.hash.slice(1);
    const note = /^note-([0-9]+)-(work|journal)$/.exec(key);
    const target = note ? 'note-'+note[1] : ({experience:'about','github-projects':'work','main':'home'})[key] || key;
    const current = views.find(view => view.id === target) || views[0];
    views.forEach(view => {view.hidden = view !== current;});
    document.body.classList.toggle('landing',current.id === 'home');
    const currentKey = key || 'home';
    const previousIndex = trail.lastIndexOf(currentKey);
    if (previousIndex >= 0) trail.splice(previousIndex + 1);
    else trail.push(currentKey);
    const parent = trail.at(-2) || (note ? note[2] : 'home');
    document.querySelector('#return-link').href = '#' + parent;
    if(key === 'github-projects') window.scrollTo(0,0);
    else window.scrollTo({top:0,behavior:'instant'});
    current.setAttribute('tabindex','-1');
    if(key) current.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',route); route();
  const clock = document.querySelector('#clock');
  function tick() {
    const now = new Date();
    const fmt = opts => new Intl.DateTimeFormat(document.documentElement.lang,{timeZone:'Africa/Casablanca',...opts}).format(now);
    clock.textContent = fmt({weekday:'long'})+'\n'+fmt({hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  }
  tick(); setInterval(tick,10000);
});

document.addEventListener('DOMContentLoaded', () => {
  const portrait = matchMedia('(orientation: portrait) and (max-width: 1100px)');
  const pages = new Map();
  let frame;
  const shell = document.createElement('div');
  shell.className = 'screen-shell';
  const header = document.querySelector('.pagebar'), main = document.querySelector('main'), footer = document.querySelector('.site-footer');
  header.before(shell);
  shell.append(header,main,footer);
  for (const gallery of document.querySelectorAll('.even-grid')) {
    const pager = document.createElement('nav');
    pager.className = 'gallery-pager';
    const previous = document.createElement('button'), next = document.createElement('button'), number = document.createElement('output');
    previous.textContent = '‹'; next.textContent = '›';
    pager.append(previous,number,next); gallery.after(pager);
    pages.set(gallery,{page:0,pager,number,previous,next});
    previous.onclick = () => {pages.get(gallery).page--; layout();};
    next.onclick = () => {pages.get(gallery).page++; layout();};
  }
  function layout() {
    shell.style.zoom = '1';
    shell.style.width = document.documentElement.clientWidth+'px';
    for (const [grid,p] of pages) {
      const cards = [...grid.children];
      const perPage = portrait.matches ? Math.max(1,cards.length) : innerWidth < 940 || innerHeight < 550 ? 3 : 6;
      const count = Math.max(1,Math.ceil(cards.length/perPage));
      p.page = Math.max(0,Math.min(p.page,count-1));
      cards.forEach((card,i)=>{card.hidden = Math.floor(i/perPage)!==p.page;});
      p.previous.disabled = p.page === 0; p.next.disabled = p.page === count-1;
      const lang = document.documentElement.lang;
      p.previous.setAttribute('aria-label',({ar:'السابق',fr:'Précédent'})[lang] || 'Previous page');
      p.next.setAttribute('aria-label',({ar:'التالي',fr:'Suivant'})[lang] || 'Next page');
      p.number.value = (p.page+1)+' / '+count;
      p.pager.hidden = count === 1;
    }
    if (!portrait.matches) {
      const naturalHeight = shell.offsetHeight;
      shell.style.zoom = String(Math.min(1,(document.documentElement.clientHeight-8)/Math.max(1,naturalHeight)));
    }
  }
  function schedule(){ cancelAnimationFrame(frame); frame=requestAnimationFrame(layout); }
  window.addEventListener('resize',schedule);
  window.addEventListener('hashchange',schedule);
  document.addEventListener('galleryupdate',schedule);
  document.addEventListener('load',schedule,true);
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.fonts?.ready.then(schedule);
  schedule();
});