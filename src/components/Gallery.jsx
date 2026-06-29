import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Eye, Sparkles, MessageSquare, Video, Image, X } from 'lucide-react';

const Gallery = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('comparison'); // 'comparison' | 'video' | 'extra'

  // Comparison Slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const containerRef = useRef(null);

  // Lightbox Modal state
  const [zoomedImg, setZoomedImg] = useState(null);

  const comparisonCases = [
    {
      title: lang === 'ar' ? 'تصميم فينير هوليوود المتكامل' : 'Hollywood Veneers Design',
      category: lang === 'ar' ? 'تجميل الأسنان' : 'Cosmetic Dentistry',
      duration: lang === 'ar' ? 'جلستين' : '2 Sessions',
      beforeImg: '/cases/befaore 1 .jpg',
      afterImg: '/cases/after 1 .jpg',
      beforeLabel: lang === 'ar' ? 'قبل الفينير' : 'Before Veneers',
      afterLabel: lang === 'ar' ? 'بعد الفينير' : 'After Veneers',
      tag: lang === 'ar' ? 'ابتسامة هوليوود' : 'Hollywood Smile',
      desc: lang === 'ar'
        ? 'تصحيح عيوب تباعد ولون الأسنان الأمامية وتصميم ابتسامة هوليوود طبيعية تماماً.'
        : 'Correcting spacing issues and severe discoloration with custom ultra-thin porcelain veneers.',
    },
    {
      title: lang === 'ar' ? 'إعادة بناء الابتسامة الشامل' : 'Smile Rejuvenation Rebuild',
      category: lang === 'ar' ? 'تجميل وترميم تحفظي' : 'Restorative Dentistry',
      duration: lang === 'ar' ? 'جلسة واحدة' : '1 Session',
      beforeImg: '/cases/case 5 before .jpeg',
      afterImg: '/cases/case 5 after .jpeg',
      beforeLabel: lang === 'ar' ? 'قبل الترميم' : 'Before Restoration',
      afterLabel: lang === 'ar' ? 'بعد الترميم' : 'After Restoration',
      tag: lang === 'ar' ? 'ترميم تجميلي' : 'Smile Makeover',
      desc: lang === 'ar'
        ? 'ترميم وتجميل الأسنان الأمامية المتضررة للحصول على مظهر متناسق ومتين.'
        : 'Aesthetic restoration of damaged front teeth for a highly coordinated and durable result.',
    },
    {
      title: lang === 'ar' ? 'حشو ضوئي تجميلي للقواطع' : 'Aesthetic Composite Bonding',
      category: lang === 'ar' ? 'علاج وتجميل تحفظي' : 'Cosmetic Dentistry',
      duration: lang === 'ar' ? 'جلسة واحدة' : '1 Session',
      beforeImg: '/cases/case 4 (4 beafore).jpeg',
      afterImg: '/cases/case 4 (1 after).jpeg',
      beforeLabel: lang === 'ar' ? 'قبل الحشو' : 'Before Bonding',
      afterLabel: lang === 'ar' ? 'بعد الحشو' : 'After Bonding',
      tag: lang === 'ar' ? 'ترميم مباشر' : 'Front Teeth Repair',
      desc: lang === 'ar'
        ? 'علاج كسور القواطع الأمامية بحشوة تجميلية مطابقة لمينا الأسنان الطبيعية بدون ألم.'
        : 'Chipped front incisors restored seamlessly using high-end layered composite matching natural enamel.',
    }
  ];

  const videoCases = [
    {
      title: lang === 'ar' ? 'جلسة تصميم الابتسامة وفحص الفينير' : 'Veneer Precision Fit & Finish',
      desc: lang === 'ar' ? 'توثيق سريري لتفاصيل ولمعان الفينير الطبيعي وتأثيره الجمالي.' : 'Clinical review of veneer custom shine and natural appearance.',
      src: '/cases/video 2.mp4',
      isVertical: true,
    },
    {
      title: lang === 'ar' ? 'جلسة فحص وتجميل عيادية حية' : 'Live Clinical Veneer Polishing',
      desc: lang === 'ar' ? 'فيديو يوضح ضبط وتلميع التركيبات التجميلية وتجربة المريض.' : 'Live clinic video highlighting veneer adjustment and polish session.',
      src: '/cases/Video 1 .mp4',
      isVertical: false,
    }
  ];

  const extraCases = [
    {
      title: lang === 'ar' ? 'قشور خزفية - تماثل متناسق' : 'Veneers Case Variant 2',
      img: '/cases/case  2.jpg',
      tag: lang === 'ar' ? 'تجميل' : 'Cosmetic',
    },
    {
      title: lang === 'ar' ? 'علاج وجراحة سريرية' : 'Restoration Case 3 - Detail',
      img: '/cases/case 3(1).jpg',
      tag: lang === 'ar' ? 'ترميم' : 'Restorative',
    },
    {
      title: lang === 'ar' ? 'متابعة طبية دقيقة' : 'Restoration Case 3 - In-progress',
      img: '/cases/case 3(2).jpg',
      tag: lang === 'ar' ? 'علاج جذور' : 'Root Canal',
    },
    {
      title: lang === 'ar' ? 'إعادة تأهيل جمالية' : 'Restoration Case 3 - Complete',
      img: '/cases/case 3 (8).jpg',
      tag: lang === 'ar' ? 'ترميم' : 'Restorative',
    },
    {
      title: lang === 'ar' ? 'تصميم ابتسامة كاملة' : 'Clinical Smile Makeover 5',
      img: '/cases/case 5.jpeg',
      tag: lang === 'ar' ? 'ابتسامة هوليوود' : 'Hollywood Smile',
    },
    {
      title: lang === 'ar' ? 'تلميع الحشو التجميلي' : 'Cosmetic Follow-up Case 6',
      img: '/cases/case 6.jpeg',
      tag: lang === 'ar' ? 'متابعة' : 'Follow-up',
    },
    {
      title: lang === 'ar' ? 'فحوصات تفصيلية للابتسامة' : 'Detailed Checkup Case 7',
      img: '/cases/case 7 (2).jpeg',
      tag: lang === 'ar' ? 'فحص' : 'Checkup',
    },
    {
      title: lang === 'ar' ? 'ضبط تطابق الفكين' : 'Occlusion Polish Case 7',
      img: '/cases/case 7 (5).jpeg',
      tag: lang === 'ar' ? 'تعديل الإطباق' : 'Occlusion',
    }
  ];

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section
      id="gallery"
      className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {lang === 'ar' ? 'معرض الحالات قبل وبعد' : 'Before & After Showcase'}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'معرض ابتسامات الدكتور بيتر' : 'Dr. Peter’s Smile Portfolio'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mt-6">
            {lang === 'ar'
              ? 'تصفح الحالات الواقعية والفيديوهات السريرية لعلاجات الدكتور بيتر للتأكد من تفوق وجودة الرعاية.'
              : "Browse real case comparisons, direct clinical videos, and detail logs of Dr. Peter's treatments."
            }
          </p>
        </div>

        {/* Dynamic Tab Selectors */}
        <div className="flex justify-center gap-4 mb-16 border-b border-neutral-100 dark:border-neutral-900 pb-6 flex-wrap">
          <button
            onClick={() => setActiveTab('comparison')}
            className={`py-3 px-6 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${activeTab === 'comparison'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
              : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
          >
            <Sparkles size={14} />
            <span>{lang === 'ar' ? 'المقارنات التفاعلية' : 'Interactive Slider'}</span>
          </button>

          <button
            onClick={() => setActiveTab('video')}
            className={`py-3 px-6 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${activeTab === 'video'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
              : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
          >
            <Video size={14} />
            <span>{lang === 'ar' ? 'الفيديوهات الحية' : 'Clinical Videos'}</span>
          </button>

          <button
            onClick={() => setActiveTab('extra')}
            className={`py-3 px-6 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${activeTab === 'extra'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
              : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
          >
            <Image size={14} />
            <span>{lang === 'ar' ? 'ألبوم الحالات' : 'Case Archive'}</span>
          </button>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'comparison' && (
            <motion.div
              key="comparison"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Inner Case Selector Buttons */}
              <div className="flex justify-center gap-3 flex-wrap">
                {comparisonCases.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveCaseIndex(idx);
                      setSliderPosition(50);
                    }}
                    className={`py-2 px-4 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${activeCaseIndex === idx
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 shadow-md'
                      : 'bg-neutral-50 dark:bg-neutral-900/60 text-neutral-500 dark:text-neutral-400 border border-neutral-100 dark:border-neutral-900 hover:bg-neutral-100'
                      }`}
                  >
                    {c.tag}
                  </button>
                ))}
              </div>

              {/* Slider & Info Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Left Side: Drag Slider */}
                <div className="lg:col-span-8 flex justify-center">
                  <div
                    ref={containerRef}
                    className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 dark:border-neutral-800 bg-neutral-900 cursor-ew-resize select-none"
                    onMouseMove={handleMouseMove}
                    onTouchMove={handleTouchMove}
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                  >
                    {/* After Image (Background) */}
                    <div className="absolute inset-0 w-full h-full">
                      <img
                        src={comparisonCases[activeCaseIndex].afterImg}
                        alt="After smile treatment"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Before Image (Foreground, clipped based on slider position) */}
                    <div
                      className="absolute inset-0 w-full h-full transition-all duration-75"
                      style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                    >
                      <img
                        src={comparisonCases[activeCaseIndex].beforeImg}
                        alt="Before smile treatment"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Divider Handle Line */}
                    <div
                      className="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-lg"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border-2 border-amber-500 dark:border-amber-400 shadow-2xl flex items-center justify-center text-neutral-800 dark:text-neutral-200">
                        <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 4 4 4m8 0l4-4-4-4" />
                        </svg>
                      </div>
                    </div>

                    {/* Slider Badges */}
                    <div className="absolute bottom-6 left-6 px-3.5 py-1.5 rounded-full bg-neutral-950/70 backdrop-blur-md text-white text-[10px] font-bold pointer-events-none tracking-wider">
                      {comparisonCases[activeCaseIndex].beforeLabel}
                    </div>
                    <div className="absolute bottom-6 right-6 px-3.5 py-1.5 rounded-full bg-amber-500/80 backdrop-blur-md text-white text-[10px] font-bold pointer-events-none tracking-wider">
                      {comparisonCases[activeCaseIndex].afterLabel}
                    </div>
                  </div>
                </div>

                {/* Right Side: Case Info & Call to Action */}
                <div className="lg:col-span-4 space-y-6 text-center lg:text-left rtl:lg:text-right">
                  <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold">
                    {comparisonCases[activeCaseIndex].category}
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white font-serif">
                    {comparisonCases[activeCaseIndex].title}
                  </h3>
                  <div className="flex items-center justify-center lg:justify-start gap-1.5 text-xs text-neutral-400 font-medium">
                    <Eye size={13} />
                    <span>{lang === 'ar' ? 'مدة الجلسات:' : 'Duration:'} {comparisonCases[activeCaseIndex].duration}</span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {comparisonCases[activeCaseIndex].desc}
                  </p>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900">
                    <a
                      href={`https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20saw%20your%20case%20comparison%20on%20${comparisonCases[activeCaseIndex].title}%20and%20would%20like%20to%20book%20a%20similar%20treatment.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-bold text-sm shadow-md hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all cursor-pointer"
                    >
                      <MessageSquare size={16} />
                      <span>{lang === 'ar' ? 'استفسر عن هذه الحالة' : 'Inquire About This Treatment'}</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {activeTab === 'video' && (
            <motion.div
              key="video"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              {videoCases.map((video, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl p-6 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900 shadow-lg flex flex-col justify-between"
                >
                  <div className={`relative w-full rounded-2xl overflow-hidden bg-neutral-950 shadow-inner border border-neutral-200/20 mb-6 ${video.isVertical ? 'aspect-[9/16] max-w-[320px] mx-auto' : 'aspect-video'}`}>
                    <video
                      src={video.src}
                      controls
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-800 dark:text-white font-serif mb-2">
                      {video.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
                      {video.desc}
                    </p>
                    <a
                      href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20saw%20your%20clinical%20video%20showcase%20and%20would%20like%20to%20schedule%20a%20consultation."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      <MessageSquare size={14} />
                      <span>{lang === 'ar' ? 'حجز موعد مماثل' : 'Book a Similar Session'}</span>
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'extra' && (
            <motion.div
              key="extra"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {extraCases.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setZoomedImg(item.img)}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in border border-neutral-100 dark:border-neutral-900 shadow-md bg-neutral-100 dark:bg-neutral-900"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Hover Info Tag */}
                    <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-amber-400 bg-amber-950/60 self-start px-2 py-0.5 rounded-full mb-1">
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-bold text-white line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Grid Lightbox Zoom Modal */}
      {zoomedImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all duration-300">
          <div className="relative max-w-4xl w-full bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl p-2 md:p-4 animate-scale-up">

            {/* Modal Header */}
            <div className="flex justify-between items-center px-4 py-2 text-white border-b border-neutral-800">
              <span className="text-xs font-bold tracking-wide">
                {lang === 'ar' ? 'صورة سريرية مكبرة' : 'Zoomed Clinical Image'}
              </span>
              <button
                onClick={() => setZoomedImg(null)}
                className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Image Wrapper */}
            <div className="mt-4 overflow-y-auto max-h-[75vh] flex justify-center items-center bg-neutral-950 rounded-2xl p-2">
              <img
                src={zoomedImg}
                alt="Zoomed Case Image"
                className="max-w-full h-auto rounded-xl shadow-lg object-contain"
              />
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
