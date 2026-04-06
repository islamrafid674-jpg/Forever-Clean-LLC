import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    service: 'Limpieza doméstica',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', phone: '', service: 'Limpieza doméstica', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Contact Info - Editorial Style */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="flex flex-col justify-center"
          >
            <motion.h2 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-4"
            >
              {t('contact.kicker')}
            </motion.h2>
            <motion.h1 
              variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl font-serif text-charcoal mb-8 leading-tight"
            >
              {t('contact.title')}
            </motion.h1>
            <motion.p 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="text-gray-500 font-light text-lg mb-16 leading-relaxed max-w-md"
            >
              {t('contact.desc')}
            </motion.p>
            
            <div className="space-y-10">
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <p className="text-xs tracking-widest uppercase text-gray-400 mb-2 font-semibold">{t('contact.info.phone')}</p>
                <a href="tel:+17876064808" className="text-2xl font-serif text-charcoal hover:text-primary transition-colors">
                  (787) 606-4808
                </a>
              </motion.div>
              
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <p className="text-xs tracking-widest uppercase text-gray-400 mb-2 font-semibold">{t('contact.info.email')}</p>
                <a href="mailto:forevercleanpr@gmail.com" className="text-xl font-light text-charcoal hover:text-primary transition-colors break-all">
                  forevercleanpr@gmail.com
                </a>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <p className="text-xs tracking-widest uppercase text-gray-400 mb-4 font-semibold">Social</p>
                <div className="flex flex-col space-y-4">
                  <a href="https://www.instagram.com/forevercleanpr/" target="_blank" rel="noreferrer" className="flex items-center text-charcoal hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.6)] group w-fit">
                    <Instagram className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                    <span className="font-light tracking-wide">@forevercleanpr</span>
                  </a>
                  <a href="https://web.facebook.com/people/Forever-Clean-PR/61553536102350/" target="_blank" rel="noreferrer" className="flex items-center text-charcoal hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.6)] group w-fit">
                    <Facebook className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                    <span className="font-light tracking-wide">Forever Clean PR</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form - Minimalist */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-surface p-10 md:p-16"
          >
            <h3 className="text-2xl font-serif text-charcoal mb-10">{t('contact.form.title')}</h3>
            
            {isSuccess ? (
              <div className="bg-white p-8 border border-gray-200 text-center">
                <h4 className="text-xl font-serif text-charcoal mb-4">¡Mensaje Enviado!</h4>
                <p className="text-gray-500 font-light">Gracias por contactarnos. Nos comunicaremos contigo a la brevedad.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-widest uppercase text-gray-500 mb-3 font-semibold">{t('contact.form.name')}</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-primary outline-none transition-colors font-light text-charcoal placeholder-gray-400"
                    placeholder="Ej. María Pérez"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs tracking-widest uppercase text-gray-500 mb-3 font-semibold">{t('contact.info.phone')}</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-primary outline-none transition-colors font-light text-charcoal placeholder-gray-400"
                    placeholder="(787) 000-0000"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs tracking-widest uppercase text-gray-500 mb-3 font-semibold">{t('contact.form.service')}</label>
                  <select
                    id="service"
                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-primary outline-none transition-colors font-light text-charcoal appearance-none"
                    value={formState.service}
                    onChange={(e) => setFormState({...formState, service: e.target.value})}
                  >
                    <option value="Limpieza doméstica">{t('srv.1.title')}</option>
                    <option value="Limpieza comercial">{t('srv.2.title')}</option>
                    <option value="Limpieza de AIRBNB">{t('srv.3.title')}</option>
                    <option value="Limpieza Post-construcción">{t('srv.4.title')}</option>
                    <option value="Shampoo para Muebles">{t('srv.5.title')}</option>
                    <option value="Lavado de aceras">{t('srv.6.title')}</option>
                    <option value="Tratamiento de cerámica">{t('srv.7.title')}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs tracking-widest uppercase text-gray-500 mb-3 font-semibold">{t('contact.form.msg')}</label>
                  <textarea
                    id="message"
                    rows={3}
                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-primary outline-none transition-colors font-light text-charcoal placeholder-gray-400 resize-none"
                    placeholder={t('contact.form.msg.ph')}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-charcoal text-white py-5 text-sm tracking-widest uppercase hover:bg-primary transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                >
                  {isSubmitting ? "Enviando..." : t('contact.form.btn')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
