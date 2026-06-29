import { Phone, MapPin, GraduationCap } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

// Inline Instagram icon to resolve custom package build limitations
const Instagram = ({ size = 24, className = '', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Footer = () => {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand Info Column */}
          <div className="md:col-span-5 space-y-6">
            <Logo showText={true} size={52} vertical={true} darkBackground={true} />
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              {lang === 'ar'
                ? 'خريج قصر العيني وطبيب أسنان بجامعة القاهرة، يقدم أحدث العلاجات التجميلية والرعاية السريرية القائمة على الأدلة العلمية لتصميم ابتسامات صحية وجذابة.'
                : 'Kasr Al Ainy graduate and Cairo University dentist offering state-of-the-art cosmetic treatments and evidence-based clinical care. Designing healthy, confident smiles.'
              }
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/drpeet_/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors cursor-pointer"
                aria-label="Instagram Link"
              >
                <Instagram size={18} />
              </a>
              <a
                href="tel:+201203354990"
                className="p-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors cursor-pointer"
                aria-label="Phone Link"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-bold text-sm text-neutral-200 uppercase tracking-widest">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="text-sm text-neutral-400 hover:text-white transition-colors">
                {lang === 'ar' ? 'الرئيسية' : 'Home'}
              </a>
              <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="text-sm text-neutral-400 hover:text-white transition-colors">
                {lang === 'ar' ? 'عن الطبيب' : 'About Doctor'}
              </a>
              <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="text-sm text-neutral-400 hover:text-white transition-colors">
                {lang === 'ar' ? 'الخدمات المتخصصة' : 'Specialized Services'}
              </a>
              <a href="#gallery" onClick={(e) => handleLinkClick(e, '#gallery')} className="text-sm text-neutral-400 hover:text-white transition-colors">
                {lang === 'ar' ? 'معرض الحالات' : 'Before & After Gallery'}
              </a>
              <a href="#why-choose" onClick={(e) => handleLinkClick(e, '#why-choose')} className="text-sm text-neutral-400 hover:text-white transition-colors">
                {lang === 'ar' ? 'لماذا الدكتور بيتر' : 'Why Dr. Peter'}
              </a>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-bold text-sm text-neutral-200 uppercase tracking-widest">
              {lang === 'ar' ? 'المواعيد والموقع' : 'Appointments & Location'}
            </h4>
            <div className="flex flex-col gap-4 text-sm text-neutral-400">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <span>{lang === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <a href="tel:+201203354990" className="hover:text-white transition-colors">
                  +20 120 335 4990
                </a>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'طب الأسنان - قصر العيني، جامعة القاهرة'
                    : 'Dentistry - Kasr Al Ainy, Cairo University'
                  }
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom border & copyright info */}
        <div className="mt-16 pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            &copy; {currentYear} {lang === 'ar' ? 'د. بيتر رجائي. جميع الحقوق محفوظة.' : 'Dr. Peter Ragaey. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <span className="text-neutral-600">{lang === 'ar' ? 'صمم بواسطة يسي اندرية' : 'Designed BY Yassa Andria'}</span>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
