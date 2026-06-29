import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { lang, t } = useLanguage();
  const [showCertificate, setShowCertificate] = useState(false);

  const stats = [
    { value: t('about', 'stat1Val'), label: t('about', 'stat1Lbl'), description: t('about', 'stat1Desc') },
    { value: t('about', 'stat2Val'), label: t('about', 'stat2Lbl'), description: t('about', 'stat2Desc') },
    { value: t('about', 'stat3Val'), label: t('about', 'stat3Lbl'), description: t('about', 'stat3Desc') },
    { value: t('about', 'stat4Val'), label: t('about', 'stat4Lbl'), description: t('about', 'stat4Desc') },
  ];

  const achievements = [
    {
      icon: <GraduationCap className="text-amber-500" size={24} />,
      title: t('about', 'achievement1Title'),
      institution: t('about', 'achievement1Inst'),
      description: t('about', 'achievement1Desc'),
    },
    {
      icon: <Award className="text-amber-500" size={24} />,
      title: t('about', 'achievement2Title'),
      institution: t('about', 'achievement2Inst'),
      description: t('about', 'achievement2Desc'),
    },
    {
      icon: <ShieldCheck className="text-amber-500" size={24} />,
      title: t('about', 'achievement3Title'),
      institution: t('about', 'achievement3Inst'),
      description: t('about', 'achievement3Desc'),
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {t('about', 'tag')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'الدكتور بيتر رجائي' : 'Dr. Peter Ragaey'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
        </div>

        {/* Top Section: Bio & Main Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Bio text (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl md:text-2xl font-semibold text-neutral-800 dark:text-neutral-200">
              {t('about', 'title')}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {t('about', 'desc1')}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {t('about', 'desc2')}
            </p>
          </div>

          {/* Education Credibility Block (Right) */}
          <div className="lg:col-span-5">
            <div className="relative p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800 shadow-xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-white">
                    {lang === 'ar' ? 'جامعة القاهرة' : 'Cairo University'}
                  </h4>
                  <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                    {lang === 'ar' ? 'كلية طب الفم والأسنان' : 'Faculty of Oral and Dental Medicine'}
                  </p>
                </div>
              </div>

              <blockquote className="text-neutral-600 dark:text-neutral-400 italic text-sm border-l-2 border-amber-500 pl-4 py-1 mb-6">
                {lang === 'ar' 
                  ? '"قصر العيني ليس مجرد مؤسسة؛ بل هو حجر الأساس للتميز الطبي ومصدر ثقة المرضى في مصر."'
                  : '"Kasr Al Ainy is not just an institution; it is the cornerstone of dental excellence, clinical resilience, and patient trust in Egypt."'
                }
              </blockquote>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  <span>{lang === 'ar' ? 'نيابة طب الأسنان الإكلينيكي' : 'Clinical Dentistry Residency'}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  <span>{lang === 'ar' ? 'تدريب مستشفى قصر العيني' : 'Kasr Al Ainy Hospital Training'}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  <span>{lang === 'ar' ? 'تواصل باللغتين: العربية والإنجليزية' : 'Bilingual Practice: Arabic & English'}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <button
                  onClick={() => setShowCertificate(true)}
                  className="w-full py-3 px-4 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-amber-500/20"
                >
                  <Award size={15} />
                  <span>{lang === 'ar' ? 'عرض الشهادة المعتمدة' : 'View Verified Certificate'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="p-8 rounded-3xl bg-neutral-50 hover:bg-white dark:bg-neutral-900/40 dark:hover:bg-neutral-900/80 border border-neutral-100 hover:border-neutral-200 dark:border-neutral-900 dark:hover:border-neutral-800 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold text-neutral-800 dark:text-white mb-2">{item.title}</h4>
              <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-4">{item.institution}</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section: Stats Grid */}
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-r from-neutral-950 to-neutral-900 dark:from-neutral-900 dark:to-neutral-950 text-white shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.08),transparent_70%)]"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center flex flex-col items-center">
                <span className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-amber-400 mb-2">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold tracking-wide text-neutral-200 mb-1">
                  {stat.label}
                </span>
                <span className="text-xs text-neutral-400">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all duration-300">
          <div className="relative max-w-3xl w-full bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl p-2 md:p-4">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-4 py-2 text-white border-b border-neutral-800">
              <span className="text-sm font-bold tracking-wide">
                {lang === 'ar' ? 'الشهادة المعتمدة' : 'Verified Academic Certificate'}
              </span>
              <button
                onClick={() => setShowCertificate(false)}
                className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Image Wrapper */}
            <div className="mt-4 overflow-y-auto max-h-[75vh] flex justify-center items-center bg-neutral-950 rounded-2xl p-2">
              <img 
                src="/cases/certificate.jpeg" 
                alt="Dr. Peter Ragaey Certificate" 
                className="max-w-full h-auto rounded-xl shadow-lg border border-neutral-800 object-contain"
              />
            </div>
            
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
