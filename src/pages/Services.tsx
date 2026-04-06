import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useRef } from 'react';

export default function Services() {
  const { t } = useLanguage();
  const headerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const services = [
    {
      title: t('srv.1.title'),
      category: t('srv.1.cat'),
      image: "https://techsquadteam.com/assets/profile/blogimages/42b5a1db390e24f435734e8a1d6abcc9.jpg",
      description: t('srv.1.desc')
    },
    {
      title: t('srv.2.title'),
      category: t('srv.2.cat'),
      image: "https://t4.ftcdn.net/jpg/08/46/74/65/360_F_846746548_65WY7Aa20V13pTLsYQ8rzi1wWCJ7umR4.jpg",
      description: t('srv.2.desc')
    },
    {
      title: t('srv.3.title'),
      category: t('srv.3.cat'),
      image: "https://hostex.io/blog/wp-content/uploads/2024/11/A-cleaner-is-cleaning-an-Airbnb-and-performing-various-cleaning-tasks.png",
      description: t('srv.3.desc')
    },
    {
      title: t('srv.4.title'),
      category: t('srv.4.cat'),
      image: "https://thecleanstart.com/wp-content/uploads/2020/09/post-construction-cleaning.jpg",
      description: t('srv.4.desc')
    },
    {
      title: t('srv.5.title'),
      category: t('srv.5.cat'),
      image: "https://5.imimg.com/data5/SELLER/Default/2023/2/LZ/QM/GZ/157744220/sofa-shampooing-and-cleaning.jpg",
      description: t('srv.5.desc')
    },
    {
      title: t('srv.6.title'),
      category: t('srv.6.cat'),
      image: "https://static.vecteezy.com/system/resources/thumbnails/069/593/047/small/power-washing-driveway-with-a-high-pressure-water-spray-on-brick-pavement-photo.jpg",
      description: t('srv.6.desc')
    },
    {
      title: t('srv.7.title'),
      category: t('srv.7.cat'),
      image: "https://i0.wp.com/onyxceramiccoating.com/wp-content/uploads/2024/05/screens.png?resize=1080%2C720&ssl=1",
      description: t('srv.7.desc')
    }
  ];

  return (
    <div className="bg-surface min-h-screen pb-32 overflow-hidden">
      {/* Header */}
      <section ref={headerRef} className="bg-charcoal py-32 px-4 text-center relative overflow-hidden h-[50vh] flex items-center justify-center">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[150%] -top-[25%]">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-overlay" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <h2 className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-6">{t('services.kicker')}</h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-8">{t('services.title')}</h1>
          <p className="text-gray-400 text-xl font-light leading-relaxed">
            {t('services.desc')}
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="aspect-[4/3] overflow-hidden shadow-2xl relative group rounded-sm"
                >
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-700" />
                </motion.div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-4 block"
                >
                  {service.category}
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-3xl md:text-5xl font-serif text-charcoal mb-6 leading-tight"
                >
                  {service.title}
                </motion.h2>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="h-[2px] bg-primary mb-6" 
                />
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-gray-500 text-lg mb-10 font-light leading-relaxed"
                >
                  {service.description}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Link
                    to="/contacto"
                    className="inline-flex items-center text-sm tracking-widest uppercase text-charcoal border-b border-charcoal pb-1 hover:text-primary hover:border-primary transition-colors self-start group"
                  >
                    {t('services.btn')}
                    <motion.span 
                      className="ml-2 inline-block"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
