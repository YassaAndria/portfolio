import { motion } from 'framer-motion';
import { Calendar, MessageSquare, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';

const Hero = () => {
  const { lang, t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const floatingVariants = (delay = 0, duration = 4) => ({
    animate: {
      y: [0, -10, 0],
      transition: {
        duration,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
        delay,
      },
    },
  });

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex items-center bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300 overflow-hidden"
    >
      {/* Background abstract layout elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/10 to-transparent blur-[120px] dark:from-amber-500/5"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-500/10 to-transparent blur-[120px] dark:from-cyan-500/5"></div>
      </div>

      {/* Floating Badges */}
      <motion.div
        variants={floatingVariants(0, 4)}
        animate="animate"
        className="absolute bottom-32 left-8 lg:left-20 p-3 rounded-2xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md shadow-lg border border-neutral-100 dark:border-neutral-800 text-cyan-500 hidden sm:flex items-center space-x-2"
      >
        <ShieldCheck size={20} />
        <span className="text-xs font-semibold tracking-wider uppercase text-neutral-800 dark:text-neutral-200">
          {lang === 'ar' ? 'ثقة ١٠٠٪' : '100% Trust'}
        </span>
      </motion.div>

      <motion.div
        variants={floatingVariants(1, 4.5)}
        animate="animate"
        className="absolute top-36 right-12 lg:right-24 p-3 rounded-2xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md shadow-lg border border-neutral-100 dark:border-neutral-800 text-emerald-500 hidden sm:flex items-center space-x-2"
      >
        <Award size={20} />
        <span className="text-xs font-semibold tracking-wider uppercase text-neutral-800 dark:text-neutral-200">
          {lang === 'ar' ? 'خريج القصر العيني' : 'Kasr Al Ainy Alumni'}
        </span>
      </motion.div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">

        {/* Left Column: Heading & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left rtl:lg:text-right"
        >
          {/* Tagline */}
          <motion.div variants={itemVariants} className="inline-flex items-center justify-center lg:justify-start space-x-2 mb-6">
            <span className="h-[1px] w-8 bg-amber-500 dark:bg-amber-400"></span>
            <span className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400">
              {t('hero', 'tag')}
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.15] text-neutral-900 dark:text-white mb-6"
          >
            {t('hero', 'titleLine1')} <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-500 dark:from-amber-400 dark:to-amber-300">
              {t('hero', 'titleLine2')}
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            {t('hero', 'desc')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            {/* Book CTA */}
            <a
              href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 font-bold shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <Calendar size={18} />
              <span>{t('hero', 'cta1')}</span>
              <ArrowRight size={16} className={`group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </a>

            {/* WhatsApp Contact */}
            <a
              href="https://wa.me/201203354990"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-50/80 hover:bg-emerald-100/90 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-200/50 dark:border-emerald-900/50 transition-all duration-300 cursor-pointer"
            >
              <MessageSquare size={18} />
              <span>{t('hero', 'cta2')}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Hero Visual Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Glow backdrop behind image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-cyan-500/20 dark:from-amber-500/10 dark:to-cyan-500/10 rounded-[3rem] blur-2xl transform rotate-3 scale-95 pointer-events-none"></div>

          {/* Premium Framed Container */}
          <div className="relative w-full max-w-[380px] md:max-w-[420px] aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-neutral-200/80 dark:border-neutral-800 shadow-2xl bg-neutral-100 dark:bg-neutral-900">

            {/* Dr. Peter Image */}
            <div className="absolute inset-0 w-full h-full flex items-end justify-center">
              <img
                src="/dr-peter.png"
                alt="Dr. Peter Ragaey"
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02] select-none"
                loading="eager"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Soft Gradient Fade-out at the bottom to blend pants and hard crop lines */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-neutral-100 via-neutral-100/40 to-transparent dark:from-neutral-900 dark:via-neutral-900/40 to-transparent pointer-events-none z-10"></div>
              
              {/* Fallback to Mockup Card if image is not loaded */}
              <div className="hidden absolute inset-0 bg-neutral-200 dark:bg-neutral-800 flex-col justify-between p-8">
                {/* Card Top bar */}
                <div className="flex justify-between items-center w-full">
                  <div className="w-8 h-8 rounded-full bg-white/70 dark:bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center overflow-hidden p-0.5">
                    <Logo showText={false} size={28} />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/70 dark:bg-neutral-950/70 backdrop-blur-sm text-[10px] font-bold tracking-wider text-amber-700 dark:text-amber-400 uppercase">
                    Cairo University
                  </div>
                </div>

                {/* Graphic Placeholder */}
                <div className="my-auto flex flex-col items-center justify-center text-center">
                  <div className="relative w-44 h-44 rounded-full bg-gradient-to-tr from-neutral-300 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 flex items-center justify-center shadow-inner mb-6">
                    <svg className="w-24 h-24 text-neutral-400 dark:text-neutral-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    <div className="absolute bottom-1 right-1 w-10 h-10 rounded-full bg-white dark:bg-neutral-900 shadow-md flex items-center justify-center border border-neutral-100 dark:border-neutral-800">
                      <svg className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,2A3,3 0 0,0 9,5C9,7 11.2,11.5 12,13C12.8,11.5 15,7 15,5A3,3 0 0,0 12,2M12,14.5C10.7,11.9 8,7.3 8,5A4,4 0 0,1 12,1A4,4 0 0,1 16,5C16,7.3 13.3,11.9 12,14.5M12,16C9.2,16 3,17.4 3,20.2V23H21V20.2C21,17.4 14.8,16 12,16Z" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-neutral-800 dark:text-white">
                    Dr. Peter Ragaey
                  </h3>
                  <p className="text-xs font-semibold tracking-widest text-neutral-500 dark:text-neutral-400 uppercase mt-1">
                    Smile Architect
                  </p>
                </div>
              </div>
            </div>

            {/* Overlays on top of the image (badges, status details) */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
              {/* Card Top bar */}
              <div className="flex justify-between items-center w-full">
                <div className="w-8 h-8 rounded-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md flex items-center justify-center shadow-md overflow-hidden p-0.5 animate-pulse">
                  <Logo showText={false} size={28} />
                </div>
                <div className="px-3 py-1 rounded-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md text-[10px] font-bold tracking-wider text-amber-700 dark:text-amber-400 uppercase shadow-md">
                  Cairo University
                </div>
              </div>

              {/* Card Bottom status details */}
              <div className="w-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between border border-white/50 dark:border-neutral-800/50 shadow-lg">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 dark:text-neutral-500">
                    {lang === 'ar' ? 'الحالة' : 'Availability'}
                  </span>
                  <span className="text-xs font-bold text-neutral-800 dark:text-white flex items-center space-x-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>{t('hero', 'availability')}</span>
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 dark:text-neutral-500">
                    {lang === 'ar' ? 'الموقع' : 'Location'}
                  </span>
                  <span className="text-xs font-bold text-neutral-800 dark:text-white mt-0.5">
                    {t('hero', 'location')}
                  </span>
                </div>
              </div>
            </div>

            {/* Gradient border effect */}
            <div className="absolute inset-0 border-[4px] border-white/10 dark:border-neutral-950/10 rounded-[2.5rem] pointer-events-none"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
