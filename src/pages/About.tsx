import { motion, useScroll, useTransform } from 'motion/react';
import { Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRef } from 'react';

export default function About() {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="bg-white min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="py-24 lg:py-32 px-4 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            <motion.h2 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-6"
            >
              {t('about.kicker')}
            </motion.h2>
            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-serif text-charcoal leading-tight mb-10"
            >
              {t('about.title')}
            </motion.h1>
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-xl text-gray-500 font-light leading-relaxed max-w-2xl mx-auto"
            >
              {t('about.desc')}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Image & Text Split */}
      <section ref={containerRef} className="pb-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="aspect-[4/5] overflow-hidden shadow-2xl rounded-sm">
                <motion.img 
                  style={{ y, scale: 1.1 }}
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1000" 
                  alt="Limpieza profesional" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 }
                }
              }}
              className="lg:pl-10"
            >
              <motion.h3 
                variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-3xl font-serif text-charcoal mb-8"
              >
                {t('about.phil.title')}
              </motion.h3>
              <div className="space-y-6 text-gray-500 font-light text-lg leading-relaxed">
                <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>{t('about.phil.p1')}</motion.p>
                <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>{t('about.phil.p2')}</motion.p>
                <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>{t('about.phil.p3')}</motion.p>
              </div>
              
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="mt-12 pt-12 border-t border-gray-200"
              >
                <p className="text-xs tracking-[0.2em] uppercase font-semibold text-charcoal mb-6">{t('about.follow')}</p>
                <div className="flex flex-col space-y-4">
                  <a href="https://www.instagram.com/forevercleanpr/" target="_blank" rel="noreferrer" className="flex items-center text-primary hover:text-charcoal transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.6)] font-serif italic text-xl w-fit group">
                    <Instagram className="w-5 h-5 mr-3 not-italic group-hover:scale-110 transition-transform" />
                    @forevercleanpr
                  </a>
                  <a href="https://web.facebook.com/people/Forever-Clean-PR/61553536102350/" target="_blank" rel="noreferrer" className="flex items-center text-primary hover:text-charcoal transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(112,161,194,0.6)] font-serif italic text-xl w-fit group">
                    <Facebook className="w-5 h-5 mr-3 not-italic group-hover:scale-110 transition-transform" />
                    Forever Clean PR
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
