import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Shield, Clock, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useRef } from 'react';

export default function Home() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const processSteps = [
    {
      number: "01",
      title: t('home.process.s1.title'),
      desc: t('home.process.s1.desc')
    },
    {
      number: "02",
      title: t('home.process.s2.title'),
      desc: t('home.process.s2.desc')
    },
    {
      number: "03",
      title: t('home.process.s3.title'),
      desc: t('home.process.s3.desc')
    },
    {
      number: "04",
      title: t('home.process.s4.title'),
      desc: t('home.process.s4.desc')
    }
  ];

  const whyChooseUs = [
    {
      icon: <Star className="w-6 h-6 text-primary" />,
      title: t('home.why.1.title'),
      desc: t('home.why.1.desc')
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: t('home.why.2.title'),
      desc: t('home.why.2.desc')
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
      title: t('home.why.3.title'),
      desc: t('home.why.3.desc')
    },
    {
      icon: <Droplets className="w-6 h-6 text-primary" />,
      title: t('home.why.4.title'),
      desc: t('home.why.4.desc')
    }
  ];

  const services = [
    t('srv.1.title'),
    t('srv.2.title'),
    t('srv.3.title'),
    t('srv.4.title'),
    t('srv.5.title'),
    t('srv.6.title'),
    t('srv.7.title')
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section - High End Editorial Style */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <img 
            src="https://img.freepik.com/free-photo/full-shot-people-cleaning-office_23-2150454568.jpg" 
            alt="Interior de lujo limpio" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback to Unsplash if Freepik hotlinking fails
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          <div className="absolute inset-0 bg-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <motion.div
            style={{ opacity }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.1,
                }
              }
            }}
            className="max-w-3xl"
          >
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-primary-light font-sans tracking-[0.2em] uppercase text-sm mb-6 font-semibold"
            >
              {t('home.hero.kicker')}
            </motion.p>
            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-serif text-white leading-[1.1] mb-8 text-balance"
            >
              {t('home.hero.title')}
            </motion.h1>
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-xl text-gray-200 font-light mb-12 max-w-xl leading-relaxed"
            >
              {t('home.hero.desc')}
            </motion.p>
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link
                to="/contacto"
                className="bg-primary text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-charcoal transition-all duration-500 text-center hover:scale-105 active:scale-95"
              >
                {t('home.hero.btn1')}
              </Link>
              <a
                href="tel:+17876064808"
                className="border border-white/30 text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-white/10 transition-all duration-500 text-center backdrop-blur-sm hover:scale-105 active:scale-95"
              >
                (787) 606-4808
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Process Section - Sleek Numbers */}
      <section className="py-32 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-4">{t('home.process.kicker')}</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-charcoal">{t('home.process.title')}</h3>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
                className="relative z-10 group"
              >
                <div className="text-6xl font-serif text-primary/20 font-bold mb-6 bg-surface inline-block pr-6 group-hover:text-primary transition-colors duration-500">
                  {step.number}
                </div>
                <h4 className="text-xl font-serif font-semibold text-charcoal mb-3">{step.title}</h4>
                <p className="text-gray-500 font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Bento Grid Style */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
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
            >
              <motion.h2 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-4"
              >
                {t('home.why.kicker')}
              </motion.h2>
              <motion.h3 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                className="text-4xl md:text-5xl font-serif text-charcoal mb-8 leading-tight"
              >
                {t('home.why.title')}
              </motion.h3>
              <motion.p 
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                className="text-gray-500 font-light text-lg mb-12 leading-relaxed"
              >
                {t('home.why.desc')}
              </motion.p>
              
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
                {whyChooseUs.map((item, index) => (
                  <motion.div 
                    key={index}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="group"
                  >
                    <div className="mb-4 text-primary group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
                    <h4 className="text-lg font-serif font-semibold text-charcoal mb-2">{item.title}</h4>
                    <p className="text-gray-500 font-light text-sm">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000" 
                  alt="Detalle de limpieza" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-10 -left-10 bg-charcoal text-white p-10 hidden md:block shadow-xl"
              >
                <p className="text-5xl font-serif mb-2">{t('home.why.badge.1')}</p>
                <p className="text-sm tracking-widest uppercase text-gray-400 whitespace-pre-line">{t('home.why.badge.2')}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview - Minimalist List */}
      <section className="py-32 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end mb-20"
          >
            <div>
              <h2 className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-4">{t('home.services.kicker')}</h2>
              <h3 className="text-4xl md:text-5xl font-serif">{t('home.services.title')}</h3>
            </div>
            <Link 
              to="/servicios" 
              className="mt-8 md:mt-0 text-sm tracking-widest uppercase border-b border-primary pb-1 hover:text-primary transition-colors flex items-center group"
            >
              {t('home.services.link')} <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-0 border-t border-gray-800">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
                className="py-6 border-b border-gray-800 flex items-center group cursor-pointer"
              >
                <span className="text-primary font-serif italic mr-6 text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                  0{index + 1}
                </span>
                <span className="text-xl font-light tracking-wide group-hover:translate-x-4 transition-transform duration-300">
                  {service}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
