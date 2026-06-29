/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      cases: 'Cases',
      whyChoose: 'Why Me',
      reviews: 'Reviews',
      contact: 'Contact',
      callNow: 'Call Now',
      bookApp: 'Book Appointment',
    },
    hero: {
      tag: 'Aesthetic & Clinical Dentistry',
      titleLine1: 'Sculpting Healthy,',
      titleLine2: 'Premium Smiles',
      subtitle: 'Cairo University Dentist • Cosmetic Smile Architect',
      desc: 'Kasr Al Ainy graduate combining daily academic precision with high-end private clinical artistry. Dedicated to delivering natural-looking, luxury veneers, advanced whitening, and evidence-based dental care.',
      cta1: 'Book Premium Consultation',
      cta2: 'WhatsApp Booking',
      availability: 'Accepting Appointments',
      location: 'Cairo, Egypt',
      experienceBadge: '7+ Years academic & clinical experience',
    },
    about: {
      tag: 'Kasr Al Ainy Graduate',
      title: 'Academic Precision Meets Aesthetic Artistry',
      desc1: 'Dr. Peter Ragaey is a professional dentist based in Cairo, Egypt. A graduate of the prestigious Faculty of Oral and Dental Medicine at Kasr Al Ainy, Cairo University, he serves as a resident clinical dentist at the university, where academic innovation meets daily patient care.',
      desc2: 'Dr. Peter specializes in clinical precision and modern cosmetic design. He believes that a premium smile makeover should always preserve structural dental health, using state-of-the-art procedures to deliver Hollywood smile aesthetics that last a lifetime.',
      stat1Val: '5,000+',
      stat1Lbl: 'Patients Treated',
      stat1Desc: 'Personalized clinical care',
      stat2Val: '1,200+',
      stat2Lbl: 'Hollywood Smiles',
      stat2Desc: 'Cosmetic transformations',
      stat3Val: '7+',
      stat3Lbl: 'Years Experience',
      stat3Desc: 'Academic & clinical practice',
      stat4Val: '99.4%',
      stat4Lbl: 'Satisfaction Rate',
      stat4Desc: 'Patient-first feedback',
      achievement1Title: 'Kasr Al Ainy Alumnus',
      achievement1Inst: 'Cairo University',
      achievement1Desc: 'Graduated from Cairo University Faculty of Oral and Dental Medicine, one of the most prestigious dental institutions in the Middle East.',
      achievement2Title: 'Dentist at Cairo University',
      achievement2Inst: 'Faculty of Oral and Dental Medicine',
      achievement2Desc: 'Currently serving as a dentist at Cairo University clinics, combining daily academic research with hands-on clinical training.',
      achievement3Title: 'Evidence-Based Care',
      achievement3Inst: 'Academic Standard',
      achievement3Desc: 'Dedicated to implementing the latest scientific advancements in modern dental procedures to guarantee optimal, long-term oral health.',
    },
    services: {
      tag: 'Aesthetic & Clinical Dental Services',
      title: 'Signature Dental Treatments',
      service1: 'Hollywood Smile & Veneers',
      service1Desc: 'Custom-designed ultra-thin porcelain veneers handcrafted to enhance your natural facial aesthetics and give you a brilliant, confident smile.',
      service2: 'Aesthetic Teeth Whitening',
      service2Desc: 'Premium in-office whitening treatments using advanced cold-light technology to safely remove deep stains and brighten your smile in one session.',
      service3: 'Cosmetic Composite Fillings',
      service3Desc: 'State-of-the-art tooth-colored composite restorations designed to blend seamlessly with your natural tooth structure for strength and aesthetics.',
      service4: 'Modern Dental Implants',
      service4Desc: 'Advanced biological tooth replacement procedures using top-tier titanium implants to restore function and confidence with natural aesthetics.',
      service5: 'Prophylaxis & Deep Cleaning',
      service5Desc: 'Comprehensive scaling, root planing, and polishing to eliminate dental plaque, tartar build-up, and ensure healthy, bleeding-free gums.',
      service6: 'Pediatric Dental Care',
      service6Desc: 'Gentle, welcoming preventive checkups, fluoride applications, and cavity fillings customized for children to build early healthy habits.',
    },
    whyChoose: {
      tag: 'Why Dr. Peter Ragaey',
      title: 'Redefining Dental Excellence',
      reason1Title: 'Gold Standard Quality',
      reason1Desc: 'Every clinical step is executed using top-tier dental materials and precision dental instruments to guarantee dental longevity and structural integrity.',
      reason2Title: 'State-of-the-Art Clinic',
      reason2Desc: 'Equipped with modern dental technology, ensuring painless treatments, detailed digital smile planning, and strict infection control standards.',
      reason3Title: 'Bilingual Communication',
      reason3Desc: 'Fully bilingual support. Dr. Peter communicates fluidly in English and Arabic, ensuring all treatment plans, options, and costs are fully transparent.',
      reason4Title: 'Evidence-Based Standard',
      reason4Desc: 'Leveraging active academic residency at Cairo University to practice modern dentistry grounded in the latest clinical research and guidelines.',
    },
    gallery: {
      tag: 'Smile Gallery',
      title: 'Transformative Cases',
      desc: 'Real patient before/after transformations performed by Dr. Peter. Swipe or slide to witness the restoration of aesthetics and function.',
      slideHelp: 'Slide to compare before & after',
    },
    testimonials: {
      tag: 'Patient Reviews',
      title: 'Stories of Confident Smiles',
      review1Text: '"Dr. Peter completely transformed my smile! I did my veneers with him and the result looks incredibly natural. He explained every step and made me feel completely comfortable."',
      review1Author: 'Sarah M.',
      review1Role: 'Cosmetic Patient',
      review2Text: '"A truly professional dentist who respects your time and health. His university background shows in his precision and depth of knowledge. Highly recommended for clinical work."',
      review2Author: 'Ahmed H.',
      review2Role: 'Implants & Crown Patient',
      review3Text: '"I had a severe toothache and was terrified of dental visits. Dr. Peter made the root canal treatment completely painless. His clinic is exceptionally clean and comfortable."',
      review3Author: 'Mariam K.',
      review3Role: 'General Dentistry Patient',
    },
    contact: {
      tag: 'Appointments & Location',
      title: 'Get In Touch Today',
      desc: 'Contact Dr. Peter directly to schedule your appointment or inquire about cosmetic smile makeovers, teeth whitening, veneers, or clinical checkups in Cairo.',
      phoneLbl: 'Phone & Bookings',
      addressLbl: 'Clinic Location',
      addressVal: 'Cairo, Egypt (Consultation details provided upon booking)',
      hoursLbl: 'Practice Hours',
      hoursVal: 'Cairo University Clinics & Private Practice by Appointment',
      waBtn: 'WhatsApp Booking',
      callBtn: 'Call Dr. Peter',
      mapHeader: 'Dr. Peter Ragaey Clinic',
      mapSub: 'Cairo, Egypt',
      mapArea: 'University Area',
      mapDirections: 'Located near major transport routes, convenient parking access and elevator services.',
      mapBtn: 'Open in Maps',
    },
    footer: {
      desc: 'Kasr Al Ainy graduate and Cairo University dentist offering state-of-the-art cosmetic treatments and evidence-based clinical care. Designing healthy, confident smiles.',
      rights: 'All rights reserved.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عن الطبيب',
      services: 'الخدمات',
      cases: 'الحالات',
      whyChoose: 'لماذا نحن',
      reviews: 'الآراء',
      contact: 'اتصل بنا',
      callNow: 'اتصل الآن',
      bookApp: 'حجز موعد',
    },
    hero: {
      tag: 'طب الأسنان التجميلي والعلاجي',
      titleLine1: 'نصنع ابتسامات صحية',
      titleLine2: 'وراقية تدوم طويلاً',
      subtitle: 'طبيب أسنان بجامعة القاهرة • مصمم الابتسامة التجميلية',
      desc: 'خريج قصر العيني يجمع بين الدقة الأكاديمية والمهارة الإكلينيكية الفائقة. ملتزم بتقديم قشور الفينير الطبيعية، وتبييض الأسنان المتطور، والرعاية القائمة على الأدلة العلمية.',
      cta1: 'احجز استشارة تجميلية',
      cta2: 'حجز عبر واتساب',
      availability: 'متاح لحجز المواعيد حالياً',
      location: 'القاهرة، مصر',
      experienceBadge: '+7 سنوات من الخبرة الأكاديمية والسريرية',
    },
    about: {
      tag: 'خريج قصر العيني',
      title: 'الدقة الأكاديمية تلتقي مع الفن التجميلي',
      desc1: 'الدكتور بيتر رجائي طبيب أسنان محترف مقيم في القاهرة، مصر. تخرج من كلية طب وجراحة الفم والأسنان العريقة بقصر العيني، جامعة القاهرة. يعمل حالياً كطبيب أسنان ب عيادات جامعة القاهرة، حيث تلتقي الأبحاث العلمية المبتكرة بالرعاية اليومية للمرضى.',
      desc2: 'يتخصص الدكتور بيتر في الدقة السريرية وتصميم الابتسامة الحديث. يؤمن بأن تجميل الابتسامة يجب أن يحافظ دائماً على صحة الأسنان البنيوية، مستخدماً أحدث الإجراءات الطبية لتقديم نتائج طبيعية ومبهرة تدوم لسنوات.',
      stat1Val: '+٥,٠٠٠',
      stat1Lbl: 'حالة تم علاجها',
      stat1Desc: 'رعاية سريرية مخصصة',
      stat2Val: '+١,٢٠٠',
      stat2Lbl: 'ابتسامة هوليوود',
      stat2Desc: 'تحولات تجميلية ناجحة',
      stat3Val: '+٧',
      stat3Lbl: 'سنوات خبرة',
      stat3Desc: 'ممارسة أكاديمية وسريرية',
      stat4Val: '٩٩.٤٪',
      stat4Lbl: 'نسبة رضا المرضى',
      stat4Desc: 'ملاحظات إيجابية مستمرة',
      achievement1Title: 'خريج قصر العيني',
      achievement1Inst: 'جامعة القاهرة',
      achievement1Desc: 'تخرج من كلية طب وجراحة الفم والأسنان بجامعة القاهرة، وهي واحدة من أقدم وأعرق مؤسسات طب الأسنان في الشرق الأوسط.',
      achievement2Title: 'طبيب بجامعة القاهرة',
      achievement2Inst: 'كلية طب الفم والأسنان',
      achievement2Desc: 'يعمل في عيادات جامعة القاهرة، يجمع بين البحث الأكاديمي والتدريب السريري والعملي اليومي.',
      achievement3Title: 'رعاية قائمة على العلم',
      achievement3Inst: 'المعايير الأكاديمية',
      achievement3Desc: 'ملتزم بتطبيق أحدث التطورات العلمية والأبحاث الطبية لضمان صحة الأسنان ونظافتها على المدى الطويل.',
    },
    services: {
      tag: 'خدمات طب الأسنان التجميلية والعلاجية',
      title: 'أبرز العلاجات والخدمات',
      service1: 'ابتسامة هوليوود وفينير الأسنان',
      service1Desc: 'قشور خزفية (فينير) فائقة الرقة ومصممة خصيصاً لتناسب تقاسيم وجهك، وتمنحك ابتسامة مشرقة وطبيعية.',
      service2: 'تبييض الأسنان التجميلي',
      service2Desc: 'أحدث تقنيات تبييض الأسنان بالضوء البارد لإزالة التصبغات العميقة وتفتيح لون أسنانك بأمان في جلسة واحدة.',
      service3: 'الحشوات التجميلية الضوئية',
      service3Desc: 'ترميمات وحشوات متطورة بلون أسنانك الطبيعي، تندمج بسلاسة مع السن لتمنحه القوة والجمال الطبيعي.',
      service4: 'زراعة الأسنان الحديثة',
      service4Desc: 'تعويض الأسنان المفقودة بأحدث الغرسات الحيوية من التيتانيوم لاستعادة وظيفة المضغ والمظهر الطبيعي بثقة.',
      service5: 'تنظيف وتلميع الأسنان وعلاج اللثة',
      service5Desc: 'إزالة الجير والرواسب وتلميع الأسنان للوقاية من التهابات اللثة وضمان رائحة فم منعشة وصحية.',
      service6: 'طب أسنان الأطفال',
      service6Desc: 'فحوصات وقائية لطيفة وتطبيق الفلورايد وحشو التسوس للأطفال لبناء عادات صحية للفم منذ الصغر.',
    },
    whyChoose: {
      tag: 'لماذا الدكتور بيتر رجائي؟',
      title: 'إعادة تعريف التميز في طب الأسنان',
      reason1Title: 'معايير الجودة الذهبية',
      reason1Desc: 'يتم تنفيذ كل خطوة علاجية باستخدام أفضل الخامات العالمية وأدق الأدوات لضمان استدامة العلاج وصحة الأسنان.',
      reason2Title: 'عيادة مجهزة بأحدث التقنيات',
      reason2Desc: 'نستخدم التكنولوجيا الحديثة لضمان علاج بدون ألم، وتخطيط رقمي متكامل للابتسامة مع تعقيم صارم.',
      reason3Title: 'تواصل ثنائي اللغة متميز',
      reason3Desc: 'يتحدث الدكتور بيتر اللغتين العربية والإنجليزية بطلاقة، مما يضمن شرح خطة العلاج وتكلفتها بوضوح كامل للمريض.',
      reason4Title: 'ممارسة سريرية علمية',
      reason4Desc: 'الاستفادة من العمل الأكاديمي والسريري بجامعة القاهرة لممارسة طب أسنان حديث قائم على الأدلة والأبحاث العلمية.',
    },
    gallery: {
      tag: 'معرض الابتسامات',
      title: 'حالات تم علاجها',
      desc: 'صور واقعية لتحول الابتسامة قبل وبعد العلاج بأيدي الدكتور بيتر. اسحب الشريط لمشاهدة استعادة المظهر والوظيفة.',
      slideHelp: 'اسحب الشريط للمقارنة بين قبل وبعد',
    },
    testimonials: {
      tag: 'آراء المرضى',
      title: 'قصص الابتسامات الواثقة',
      review1Text: '"غير دكتور بيتر شكل ابتسامتي تماماً! عملت الفينير معاه والنتيجة طبيعية جداً وجميلة. كان بيشرحلي كل خطوة وخلاني أحس بالراحة طول فترة العلاج."',
      review1Author: 'سارة م.',
      review1Role: 'مريضة فينير تجميلي',
      review2Text: '"طبيب أسنان محترف ومحترم جداً ويحترم وقت المريض. خلفيته الأكاديمية بجامعة القاهرة واضحة في دقته وعلمه. أنصح به بشدة لزراعة وتجميل الأسنان."',
      review2Author: 'أحمد هـ.',
      review2Role: 'مريض زراعة وتركيبات',
      review3Text: '"كنت أعاني من ألم شديد وأخاف من زيارة طبيب الأسنان. مع دكتور بيتر كان علاج العصب بدون ألم تماماً. عيادته نظيفة ومريحة للغاية."',
      review3Author: 'مريم ك.',
      review3Role: 'مريضة علاج تحفظي وعصب',
    },
    contact: {
      tag: 'الحجز والموقع',
      title: 'تواصل معنا اليوم',
      desc: 'اتصل بالدكتور بيتر مباشرة لحجز موعدك أو للاستفسار عن تجميل الابتسامة، الفينير، تبييض الأسنان، أو الفحوصات الإكلينيكية في القاهرة.',
      phoneLbl: 'الحجز والاستفسارات',
      addressLbl: 'عنوان العيادة',
      addressVal: 'القاهرة، مصر (يتم توفير تفاصيل العنوان الدقيق فور تأكيد الحجز)',
      hoursLbl: 'مواعيد العمل',
      hoursVal: 'عيادات جامعة القاهرة والعيادة الخاصة بأسبقية الحجز والاتفاق',
      waBtn: 'حجز سريع عبر واتساب',
      callBtn: 'اتصال مباشر بالدكتور بيتر',
      mapHeader: 'عيادة الدكتور بيتر رجائي',
      mapSub: 'القاهرة، مصر',
      mapArea: 'منطقة الجامعة',
      mapDirections: 'تقع العيادة بالقرب من وسائل النقل الرئيسية، مع توفر أماكن لانتظار السيارات ومصعد مجهز.',
      mapBtn: 'فتح في خرائط جوجل',
    },
    footer: {
      desc: 'خريج قصر العيني وطبيب أسنان بجامعة القاهرة يقدم أحدث العلاجات التجميلية والسريرية القائمة على البحث العلمي لتصميم ابتسامات صحية وواثقة.',
      rights: 'جميع الحقوق محفوظة.',
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'en';
  });

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    localStorage.setItem('lang', lang);
    const root = window.document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, [lang]);

  const t = (section, key) => {
    try {
      return translations[lang][section][key] || key;
    } catch {
      return key;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
