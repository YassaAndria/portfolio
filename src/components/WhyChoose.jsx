import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Award, HeartHandshake, Sparkles, HelpCircle, Languages } from 'lucide-react';

const WhyChoose = () => {
  const { lang } = useLanguage();

  const points = [
    {
      icon: <Award className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'مستوى أكاديمي جامعي' : 'University-Level Background',
      description: lang === 'ar' 
        ? 'العمل كطبيب أسنان بجامعة القاهرة يضمن ممارسة الدكتور بيتر لأحدث الأبحاث العلمية وتطبيق معايير أكاديمية معتمدة لكل علاج.'
        : 'Being a dentist at Cairo University ensures Dr. Peter practices at the height of modern research and clinical excellence, applying validated academic standards to daily patient treatments.',
    },
    {
      icon: <ShieldCheck className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'طب أسنان قائم على الدليل' : 'Evidence-Based Dentistry',
      description: lang === 'ar'
        ? 'بدون تخمين. كل تشخيص أو تركيب فينير أو علاج عصب مدعوم ببروتوكولات علاجية مثبتة علمياً لضمان عمر أطول للعلاج.'
        : 'No guesswork. Every diagnosis, veneer application, or root canal therapy is backed by proven clinical protocols and scientific studies for maximum durability.',
    },
    {
      icon: <HeartHandshake className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'رعاية مريحة بدون ألم' : 'Patient-Centered Painless Care',
      description: lang === 'ar'
        ? 'راحتك هي الأولوية القصوى. يركز الدكتور بيتر على جعل تجربة العيادة مريحة للغاية باستخدام تقنيات حديثة لتقليل الألم ومنع القلق.'
        : 'Your comfort is the priority. Dr. Peter focuses on creating a relaxing clinic experience, utilizing gentle techniques to minimize pain and eliminate dental anxiety.',
    },
    {
      icon: <Sparkles className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'تصميم جمالي مخصص' : 'Bespoke Aesthetic Design',
      description: lang === 'ar'
        ? 'كل ابتسامة هوليوود أو حشو تجميلي يتم تصميمه خصيصاً لك بعد تحليل تقاسيم الوجه واصطفاف الأسنان للحصول على ابتسامة متناسقة.'
        : 'Every Hollywood Smile or bonding is custom-designed. We analyze facial structures, tooth alignment, and natural skin tones to create a personalized, harmonious smile.',
    },
    {
      icon: <Languages className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'استشارات باللغتين' : 'Bilingual Consultations',
      description: lang === 'ar'
        ? 'دعم كامل بثنائية اللغة. يتحدث دكتور بيتر بطلاقة باللغتين العربية والإنجليزية، مما يسهل شرح خطط العلاج والتكلفة بمنتهى الشفافية.'
        : 'Fully bilingual support. Dr. Peter communicates fluidly in both languages, ensuring all treatment plans, options, and costs are fully understood and transparent.',
    },
    {
      icon: <HelpCircle className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'ابتكار طبي مستمر' : 'Continuous Innovation',
      description: lang === 'ar'
        ? 'تحديث مستمر للأدوات والمهارات الطبية لتقديم أحدث علاجات تجميل الأسنان والحشوات وتقنيات الزراعة التجميلية.'
        : 'Consistently updating equipment and clinical skills to implement next-generation cosmetic dentistry, fillings, and future implant techniques.',
    },
  ];

  return (
    <section
      id="why-choose"
      className="py-24 bg-neutral-50 dark:bg-neutral-900/40 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {lang === 'ar' ? 'الميزة الإكلينيكية' : 'The Clinical Advantage'}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'لماذا تختار الدكتور بيتر رجائي؟' : 'Why Choose Dr. Peter Ragaey?'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="p-8 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Call Out Banner */}
        <div className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-tr from-amber-500/10 via-white to-cyan-500/10 dark:from-amber-500/5 dark:via-neutral-950 dark:to-cyan-500/5 border border-amber-500/20 dark:border-amber-500/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left rtl:md:text-right">
            <h4 className="text-xl font-bold text-neutral-800 dark:text-white">
              {lang === 'ar' ? 'هل أنت مستعد لابتسامة صحية وأكثر إشراقاً؟' : 'Ready for a healthier, brighter smile?'}
            </h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
              {lang === 'ar'
                ? 'احجز استشارة مباشرة مع الدكتور بيتر اليوم لتقييم حالة أسنانك وتحديد أهدافك التجميلية والعلاجية.'
                : 'Book a direct consultation with Dr. Peter today to review your dental case and map out your aesthetic goals.'
              }
            </p>
          </div>
          <a
            href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 font-bold shadow-lg hover:shadow-xl transition-all duration-300 shrink-0 cursor-pointer"
          >
            {lang === 'ar' ? 'طلب استشارة' : 'Request Consultation'}
          </a>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
