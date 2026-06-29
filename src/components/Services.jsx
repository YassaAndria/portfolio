import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  ClipboardList,
  Shield,
  Droplet,
  Heart,
  Zap,
  Clock,
  Compass,
  ArrowUpRight,
} from 'lucide-react';

const Services = () => {
  const { lang } = useLanguage();

  const services = [
    {
      icon: <Sparkles className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'تجميل الأسنان' : 'Cosmetic Dentistry',
      description: lang === 'ar' 
        ? 'قشور الفينير الخزفية التجميلية وتصميم ابتسامة هوليوود المتكاملة لتناسب ملامح وجهك.'
        : 'Custom Hollywood Smile makeovers, porcelain veneers, and dental bonding designed to craft your dream smile.',
      status: lang === 'ar' ? 'الأكثر طلباً' : 'Popular',
    },
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'تبييض الأسنان' : 'Teeth Whitening',
      description: lang === 'ar'
        ? 'تبييض الأسنان بأحدث تقنيات الضوء البارد الآمنة لإزالة التصبغات والاصفرار في جلسة واحدة.'
        : 'Professional in-office whitening treatments offering dramatic, safe, and immediate brightness updates.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <Shield className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'طب الأسنان العام' : 'General Dentistry',
      description: lang === 'ar'
        ? 'فحص شامل وتدقيق لصحة الفم والأسنان مع وضع خطة علاجية مخصصة ومبنية على الدليل العلمي.'
        : 'Comprehensive oral examinations, diagnostics, and customized treatment plans for your overall health.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <Droplet className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'تنظيف وتلميع الأسنان' : 'Dental Cleaning',
      description: lang === 'ar'
        ? 'إزالة الجير والرواسب وتلميع الأسنان لحماية اللثة من الالتهابات والحفاظ على انتعاص الفم.'
        : 'Advanced scaling and polishing to remove plaque, prevent gum disease, and keep breath fresh.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <Heart className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'علاج الجذور والعصب' : 'Root Canal Treatment',
      description: lang === 'ar'
        ? 'تنظيف وعلاج عصب الأسنان التالف أو الملتهب بدقة بالغة وبأحدث الأجهزة لإنقاذ السن بدون ألم.'
        : 'Painless, precise therapy to save damaged or infected teeth, relieving pain and preserving natural structures.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <Shield className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'الحشوات التجميلية' : 'Dental Fillings',
      description: lang === 'ar'
        ? 'ترميم وتجميل الأسنان التالفة بحشوات ضوئية تجميلية مطابقة تماماً للون أسنانك الطبيعي.'
        : 'High-quality, composite tooth-colored fillings to repair decay seamlessly and restore tooth durability.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <ClipboardList className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'استشارة طب الأسنان' : 'Dental Consultation',
      description: lang === 'ar'
        ? 'فحص استشاري متكامل لتقييم صحة الفم وتحديد أنسب الطرق العلاجية والتجميلية.'
        : 'Detailed analysis of your oral health, jaw alignment, and aesthetic goals using modern diagnosis tools.',
      status: lang === 'ar' ? 'نشط' : 'Active',
    },
    {
      icon: <Clock className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'زراعة الأسنان' : 'Dental Implants',
      description: lang === 'ar'
        ? 'غرسات تيتانيوم متطورة لتعويض الأسنان المفقودة واستعادة القدرة على الأكل والمظهر الطبيعي.'
        : 'Advanced, permanent solutions for missing teeth. Restoring full bite power and natural aesthetics.',
      status: lang === 'ar' ? 'تخصص مستقبلي' : 'Future Specialty',
    },
    {
      icon: <Compass className="text-amber-500" size={24} />,
      title: lang === 'ar' ? 'تقويم الأسنان' : 'Orthodontics',
      description: lang === 'ar'
        ? 'حلول تقويم الأسنان المعدنية والشفافة لضبط اصطفاف الأسنان للأطفال والبالغين.'
        : 'Teeth alignment solutions including clear aligners and metal braces for children and adults.',
      status: lang === 'ar' ? 'تخصص مستقبلي' : 'Future Specialty',
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-neutral-50 dark:bg-neutral-900/40 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {lang === 'ar' ? 'عناية سريرية وتجميلية' : 'Clinical & Cosmetic Care'}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'خدمات طب الأسنان التخصصية' : 'Specialized Dental Services'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mt-6">
            {lang === 'ar'
              ? 'نقدم مجموعة متكاملة من علاجات الأسنان الفاخرة في القاهرة، باستخدام أحدث التقنيات الطبية والدقة الأكاديمية.'
              : 'Providing a comprehensive range of premium dental treatments in Cairo, using state-of-the-art procedures and academic precision.'
            }
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const isFuture = service.status === 'Future Specialty';
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className={`relative group p-8 rounded-3xl border transition-all duration-300 ${
                  isFuture
                    ? 'bg-neutral-100/50 dark:bg-neutral-900/20 border-neutral-200/50 dark:border-neutral-800/40 opacity-75'
                    : 'bg-white dark:bg-neutral-950 border-neutral-100 hover:border-neutral-200 dark:border-neutral-900 dark:hover:border-neutral-800 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Upper row: icon and status badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    isFuture ? 'bg-neutral-200/50 dark:bg-neutral-800/40 text-neutral-400' : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600'
                  }`}>
                    {service.icon}
                  </div>
                  <span
                    className={`text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
                      isFuture
                        ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
                        : service.status === 'Popular'
                        ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                        : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {service.status}
                  </span>
                </div>

                {/* Service title & description */}
                <h3 className="text-xl font-bold text-neutral-800 dark:text-white mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Service footer action */}
                {!isFuture ? (
                  <a
                    href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20inquire%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-bold text-neutral-800 dark:text-neutral-200 hover:text-amber-600 dark:hover:text-amber-400 group-hover:underline transition-colors cursor-pointer"
                  >
                    <span>Inquire / Book Now</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <span className="text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                    Coming Soon
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
