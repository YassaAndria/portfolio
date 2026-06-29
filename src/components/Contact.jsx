import { Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {lang === 'ar' ? 'المواعيد والموقع' : 'Appointments & Location'}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            {lang === 'ar' ? 'تواصل معنا اليوم' : 'Get In Touch Today'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
        </div>

        {/* Contact Info and Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Info & CTA Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-center lg:text-left rtl:lg:text-right">
              <h3 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-white">
                {lang === 'ar' ? 'احجز استشارة مميزة' : 'Book a Premium Consultation'}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'تواصل مع الدكتور بيتر مباشرة لتحديد موعدك أو الاستفسار عن تصميم ابتسامة هوليوود، تبييض الأسنان، الفينير، أو الفحوصات الطبية في القاهرة.'
                  : 'Contact Dr. Peter directly to schedule your appointment or inquire about cosmetic smile makeovers, teeth whitening, veneers, or clinical checkups in Cairo.'
                }
              </p>
            </div>

            {/* Direct Information Blocks */}
            <div className="space-y-4">
              {/* Phone Booking */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900">
                <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-white">
                    {lang === 'ar' ? 'الهاتف والحجز' : 'Phone & Bookings'}
                  </h4>
                  <a href="tel:+201203354990" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-amber-500 transition-colors font-medium mt-1 block">
                    +20 120 335 4990
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900">
                <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-white">
                    {lang === 'ar' ? 'موقع العيادة' : 'Clinic Location'}
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium mt-1">
                    {lang === 'ar' 
                      ? 'القاهرة، مصر (يتم تقديم تفاصيل الاستشارة عند الحجز)' 
                      : 'Cairo, Egypt (Consultation details provided upon booking)'
                    }
                  </p>
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900">
                <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-white">
                    {lang === 'ar' ? 'ساعات العمل' : 'Practice Hours'}
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium mt-1">
                    {lang === 'ar'
                      ? 'عيادات جامعة القاهرة والعيادة الخاصة بموجب موعد مسبق'
                      : 'Cairo University Clinics & Private Practice by Appointment'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Conversion CTA buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all duration-300 cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>{lang === 'ar' ? 'حجز عبر الواتساب' : 'WhatsApp Booking'}</span>
              </a>

              <a
                href="tel:+201203354990"
                className="flex items-center justify-center gap-2 py-4 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-bold text-sm shadow-md hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-300 cursor-pointer"
              >
                <Phone size={16} />
                <span>{lang === 'ar' ? 'اتصل بالدكتور بيتر' : 'Call Dr. Peter'}</span>
              </a>
            </div>
          </div>

          {/* Right: Embedded Styled Google Maps Placeholder */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[350px] rounded-[2.5rem] overflow-hidden border border-neutral-100 dark:border-neutral-900 shadow-xl bg-neutral-100 dark:bg-neutral-900 flex flex-col justify-between p-8">
              
              {/* Map Graphic Simulation (Premium abstract UI) */}
              <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center pointer-events-none">
                
                {/* Styled Grid Lines simulation */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                {/* Radial gradient glow for a high-tech vibe */}
                <div className="absolute w-72 h-72 rounded-full bg-amber-500/20 dark:bg-amber-500/10 blur-[100px]"></div>

                {/* Locator Pin Animation */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 animate-ping absolute -top-4 -left-4"></div>
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-lg relative z-10">
                    <MapPin size={18} className="animate-bounce" />
                  </div>
                </div>
              </div>

              {/* Map Card Header */}
              <div className="relative z-10 w-full bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md rounded-2xl p-4 border border-white/50 dark:border-neutral-800/50 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-white">
                    {lang === 'ar' ? 'عيادة الدكتور بيتر رجائي' : 'Dr. Peter Ragaey Clinic'}
                  </h4>
                  <p className="text-[10px] uppercase font-bold text-neutral-400 dark:text-neutral-500 tracking-wider">
                    {lang === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[10px] font-bold">
                  {lang === 'ar' ? 'منطقة الجامعة' : 'University Area'}
                </span>
              </div>

              {/* Map Card Footer Directions */}
              <div className="relative z-10 w-full bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md rounded-2xl p-4 border border-white/50 dark:border-neutral-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-neutral-600 dark:text-neutral-400 text-center sm:text-left rtl:sm:text-right leading-relaxed">
                  {lang === 'ar' 
                    ? 'بموقع متميز بالقرب من الطرق الرئيسية، مع توفر مواقف سيارات مريحة ومصاعد.'
                    : 'Located near major transport routes, convenient parking access and elevator services.'
                  }
                </p>
                <a
                  href="https://maps.google.com/?q=Cairo,Egypt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
                >
                  {lang === 'ar' ? 'افتح في الخرائط' : 'Open in Maps'}
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
