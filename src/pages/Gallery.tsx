import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Gallery() {
  const { t } = useLanguage();

  const images = [
    "https://i.imgur.com/oYRZZan.jpg",
    "https://i.imgur.com/RHXkGkD.jpg",
    "https://i.imgur.com/sTCBcN3.jpg",
    "https://i.imgur.com/753UpOC.jpg",
    "https://i.imgur.com/eJ1RQxQ.jpg",
    "https://i.imgur.com/emxwEi3.jpg",
    "https://i.imgur.com/EHFZVCA.jpg",
    "https://i.imgur.com/Rq73opP.jpg",
    "https://i.imgur.com/RZEj05o.jpg",
    "https://i.imgur.com/9McGhs0.jpg",
    "https://i.imgur.com/NZZ7IRv.jpg",
    "https://i.imgur.com/AqDtaNK.jpg",
    "https://i.imgur.com/I3aIyWT.jpg"
  ];

  return (
    <div className="bg-surface min-h-screen pb-32">
      {/* Header */}
      <div className="bg-charcoal py-32 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-overlay" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-xs tracking-[0.2em] text-primary uppercase font-semibold mb-6">{t('gallery.kicker')}</h2>
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-8">{t('gallery.title')}</h1>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            {t('gallery.desc')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="aspect-square overflow-hidden shadow-xl bg-white group"
            >
              <img 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
