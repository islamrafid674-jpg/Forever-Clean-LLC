import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Instagram, Facebook, MessageCircle, Sparkles, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/servicios' },
    { name: t('nav.gallery'), path: '/resultados' },
    { name: t('nav.about'), path: '/nosotros' },
    { name: t('nav.contact'), path: '/contacto' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar - Ultra Minimal */}
      <div className="bg-charcoal text-white text-xs py-2.5 px-4 hidden md:block tracking-wide font-light">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <a href="tel:+17876064808" className="flex items-center hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5 mr-2" />
              (787) 606-4808
            </a>
            <a href="mailto:forevercleanpr@gmail.com" className="flex items-center hover:text-primary transition-colors">
              <Mail className="w-3.5 h-3.5 mr-2" />
              forevercleanpr@gmail.com
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-2 text-primary" />
              {t('layout.top.service')}
            </span>
            <a href="https://www.instagram.com/forevercleanpr/" target="_blank" rel="noreferrer" className="flex items-center hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.8)]">
              <Instagram className="w-3.5 h-3.5 mr-1.5" />
              <span className="hidden lg:inline">@forevercleanpr</span>
            </a>
            <a href="https://web.facebook.com/people/Forever-Clean-PR/61553536102350/" target="_blank" rel="noreferrer" className="flex items-center hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.8)]">
              <Facebook className="w-3.5 h-3.5 mr-1.5" />
              <span className="hidden lg:inline">Forever Clean PR</span>
            </a>
            <button onClick={toggleLanguage} className="flex items-center hover:text-primary transition-colors ml-4 border-l border-gray-600 pl-4">
              <Globe className="w-3.5 h-3.5 mr-1.5" />
              {language === 'es' ? 'EN' : 'ES'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Glassmorphism */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-500 flex items-center h-[120px]',
          isScrolled ? 'glass-nav shadow-sm' : 'bg-white'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center w-full h-[90px]">
          <Link to="/" className="flex items-center group">
            <img 
              src="https://i.imgur.com/G5Es2qR.png" 
              alt="Forever Clean PR" 
              className="h-20 md:h-28 object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-sm tracking-wide transition-all duration-300 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full pb-1',
                  location.pathname === link.path ? 'text-primary after:w-full' : 'text-gray-500'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contacto"
              className="bg-charcoal text-white px-7 py-3 rounded-none text-sm tracking-widest uppercase hover:bg-primary transition-colors duration-500"
            >
              {t('nav.quote')}
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={toggleLanguage} className="flex items-center text-charcoal hover:text-primary transition-colors">
              <Globe className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">{language === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button
              className="p-2 text-charcoal hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%', transition: { delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-charcoal text-white overflow-y-auto flex flex-col"
          >
            <div className="flex justify-between items-center px-4 sm:px-6 h-[120px] shrink-0">
              <Link to="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
                <img 
                  src="https://i.imgur.com/G5Es2qR.png" 
                  alt="Forever Clean PR" 
                  className="h-20 object-contain brightness-0 invert"
                />
              </Link>
              <div className="flex items-center space-x-4">
                <button onClick={toggleLanguage} className="flex items-center text-white hover:text-primary transition-colors">
                  <Globe className="w-5 h-5 mr-1" />
                  <span className="text-xs font-semibold">{language === 'es' ? 'EN' : 'ES'}</span>
                </button>
                <button
                  className="p-2 text-white hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
            </div>

            <div className="px-6 py-8 flex flex-col flex-1 justify-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'text-4xl sm:text-5xl font-serif tracking-tight block hover:text-primary transition-colors',
                      location.pathname === link.path
                        ? 'text-primary'
                        : 'text-white'
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="pt-10 mt-4 border-t border-white/10 flex flex-col space-y-6"
              >
                <a href="tel:+17876064808" className="text-lg text-gray-300 hover:text-white transition-colors flex items-center">
                  <Phone className="w-5 h-5 mr-4 text-primary" />
                  (787) 606-4808
                </a>
                <a href="mailto:forevercleanpr@gmail.com" className="text-lg text-gray-300 hover:text-white transition-colors flex items-center">
                  <Mail className="w-5 h-5 mr-4 text-primary" />
                  forevercleanpr@gmail.com
                </a>
                <div className="flex space-x-6 pt-4">
                  <a href="https://www.instagram.com/forevercleanpr/" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://web.facebook.com/people/Forever-Clean-PR/61553536102350/" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
                <Link
                  to="/contacto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-primary text-white px-6 py-4 text-center text-sm tracking-widest uppercase mt-4 hover:bg-white hover:text-charcoal transition-colors"
                >
                  {t('layout.mobile.quote')}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer - Premium Dark */}
      <footer className="bg-charcoal text-white pt-24 pb-12 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="md:col-span-4">
            <Link to="/" className="flex items-center mb-6 inline-block">
              <img 
                src="https://i.imgur.com/G5Es2qR.png" 
                alt="Forever Clean PR" 
                className="h-24 md:h-32 object-contain bg-white/5 p-2 rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </Link>
            <p className="text-gray-400 font-light leading-relaxed mb-8 max-w-sm">
              {t('layout.footer.desc')}
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/forevercleanpr/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary hover:shadow-[0_0_15px_rgba(112,161,194,0.6)] transition-all duration-300 group">
                <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://web.facebook.com/people/Forever-Clean-PR/61553536102350/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary hover:shadow-[0_0_15px_rgba(112,161,194,0.6)] transition-all duration-300 group">
                <Facebook className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>
          
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="md:col-span-2 md:col-start-6">
            <h3 className="text-xs tracking-widest uppercase text-gray-500 mb-6 font-semibold">{t('layout.footer.nav')}</h3>
            <ul className="space-y-4 text-sm font-light text-gray-300">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="md:col-span-3">
            <h3 className="text-xs tracking-widest uppercase text-gray-500 mb-6 font-semibold">{t('layout.footer.services')}</h3>
            <ul className="space-y-4 text-sm font-light text-gray-300">
              <li><Link to="/servicios" className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-300">{t('srv.1.title')}</Link></li>
              <li><Link to="/servicios" className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-300">{t('srv.2.title')}</Link></li>
              <li><Link to="/servicios" className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-300">{t('srv.3.title')}</Link></li>
              <li><Link to="/servicios" className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-300">{t('srv.4.title')}</Link></li>
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="md:col-span-3">
            <h3 className="text-xs tracking-widest uppercase text-gray-500 mb-6 font-semibold">{t('layout.footer.contact')}</h3>
            <ul className="space-y-4 text-sm font-light text-gray-300">
              <li className="flex items-center group">
                <Phone className="w-4 h-4 mr-3 text-primary group-hover:scale-110 transition-transform" />
                <a href="tel:+17876064808" className="hover:text-white transition-colors">(787) 606-4808</a>
              </li>
              <li className="flex items-center group">
                <Mail className="w-4 h-4 mr-3 text-primary group-hover:scale-110 transition-transform" />
                <a href="mailto:forevercleanpr@gmail.com" className="hover:text-white transition-colors break-all">forevercleanpr@gmail.com</a>
              </li>
              <li className="flex items-center mt-6">
                <Link to="/contacto" className="text-primary hover:text-white transition-colors uppercase tracking-widest text-xs font-semibold border-b border-primary pb-1 group-hover:translate-x-1 transform duration-300 inline-block">
                  {t('layout.footer.getQuote')}
                </Link>
              </li>
            </ul>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light tracking-wide"
        >
          <p>&copy; {new Date().getFullYear()} Forever Clean PR. {t('layout.footer.rights')}</p>
          <p className="mt-2 md:mt-0">{t('layout.footer.designed')}</p>
        </motion.div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <a
        href="https://wa.me/17876064808"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
