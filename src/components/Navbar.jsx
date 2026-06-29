import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Sun, Moon, Menu, X, Phone, Calendar } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav', 'home'), href: '#home' },
    { name: t('nav', 'about'), href: '#about' },
    { name: t('nav', 'services'), href: '#services' },
    { name: t('nav', 'cases'), href: '#gallery' },
    { name: t('nav', 'whyChoose'), href: '#why-choose' },
    { name: t('nav', 'reviews'), href: '#testimonials' },
    { name: t('nav', 'contact'), href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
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
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-900 shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo / Personal Brand */}
        <a href="#home" onClick={(e) => handleLinkClick(e, '#home')}>
          <Logo showText={true} size={44} />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="px-3.5 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-all duration-300 cursor-pointer flex items-center"
            aria-label="Toggle Language"
          >
            <span className="text-xs font-bold font-sans tracking-wide">
              <span className={lang === 'ar' ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-400 dark:text-neutral-500'}>AR</span>
              <span className="text-neutral-300 dark:text-neutral-700 mx-1">/</span>
              <span className={lang === 'en' ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-400 dark:text-neutral-500'}>EN</span>
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-all duration-300 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
          </button>
          {/* Book CTA */}
          <a
            href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-[1px] transition-all duration-300"
          >
            <Calendar size={15} />
            <span>{t('nav', 'bookApp')}</span>
          </a>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex items-center space-x-3 lg:hidden">
          {/* Language Toggle (Mobile) */}
          <button
            onClick={toggleLanguage}
            className="px-3 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 transition-colors duration-300 cursor-pointer flex items-center"
            aria-label="Toggle Language"
          >
            <span className="text-[10px] font-bold font-sans tracking-wide">
              <span className={lang === 'ar' ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-400 dark:text-neutral-500'}>AR</span>
              <span className="text-neutral-300 dark:text-neutral-700 mx-1">/</span>
              <span className={lang === 'en' ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-400 dark:text-neutral-500'}>EN</span>
            </span>
          </button>

          {/* Theme Toggle (Mobile) */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 transition-colors duration-300 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
          </button>

          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 transition-colors duration-300 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 ${lang === 'ar' ? 'left-0 border-r' : 'right-0 border-l'} w-full max-w-sm bg-white dark:bg-neutral-950 shadow-2xl border-neutral-100 dark:border-neutral-900 p-8 z-40 transform transition-transform duration-500 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : lang === 'ar' ? '-translate-x-full' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div className="space-y-8 mt-12">
            <Logo showText={true} size={48} />

            <div className="flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-lg font-medium text-neutral-700 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-neutral-100 dark:border-neutral-900">
            <a
              href="tel:+201203354990"
              className="flex items-center space-x-3 text-base font-semibold text-neutral-800 dark:text-neutral-200"
            >
              <Phone size={18} className="text-amber-500" />
              <span>+20 120 335 4990</span>
            </a>

            <a
              href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-semibold text-sm shadow-md transition-all duration-300"
            >
              <Calendar size={16} />
              <span>{t('nav', 'bookApp')}</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
