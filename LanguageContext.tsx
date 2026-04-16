import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  fr: {
    // Dashboard
    slogan: "Scannez votre sol, cultivez mieux",
    subSlogan: "Diagnostic instantané et recommandations personnalisées.",
    takePhoto: "Prendre une photo",
    orSpeak: "Ou parlez directement",
    voiceCommand: "Commande vocale",
    darijaOrFrench: "Arabe (Darija) ou Français",
    recentAnalyses: "Dernières analyses",
    viewAll: "Voir tout",
    orderBanafert: "Commander BANAFERT",
    pricePerBag: "150 DH / Sac 25kg",
    
    // Scan
    soilAnalysis: "Analyse du sol",
    takeSoilPhoto: "Prenez une photo de votre terre",
    lightingAdvice: "Assurez-vous que l'éclairage est bon pour un diagnostic précis.",
    openCamera: "Ouvrir l'appareil photo",
    analyzing: "Analyse en cours...",
    startDiagnostic: "Lancer le diagnostic",
    aiAdvice: "L'IA BANAFERT analyse la texture, l'humidité et la composition visuelle pour vous donner le meilleur conseil.",
    culture: "Culture envisagée",
    additionalInfo: "Informations additionnelles",
    selectCulture: "Choisir une culture",
    manualSoilType: "Type de sol (Manuel)",
    autoDetect: "Détection automatique par IA",
    soilTypes: {
      sableux: "Sableux",
      limoneux: "Limoneux",
      argileux: "Argileux",
      calcaire: "Calcaire"
    },
    crops: {
      tomate: "Tomate",
      ble: "Blé",
      olivier: "Olivier",
      agrumes: "Agrumes",
      maraichage: "Maraîchage"
    },
    
    // Results
    diagnosticTitle: "Diagnostic BANAFERT",
    irrigation: "Irrigation",
    recommendedQty: "Quantité recommandée",
    interventionDelay: "Délai d'intervention",
    banafertDose: "Dose recommandée",
    bagsCount: "Nombre de sacs (25kg)",
    estimatedPrice: "Prix estimé",
    expertAdvice: "Conseil d'expert",
    fertPlan: "Plan de Fertilisation Détaillé",
    applicationTiming: "Période d'application",
    applicationAmount: "Quantité par application",
    beforePlanting: "Avant plantation",
    atFlowering: "À la floraison",
    atSemis: "Avant semis",
    atAutumn: "Automne",
    atSpring: "Printemps",
    atGrowth: "En cours de cycle",
    sources: "Sources & Références",
    groundingInfo: "Informations basées sur des recherches en temps réel.",
    calendar: "Calendrier",
    calendarTitle: "Calendrier de Fertilisation",
    calendarSub: "Planifiez vos interventions pour un rendement optimal.",
    today: "Aujourd'hui",
    upcoming: "À venir",
    completed: "Terminé",
    noEvents: "Aucune intervention prévue.",
    markAsDone: "Marquer comme fait",
    notifTitle: "Rappel d'intervention",
    notifBody: "Une session de {type} est prévue demain pour votre culture de {culture}.",
    order: "Commander",
    home: "Accueil",
    shop: "Boutique",
    scan: "Scan",
    profile: "Profil",
    bags: "Sacs",
    recommendationDisclaimer: "* Cette recommandation est basée sur des besoins moyens et peut varier selon l'état réel du sol.",
    soil: "Sol",
    type: "Type",
    fertility: "Fertilité",
    within: "dans les",
    bidon: "Bidon",
    sac: "Sac",
    description: "Description",
    landSurface: "Surface du terrain (Hectares)",
    calcOptimal: "Nous calculerons la quantité optimale pour vous",
    enterQuantity: "Entrez la quantité souhaitée",
    applyRecommended: "Appliquer la quantité recommandée",
    deliveryInfo: "Informations de livraison",
    subDiscountApplied: "Remise abonné 5% incluse",
    bulkDiscountApplied: "Remise 2% incluse",
    fillAllInfo: "Veuillez remplir toutes les informations",
    saved: "Enregistré",
    profileUpdated: "Votre profil a été mis à jour avec succès.",
    understood: "Compris !",
    cancel: "Annuler",
    retry: "Réessayer",
    trainingTicket: "Billet de Formation",
    date: "Date",
    hour: "Heure",
    emailConfirmationSent: "Un e-mail de confirmation a été envoyé.",
    orderDetails: "Détails de la commande",
    tracking: "Suivi de livraison",
    articles: "Articles",
    orderReceived: "Commande reçue",
    prepInProgress: "Préparation en cours",
    onTheWay: "En route vers vous",
    packageDropped: "Colis déposé",
    deliveryLocation: "Lieu de livraison",
    livePosition: "Position en direct",
    subtotal: "Sous-total",
    discountLabel: "Remise",
    pendingStatus: "En attente",
    confirmedStatus: "Confirmée",
    shippedStatus: "Expédiée",
    deliveredStatus: "Livrée",
    locationDetected: "Localisation détectée",
    observationsPlaceholder: "Entrez vos observations ici...",
    analysisError: "Une erreur est survenue lors de l'analyse. Veuillez réessayer.",
    
    // Shop
    shopTitle: "Boutique BANAFERT",
    shopSub: "Engrais organique de haute qualité pour vos terres.",
    quantity: "Quantité",
    total: "Total",
    ordered: "Commandé !",
    viewTracking: "Voir les détails du suivi",
    subscription: "Abonnement BANAFERT",
    subscriptionSub: "Livraison mensuelle automatique et -5% sur vos commandes.",
    learnMore: "En savoir plus",
    
    // Calculator
    calcTitle: "Calculateur de Fertilisation",
    calcSub: "Obtenez une recommandation précise en quelques clics.",
    calcArea: "Surface (Hectares)",
    calcSoil: "Type de sol",
    calcResult: "Votre recommandation BANAFERT",
    calcApply: "Calculer la dose",
    
    // History
    history: "Historique",
    historySub: "Retrouvez toutes vos analyses passées.",
    search: "Rechercher...",
    monthlySummary: "Résumé mensuel",
    analyses: "Analyses",
    usedBanafert: "BANAFERT utilisé",
    
    // Voice
    listening: "Écoute activée...",
    voiceExample: "Ex: 'Analyse mon sol' ou 'Commande 5 sacs'",
    voiceProcessing: "Traitement de votre demande...",
    
    // Weather
    weatherTitle: "Météo Agricole",
    humidity: "Humidité",
    wind: "Vent",
    feelsLike: "Ressenti",
    weatherAdvice: "Conseil météo",
    weatherAdviceGood: "Conditions idéales pour l'épandage de BANAFERT.",
    weatherAdviceBad: "Attention au vent fort, reportez l'épandage.",
    weatherAdviceRain: "Pluie prévue, idéal pour l'absorption naturelle.",

    // Profile
    personalInfo: "Informations personnelles",
    fullName: "Nom complet",
    phone: "Téléphone",
    email: "Email",
    preferences: "Préférences",
    language: "Langue",
    notifications: "Notifications",
    subscriptionStatus: "Statut de l'abonnement",
    active: "Actif",
    inactive: "Inactif",
    save: "Enregistrer",
    logout: "Déconnexion",

    // Subscription Page
    subTitle: "Abonnement BANAFERT",
    subHero: "Simplifiez votre agriculture avec nos forfaits sur mesure.",
    subBenefit1: "Livraison mensuelle automatique",
    subBenefit2: "-5% sur tous les produits",
    subBenefit3: "Support expert prioritaire",
    subBenefit4: "Analyses de sol illimitées",
    planSmall: "Petit Agriculteur",
    planMedium: "Exploitation Moyenne",
    planLarge: "Grande Exploitation",
    perMonth: "/ mois",
    subscribe: "S'abonner maintenant",
    manageSub: "Gérer mon abonnement",
    currentPlan: "Votre forfait actuel",
    
    // Trainings
    trainings: "Formations",
    trainingsSub: "Développez vos compétences avec nos experts.",
    availableTrainings: "Formations disponibles",
    duration: "Durée",
    publicTarget: "Public cible",
    viewSlots: "Voir les créneaux",
    availableSlots: "Créneaux disponibles",
    reservePlace: "Réserver ma place",
    booking: "Réservation",
    yourInfo: "Vos informations",
    cooperative: "Coopérative (optionnel)",
    payment: "Paiement",
    onlinePayment: "Paiement en ligne (CIH/Carte bancaire)",
    onSitePayment: "Paiement sur place",
    additionalNotes: "Notes complémentaires",
    confirmBooking: "Confirmer ma réservation",
    bookingSuccess: "Réservation effectuée !",
    myTrainings: "Mes formations",
    upcomingTrainings: "Prochaines formations",
    trainingHistory: "Historique",
    viewTicket: "Voir le billet",
    modify: "Modifier",
    downloadCertificate: "Télécharger certificat",
    trainer: "Formateur",
    location: "Lieu",
    free: "Gratuit",
    sun: "Dim", mon: "Lun", tue: "Mar", wed: "Mer", thu: "Jeu", fri: "Ven", sat: "Sam",
    statusConfirmed: "Confirmée",
    statusPending: "En attente",
    noTrainingHistory: "Aucun historique de formation.",
    available: "disponible(s)",
    downloadTicket: "Télécharger le billet",
    training: "Formation",
  },
  ar: {
    // Dashboard
    slogan: "امسح تربتك، ازرع بشكل أفضل",
    subSlogan: "تشخيص فوري وتوصيات مخصصة.",
    takePhoto: "التقاط صورة",
    orSpeak: "أو تحدث مباشرة",
    voiceCommand: "الأوامر الصوتية",
    darijaOrFrench: "العربية (الدارجة) أو الفرنسية",
    recentAnalyses: "آخر التحاليل",
    viewAll: "عرض الكل",
    orderBanafert: "طلب سماد بانافرت",
    pricePerBag: "150 درهم / كيس 25 كغ",
    
    // Scan
    soilAnalysis: "تحليل التربة",
    takeSoilPhoto: "التقط صورة لتربتك",
    lightingAdvice: "تأكد من أن الإضاءة جيدة للحصول على تشخيص دقيق.",
    openCamera: "فتح الكاميرا",
    analyzing: "جاري التحليل...",
    startDiagnostic: "بدء التشخيص",
    aiAdvice: "يقوم ذكاء بانافرت بتحليل الملمس والرطوبة والتركيب البصري ليعطيك أفضل نصيحة.",
    culture: "الزراعة المقصودة",
    additionalInfo: "معلومات إضافية",
    selectCulture: "اختر الزراعة",
    manualSoilType: "نوع التربة (يدوي)",
    autoDetect: "الكشف التلقائي بالذكاء الاصطناعي",
    soilTypes: {
      sableux: "رملي",
      limoneux: "طمي",
      argileux: "طيني",
      calcaire: "كلسي"
    },
    crops: {
      tomate: "طماطم",
      ble: "قمح",
      olivier: "زيتون",
      agrumes: "حمضيات",
      maraichage: "خضروات متنوعة"
    },
    
    // Results
    diagnosticTitle: "تشخيص بانافرت",
    irrigation: "الري",
    recommendedQty: "الكمية الموصى بها",
    interventionDelay: "موعد التدخل",
    banafertDose: "الكمية الموصى بها",
    bagsCount: "عدد الأكياس (25 كغ)",
    estimatedPrice: "السعر التقديري",
    expertAdvice: "نصيحة الخبير",
    fertPlan: "خطة التسميد المفصلة",
    applicationTiming: "فترة التطبيق",
    applicationAmount: "الكمية لكل تطبيق",
    beforePlanting: "قبل الزراعة",
    atFlowering: "عند التزهير",
    atSemis: "قبل البذر",
    atAutumn: "الخريف",
    atSpring: "الربيع",
    atGrowth: "خلال دورة النمو",
    sources: "المصادر والمراجع",
    groundingInfo: "معلومات مبنية على أبحاث في الوقت الفعلي.",
    calendar: "التقويم",
    calendarTitle: "تقويم التسميد",
    calendarSub: "خطط لتدخلاتك للحصول على مردود مثالي.",
    today: "اليوم",
    upcoming: "قادم",
    completed: "مكتمل",
    noEvents: "لا توجد تدخلات مقررة.",
    markAsDone: "تحديد كمكتمل",
    notifTitle: "تذكير بالتدخل",
    notifBody: "من المقرر إجراء جلسة {type} غداً لزراعة {culture} الخاصة بك.",
    order: "طلب",
    home: "الرئيسية",
    shop: "المتجر",
    scan: "مسح",
    profile: "الملف الشخصي",
    bags: "أكياس",
    recommendationDisclaimer: "* تعتمد هذه التوصية على متوسط الاحتياجات وقد تختلف حسب حالة التربة.",
    soil: "تربة",
    type: "النوع",
    fertility: "الخصوبة",
    within: "خلال",
    bidon: "عبوة",
    sac: "كيس",
    description: "الوصف",
    landSurface: "مساحة الأرض (هكتار)",
    calcOptimal: "سنقوم بحساب الكمية المثالية لك",
    enterQuantity: "أدخل الكمية المطلوبة",
    applyRecommended: "تطبيق الكمية الموصى بها",
    deliveryInfo: "معلومات التوصيل",
    subDiscountApplied: "خصم الاشتراك 5% متضمن",
    bulkDiscountApplied: "خصم 2% متضمن",
    fillAllInfo: "يرجى ملء جميع المعلومات",
    saved: "تم الحفظ",
    profileUpdated: "تم تحديث ملفك الشخصي بنجاح.",
    understood: "تم الفهم",
    cancel: "إلغاء",
    retry: "إعادة المحاولة",
    trainingTicket: "تذكرة التدريب",
    date: "التاريخ",
    hour: "الساعة",
    emailConfirmationSent: "تم إرسال بريد تأكيدي.",
    orderDetails: "تفاصيل الطلب",
    tracking: "تتبع الشحنة",
    articles: "المنتجات",
    orderReceived: "تم استلام الطلب",
    prepInProgress: "قيد التحضير",
    onTheWay: "في الطريق إليك",
    packageDropped: "تم تسليم الطرد",
    deliveryLocation: "موقع التوصيل",
    livePosition: "موقع مباشر",
    subtotal: "المجموع الفرعي",
    discountLabel: "الخصم",
    pendingStatus: "في الانتظار",
    confirmedStatus: "تم التأكيد",
    shippedStatus: "تم الشحن",
    deliveredStatus: "تم التوصيل",
    locationDetected: "تم اكتشاف الموقع",
    observationsPlaceholder: "أدخل ملاحظاتك هنا...",
    analysisError: "حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.",
    
    // Shop
    shopTitle: "متجر بانافرت",
    shopSub: "سماد عضوي عالي الجودة لأراضيكم.",
    quantity: "الكمية",
    total: "المجموع",
    ordered: "تم الطلب!",
    viewTracking: "عرض تفاصيل التتبع",
    subscription: "اشتراك بانافرت",
    subscriptionSub: "توصيل شهري تلقائي وخصم 5% على طلباتكم.",
    learnMore: "لمعرفة المزيد",
    
    // Calculator
    calcTitle: "حاسبة التسميد",
    calcSub: "احصل على توصية دقيقة في بضع نقرات.",
    calcArea: "المساحة (هكتار)",
    calcSoil: "نوع التربة",
    calcResult: "توصية بانافرت الخاصة بك",
    calcApply: "احسب الكمية",
    
    // History
    history: "السجل",
    historySub: "تجد هنا جميع تحاليلك السابقة.",
    search: "بحث...",
    monthlySummary: "ملخص شهري",
    analyses: "التحاليل",
    usedBanafert: "بانافرت المستخدم",
    
    // Voice
    listening: "جاري الاستماع...",
    voiceExample: "مثال: 'حلل تربتي' أو 'طلب 5 أكياس'",
    voiceProcessing: "جاري معالجة طلبك...",

    // Weather
    weatherTitle: "الطقس الفلاحي",
    humidity: "الرطوبة",
    wind: "الرياح",
    feelsLike: "المحسوسة",
    weatherAdvice: "نصيحة الطقس",
    weatherAdviceGood: "ظروف مثالية لاستخدام سماد بانافيرت.",
    weatherAdviceBad: "انتبه للرياح القوية، أجل عملية التسميد.",
    weatherAdviceRain: "توقعات بالمطر، مثالي للامتصاص الطبيعي.",

    // Profile
    personalInfo: "المعلومات الشخصية",
    fullName: "الاسم الكامل",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    preferences: "التفضيلات",
    language: "اللغة",
    notifications: "التنبيهات",
    subscriptionStatus: "حالة الاشتراك",
    active: "نشط",
    inactive: "غير نشط",
    save: "حفظ",
    logout: "تسجيل الخروج",

    // Subscription Page
    subTitle: "اشتراك بانافرت",
    subHero: "بسط زراعتك مع باقاتنا المخصصة.",
    subBenefit1: "توصيل شهري تلقائي",
    subBenefit2: "خصم 5% على جميع المنتجات",
    subBenefit3: "دعم فني ذو أولوية",
    subBenefit4: "تحاليل تربة غير محدودة",
    planSmall: "فلاح صغير",
    planMedium: "ضيعة متوسطة",
    planLarge: "ضيعة كبيرة",
    perMonth: "/ شهر",
    subscribe: "اشترك الآن",
    manageSub: "إدارة اشتراكي",
    currentPlan: "باقتك الحالية",
    
    // Trainings
    trainings: "التدريبات",
    trainingsSub: "طور مهاراتك مع خبرائنا.",
    availableTrainings: "التدريبات المتاحة",
    duration: "المدة",
    publicTarget: "الجمهور المستهدف",
    viewSlots: "عرض المواعيد",
    availableSlots: "المواعيد المتاحة",
    reservePlace: "حجز مكاني",
    booking: "الحجز",
    yourInfo: "معلوماتك",
    cooperative: "التعاونية (اختياري)",
    payment: "الأداء",
    onlinePayment: "الأداء عبر الإنترنت (CIH/بطاقة بنكية)",
    onSitePayment: "الأداء في عين المكان",
    additionalNotes: "ملاحظات إضافية",
    confirmBooking: "تأكيد حجزي",
    bookingSuccess: "تم الحجز بنجاح!",
    myTrainings: "تدريباتي",
    upcomingTrainings: "التدريبات القادمة",
    trainingHistory: "السجل",
    viewTicket: "عرض التذكرة",
    modify: "تعديل",
    downloadCertificate: "تحميل الشهادة",
    trainer: "المكون",
    location: "المكان",
    free: "مجاني",
    sun: "أحد", mon: "إثن", tue: "ثلاث", wed: "أربع", thu: "خميس", fri: "جمعة", sat: "سبت",
    statusConfirmed: "مؤكد",
    statusPending: "في الانتظار",
    noTrainingHistory: "لا يوجد سجل للتدريبات.",
    available: "متاح",
    downloadTicket: "تحميل التذكرة",
    training: "التدريب",
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string) => {
    const keys = key.split('.');
    let value = (translations[language] as any);
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k];
      } else {
        return key;
      }
    }
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'} className={language === 'ar' ? 'font-sans' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
