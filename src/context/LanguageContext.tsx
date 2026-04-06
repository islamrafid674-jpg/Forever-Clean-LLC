import React, { createContext, useContext, useState } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  es: {
    // Nav
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.gallery': 'Resultados',
    'nav.about': 'Sobre Nosotros',
    'nav.contact': 'Contacto',
    'nav.quote': 'Cotizar',
    // Layout
    'layout.top.service': 'Servicio de Limpieza Profesional',
    'layout.mobile.quote': 'Solicitar Cotización',
    'layout.footer.desc': 'Transformamos tu espacio con nuestro servicio de limpieza profesional. Soluciones personalizadas para hogares y negocios.',
    'layout.footer.nav': 'Navegación',
    'layout.footer.services': 'Servicios',
    'layout.footer.contact': 'Contacto',
    'layout.footer.getQuote': 'Obtener Cotización',
    'layout.footer.rights': 'Todos los derechos reservados.',
    'layout.footer.designed': 'Diseñado para la excelencia.',
    // Home
    'home.hero.kicker': 'Professional Cleaning Service',
    'home.hero.title': '¡Transforma tu espacio con nuestro servicio de limpieza profesional!',
    'home.hero.desc': 'Somos una compañía de limpieza profesional. Si deseas una cotización, escríbenos, estamos disponibles.',
    'home.hero.btn1': 'Solicitar Cotización',
    'home.process.kicker': 'El Proceso',
    'home.process.title': '¿Cómo obtener una cotización?',
    'home.process.s1.title': 'Llámanos o escríbenos',
    'home.process.s1.desc': 'Contáctanos al (787) 606-4808 o vía WhatsApp.',
    'home.process.s2.title': 'Envíanos detalles',
    'home.process.s2.desc': 'Envíanos fotos y videos del lugar o coordina una visita.',
    'home.process.s3.title': '¡Haz tu cita!',
    'home.process.s3.desc': 'Aprobamos la cotización y agendamos el día perfecto.',
    'home.process.s4.title': 'Disfruta',
    'home.process.s4.desc': 'Relájate y disfruta de tu entorno completamente limpio.',
    'home.why.kicker': 'Nuestra Diferencia',
    'home.why.title': '¿Por qué elegir nuestro servicio de limpieza?',
    'home.why.desc': 'Nos distinguimos por nuestra atención meticulosa al detalle y nuestro compromiso inquebrantable con la excelencia. Tu satisfacción es nuestra prioridad absoluta.',
    'home.why.1.title': 'Profesionales Experimentados',
    'home.why.1.desc': 'Personal altamente capacitado y de confianza.',
    'home.why.2.title': 'Horarios Flexibles',
    'home.why.2.desc': 'Nos adaptamos a tu agenda, sin interrumpir tu rutina.',
    'home.why.3.title': 'Soluciones Personalizadas',
    'home.why.3.desc': 'Cada espacio es único, nuestro servicio también lo es.',
    'home.why.4.title': 'Productos de Calidad',
    'home.why.4.desc': 'Utilizamos los mejores productos para resultados impecables.',
    'home.why.badge.1': '100%',
    'home.why.badge.2': 'Satisfacción\nGarantizada',
    'home.services.kicker': 'Mis Servicios',
    'home.services.title': 'Soluciones a Medida',
    'home.services.link': 'Ver todos los detalles',
    // Services Page
    'services.kicker': 'Mis Servicios',
    'services.title': 'Excelencia en cada detalle',
    'services.desc': 'Desde el mantenimiento diario hasta tratamientos especializados, ofrecemos un portafolio completo para satisfacer las más altas exigencias.',
    'services.btn': 'Solicitar Cotización',
    // Services List
    'srv.1.title': 'Limpieza doméstica',
    'srv.1.cat': 'Residential Cleaning',
    'srv.1.desc': 'Transformamos tu hogar en un santuario de paz y limpieza. Cuidamos cada detalle para que disfrutes de un ambiente impecable y saludable para ti y tu familia.',
    'srv.2.title': 'Limpieza comercial',
    'srv.2.cat': 'Office & Commercial Spaces',
    'srv.2.desc': 'Un espacio de trabajo limpio proyecta profesionalismo y aumenta la productividad. Adaptamos nuestros horarios a las necesidades de tu negocio.',
    'srv.3.title': 'Limpieza de AIRBNB',
    'srv.3.cat': 'Hospitality',
    'srv.3.desc': 'Garantizamos reseñas de 5 estrellas con rotaciones rápidas y meticulosas. Preparamos tu propiedad para que cada huésped tenga una experiencia de lujo.',
    'srv.4.title': 'Limpieza Post-construcción',
    'srv.4.cat': 'Deep Cleaning',
    'srv.4.desc': 'Eliminamos el polvo fino, escombros y manchas de pintura. Dejamos tu proyecto de remodelación o construcción nueva listo para ser habitado.',
    'srv.5.title': 'Shampoo para Muebles',
    'srv.5.cat': 'Specialized Care',
    'srv.5.desc': 'Revitalizamos tus sofás, sillas y alfombras. Eliminamos manchas profundas, olores y alérgenos, devolviéndoles su aspecto original.',
    'srv.6.title': 'Lavado de aceras con máquina de presión',
    'srv.6.cat': 'Exterior Cleaning',
    'srv.6.desc': 'Restauramos la belleza de tus exteriores. Eliminamos moho, suciedad incrustada y manchas de aceite en aceras, entradas y patios.',
    'srv.7.title': 'Tratamiento de cerámica a puertas de cristal',
    'srv.7.cat': 'Premium Detail',
    'srv.7.desc': 'Protección duradera que repele el agua y la espuma de jabón. Mantiene tus baños brillantes y facilita la limpieza diaria.',
    // About
    'about.kicker': 'Sobre Nosotros',
    'about.title': 'Somos una compañía de limpieza profesional.',
    'about.desc': 'Nuestra misión es elevar el estándar de limpieza en Puerto Rico, brindando un servicio impecable, confiable y adaptado a las necesidades de cada cliente.',
    'about.phil.title': 'Nuestra Filosofía',
    'about.phil.p1': 'En Forever Clean PR, creemos que un ambiente limpio no es un lujo, sino una necesidad fundamental para el bienestar, la productividad y la tranquilidad.',
    'about.phil.p2': 'Nos destacamos por nuestra atención al detalle. Desde el tratamiento especializado de cerámicas hasta la limpieza profunda post-construcción, nuestro equipo utiliza productos de alta calidad y técnicas probadas para garantizar resultados excepcionales.',
    'about.phil.p3': 'Si deseas una cotización, escríbenos. Estamos disponibles para transformar tu espacio.',
    'about.follow': 'Síguenos',
    // Contact
    'contact.kicker': 'Contacto',
    'contact.title': 'Hablemos sobre tu espacio.',
    'contact.desc': 'Estamos aquí para responder tus preguntas y ofrecerte una cotización personalizada. Escríbenos o llámanos, estamos disponibles.',
    'contact.phone': 'Teléfono / WhatsApp',
    'contact.email': 'Email',
    'contact.social': 'Social',
    'contact.form.title': 'Solicitar Cotización',
    'contact.form.success.title': '¡Mensaje Enviado!',
    'contact.form.success.desc': 'Gracias por contactarnos. Nos comunicaremos contigo a la brevedad.',
    'contact.form.name': 'Nombre Completo',
    'contact.form.name.ph': 'Ej. María Pérez',
    'contact.form.phone': 'Teléfono',
    'contact.form.phone.ph': '(787) 000-0000',
    'contact.form.service': 'Servicio de Interés',
    'contact.form.msg': 'Mensaje (Opcional)',
    'contact.form.msg.ph': 'Detalles adicionales sobre el espacio...',
    'contact.form.submit': 'Enviar Solicitud',
    'contact.form.submitting': 'Enviando...',
    // Gallery
    'gallery.kicker': 'Resultados',
    'gallery.title': 'Resultados Reales',
    'gallery.desc': 'Nuestro trabajo habla por sí mismo. Explora nuestra galería de espacios transformados.',
    'gallery.before': 'Antes',
    'gallery.after': 'Después',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.quote': 'Get Quote',
    // Layout
    'layout.top.service': 'Professional Cleaning Service',
    'layout.mobile.quote': 'Request Quote',
    'layout.footer.desc': 'Transform your space with our professional cleaning service. Customized solutions for homes and businesses.',
    'layout.footer.nav': 'Navigation',
    'layout.footer.services': 'Services',
    'layout.footer.contact': 'Contact',
    'layout.footer.getQuote': 'Get a Quote',
    'layout.footer.rights': 'All rights reserved.',
    'layout.footer.designed': 'Designed for excellence.',
    // Home
    'home.hero.kicker': 'Professional Cleaning Service',
    'home.hero.title': 'Transform your space with our professional cleaning service!',
    'home.hero.desc': 'We are a professional cleaning company. If you want a quote, write to us, we are available.',
    'home.hero.btn1': 'Request Quote',
    'home.process.kicker': 'The Process',
    'home.process.title': 'How to get a quote?',
    'home.process.s1.title': 'Call or write to us',
    'home.process.s1.desc': 'Contact us at (787) 606-4808 or via WhatsApp.',
    'home.process.s2.title': 'Send us details',
    'home.process.s2.desc': 'Send us photos and videos of the place or schedule a visit.',
    'home.process.s3.title': 'Make your appointment!',
    'home.process.s3.desc': 'We approve the quote and schedule the perfect day.',
    'home.process.s4.title': 'Enjoy',
    'home.process.s4.desc': 'Relax and enjoy your completely clean environment.',
    'home.why.kicker': 'Our Difference',
    'home.why.title': 'Why choose our cleaning service?',
    'home.why.desc': 'We distinguish ourselves by our meticulous attention to detail and our unwavering commitment to excellence. Your satisfaction is our absolute priority.',
    'home.why.1.title': 'Experienced Professionals',
    'home.why.1.desc': 'Highly trained and trustworthy staff.',
    'home.why.2.title': 'Flexible Scheduling',
    'home.why.2.desc': 'We adapt to your schedule, without interrupting your routine.',
    'home.why.3.title': 'Customized Solutions',
    'home.why.3.desc': 'Every space is unique, our service is too.',
    'home.why.4.title': 'Quality Products',
    'home.why.4.desc': 'We use the best products for impeccable results.',
    'home.why.badge.1': '100%',
    'home.why.badge.2': 'Satisfaction\nGuaranteed',
    'home.services.kicker': 'Our Services',
    'home.services.title': 'Tailored Solutions',
    'home.services.link': 'See all details',
    // Services Page
    'services.kicker': 'Our Services',
    'services.title': 'Excellence in every detail',
    'services.desc': 'From daily maintenance to specialized treatments, we offer a complete portfolio to meet the highest demands.',
    'services.btn': 'Request Quote',
    // Services List
    'srv.1.title': 'Residential Cleaning',
    'srv.1.cat': 'Residential Cleaning',
    'srv.1.desc': 'We transform your home into a sanctuary of peace and cleanliness. We take care of every detail so you can enjoy an impeccable and healthy environment for you and your family.',
    'srv.2.title': 'Commercial Cleaning',
    'srv.2.cat': 'Office & Commercial Spaces',
    'srv.2.desc': 'A clean workspace projects professionalism and increases productivity. We adapt our schedules to the needs of your business.',
    'srv.3.title': 'AIRBNB Cleaning',
    'srv.3.cat': 'Hospitality',
    'srv.3.desc': 'We guarantee 5-star reviews with fast and meticulous turnovers. We prepare your property so that every guest has a luxury experience.',
    'srv.4.title': 'Post-construction Cleaning',
    'srv.4.cat': 'Deep Cleaning',
    'srv.4.desc': 'We remove fine dust, debris, and paint stains. We leave your remodeling project or new construction ready to be inhabited.',
    'srv.5.title': 'Furniture Shampoo',
    'srv.5.cat': 'Specialized Care',
    'srv.5.desc': 'We revitalize your sofas, chairs, and carpets. We remove deep stains, odors, and allergens, restoring their original appearance.',
    'srv.6.title': 'Pressure Washing Sidewalks',
    'srv.6.cat': 'Exterior Cleaning',
    'srv.6.desc': 'We restore the beauty of your exteriors. We remove mold, embedded dirt, and oil stains on sidewalks, driveways, and patios.',
    'srv.7.title': 'Ceramic Treatment for Glass Doors',
    'srv.7.cat': 'Premium Detail',
    'srv.7.desc': 'Long-lasting protection that repels water and soap scum. Keeps your bathrooms shiny and makes daily cleaning easier.',
    // About
    'about.kicker': 'About Us',
    'about.title': 'We are a professional cleaning company.',
    'about.desc': 'Our mission is to raise the standard of cleaning in Puerto Rico, providing impeccable, reliable service tailored to the needs of each client.',
    'about.phil.title': 'Our Philosophy',
    'about.phil.p1': 'At Forever Clean PR, we believe that a clean environment is not a luxury, but a fundamental necessity for well-being, productivity, and peace of mind.',
    'about.phil.p2': 'We stand out for our attention to detail. From specialized ceramic treatment to deep post-construction cleaning, our team uses high-quality products and proven techniques to ensure exceptional results.',
    'about.phil.p3': 'If you want a quote, write to us. We are available to transform your space.',
    'about.follow': 'Follow Us',
    // Contact
    'contact.kicker': 'Contact',
    'contact.title': 'Let\'s talk about your space.',
    'contact.desc': 'We are here to answer your questions and offer you a personalized quote. Write or call us, we are available.',
    'contact.phone': 'Phone / WhatsApp',
    'contact.email': 'Email',
    'contact.social': 'Social',
    'contact.form.title': 'Request Quote',
    'contact.form.success.title': 'Message Sent!',
    'contact.form.success.desc': 'Thank you for contacting us. We will get back to you shortly.',
    'contact.form.name': 'Full Name',
    'contact.form.name.ph': 'E.g. John Doe',
    'contact.form.phone': 'Phone',
    'contact.form.phone.ph': '(787) 000-0000',
    'contact.form.service': 'Service of Interest',
    'contact.form.msg': 'Message (Optional)',
    'contact.form.msg.ph': 'Additional details about the space...',
    'contact.form.submit': 'Send Request',
    'contact.form.submitting': 'Sending...',
    // Gallery
    'gallery.kicker': 'Results',
    'gallery.title': 'Real Results',
    'gallery.desc': 'Our work speaks for itself. Explore our gallery of transformed spaces.',
    'gallery.before': 'Before',
    'gallery.after': 'After',
  }
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
