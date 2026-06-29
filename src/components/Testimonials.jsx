import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, X } from 'lucide-react';

const Testimonials = () => {
  const { lang } = useLanguage();
  const [showReviewModal, setShowReviewModal] = useState(false);

  return (
    <section
      id="testimonials"
      className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Abstract circles */}
      <div className="absolute top-1/3 right-1/10 w-80 h-80 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {lang === 'ar' ? 'آراء وقصص مرضانا' : 'Patient Stories & Reviews'}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'ماذا يقول مرضانا؟' : 'What Our Patients Say'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
        </div>

        {/* Direct Verification Snapshot (Centered) */}
        <div className="max-w-2xl mx-auto p-8 rounded-[2.5rem] bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900 shadow-xl overflow-hidden group flex flex-col justify-between items-center text-center">
          <div className="mb-6">
            <h3 className="text-sm font-bold text-neutral-800 dark:text-white mb-2 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {lang === 'ar' ? 'تقييمات ومحادثات حقيقية' : 'Verified Direct Feedback'}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
              {lang === 'ar'
                ? 'لقطات شاشة ورسائل واتساب حقيقية لمرضى يشاركونا سعادتهم بالنتائج.'
                : 'Genuine patient feedback screenshot shared with consent after smile transformation.'
              }
            </p>
          </div>

          <div 
            className="relative w-full aspect-[4/3] max-w-md rounded-2xl overflow-hidden cursor-zoom-in border border-neutral-200/60 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center shadow-lg"
            onClick={() => setShowReviewModal(true)}
          >
            <img 
              src="/cases/reviwes .jpg" 
              alt="Direct WhatsApp Review" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            
            {/* Zoom Hover Overlay */}
            <div className="absolute inset-0 bg-neutral-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-xs font-bold gap-2">
              <span>{lang === 'ar' ? 'انقر للتكبير' : 'Click to Zoom'}</span>
            </div>
          </div>
        </div>

        {/* Google Reviews Badge Callout */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-center sm:text-left rtl:sm:text-right">
          <div className="flex items-center space-x-2">
            <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900">
              {lang === 'ar' ? 'موثق عبر جوجل' : 'Google Verified'}
            </div>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
              ))}
            </div>
          </div>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {lang === 'ar' 
              ? 'تم تقييمه بـ ٤.٩ / ٥.٠ نجوم من قبل مرضانا في عيادات القاهرة.'
              : 'Rated 4.9 / 5.0 stars by patients across Cairo clinic locations.'
            }
          </p>
        </div>

      </div>

      {/* Review Lightbox Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all duration-300">
          <div className="relative max-w-lg w-full bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl p-2 md:p-4 animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-4 py-2 text-white border-b border-neutral-800">
              <span className="text-xs font-bold tracking-wide">
                {lang === 'ar' ? 'محادثة المريض الموثقة' : 'Verified Chat Review'}
              </span>
              <button
                onClick={() => setShowReviewModal(false)}
                className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Image Wrapper */}
            <div className="mt-4 overflow-y-auto max-h-[70vh] flex justify-center items-center bg-neutral-950 rounded-2xl p-2">
              <img 
                src="/cases/reviwes .jpg" 
                alt="Direct Patient Review Screenshot Zoomed" 
                className="max-w-full h-auto rounded-xl shadow-lg object-contain"
              />
            </div>
            
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
