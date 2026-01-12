import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, Play, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  heroSlides,
  tattooCategories,
  aboutData,
  locationData,
  contactData,
  navigationLinks
} from '../data/mock';

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container-custom flex items-center justify-between py-4">
        {/* Logo */}
        <a href="#home" className="font-serif text-2xl md:text-3xl font-bold text-white tracking-wide">
          Ubiratan Amorim
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.href)}
              className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <nav className="container-custom py-6 flex flex-col gap-4">
          {navigationLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.href)}
              className="text-white/80 hover:text-white text-left py-2 uppercase tracking-widest transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

// Hero Carousel Component
const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* Background - Video or Image */}
          <div className="absolute inset-0">
            {slide.type === 'video' ? (
              <video
                src={slide.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover filter grayscale"
              />
            ) : (
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover filter grayscale"
              />
            )}
            <div className="absolute inset-0 bg-black/60" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center px-4">
            <div className="max-w-4xl">
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-white/80 text-lg md:text-xl mb-8">
                {slide.subtitle}
              </p>
              <Button
                onClick={() => document.querySelector('#estilos').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
              >
                Explorar Estilos
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
        aria-label="Slide anterior"
      >
        <ChevronLeft size={40} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
        aria-label="Próximo slide"
      >
        <ChevronRight size={40} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white w-8' : 'bg-white/40'}`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

// Tattoo Categories Carousel Component
const TattooCategories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleWhatsAppClick = (message) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${contactData.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % tattooCategories.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + tattooCategories.length) % tattooCategories.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentCategory = tattooCategories[currentIndex];

  return (
    <section id="estilos" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Nossos Estilos</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Especializados em diferentes técnicas para transformar sua ideia em arte
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Main Carousel Container */}
          <div className="relative h-[70vh] md:h-[80vh] max-h-[800px] overflow-hidden">
            {tattooCategories.map((category, index) => (
              <div
                key={category.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-105'
                }`}
              >
                {/* Background Image - COLORIDA */}
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-8 md:p-16">
                  <div className="max-w-2xl">
                    <span className="text-white/50 uppercase tracking-widest text-sm mb-2 block">
                      {String(index + 1).padStart(2, '0')} / {String(tattooCategories.length).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-4">
                      {category.name}
                    </h3>
                    <p className="text-white/70 text-lg md:text-xl mb-8 max-w-lg">
                      {category.description}
                    </p>
                    <Button
                      onClick={() => handleWhatsAppClick(category.whatsappMessage)}
                      className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
                    >
                      Solicitar Orçamento
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2 z-10"
            aria-label="Estilo anterior"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2 z-10"
            aria-label="Próximo estilo"
          >
            <ChevronRight size={40} />
          </button>

          {/* Dots/Progress Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {tattooCategories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1 rounded-full transition-all duration-500 ${
                  index === currentIndex 
                    ? 'bg-white w-12' 
                    : 'bg-white/30 w-6 hover:bg-white/50'
                }`}
                aria-label={`Ir para estilo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={aboutData.image}
                alt="Ubiratan Amorim"
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative Border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-white/20 -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-white/50 uppercase tracking-widest text-sm mb-4">
              {aboutData.title}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8">
              {aboutData.subtitle}
            </h2>
            <div className="space-y-6">
              {aboutData.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-white/70 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10">
              <Button
                onClick={() => window.open(`https://wa.me/${contactData.whatsapp}?text=Olá! Gostaria de agendar uma consulta.`, '_blank')}
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
              >
                Agendar Consulta
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Location Section Component
const LocationSection = () => {
  return (
    <section id="localizacao" className="py-24 md:py-32 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-black mb-4">Localização</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Venha nos visitar e conhecer nosso espaço
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Address Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-black">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-black mb-2">Endereço</h3>
                <p className="text-gray-600">{locationData.address}</p>
                <p className="text-gray-600">{locationData.city}</p>
                <p className="text-gray-600">{locationData.postalCode}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-black">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-black mb-2">Telefone</h3>
                <p className="text-gray-600">{contactData.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-black">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-black mb-2">E-mail</h3>
                <p className="text-gray-600">{contactData.email}</p>
              </div>
            </div>

            <Button
              onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(locationData.fullAddress)}`, '_blank')}
              className="bg-black text-white hover:bg-black/80 px-8 py-6 text-sm uppercase tracking-widest rounded-none mt-4"
            >
              <ExternalLink size={18} className="mr-2" />
              Abrir no Google Maps
            </Button>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-[500px] overflow-hidden">
            <iframe
              src={locationData.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Estúdio"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Tour 360 Section Component
const Tour360Section = () => {
  return (
    <section id="tour" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Tour Virtual 360°</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Conheça nosso espaço antes mesmo de nos visitar
          </p>
        </div>

        {/* Video/Embed Placeholder */}
        <div className="relative aspect-video max-w-5xl mx-auto bg-gray-900 overflow-hidden group">
          {/* Placeholder Background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="https://images.pexels.com/photos/955938/pexels-photo-955938.jpeg?auto=compress&cs=tinysrgb&w=1280"
              alt="Tour do Estúdio"
              className="w-full h-full object-cover filter grayscale opacity-50"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 cursor-pointer border border-white/30">
              <Play size={32} className="text-white ml-1" />
            </div>
            <p className="text-white/80 text-lg">Tour em breve disponível</p>
            <p className="text-white/50 text-sm mt-2">Clique para assistir quando disponível</p>
          </div>

          {/* Border Decoration */}
          <div className="absolute inset-4 border border-white/20 pointer-events-none" />
        </div>

        {/* Note */}
        <p className="text-center text-white/40 text-sm mt-8">
          * Espaço reservado para tour virtual 360° (YouTube, Matterport ou similar)
        </p>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer id="contato" className="py-16 md:py-20 bg-white border-t border-gray-200">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo & Description */}
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-black mb-4">Ubiratan Amorim</h3>
            <p className="text-gray-600 mb-6">
              Arte, expressão e técnica. Transformando ideias em arte permanente desde 2008.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={`https://instagram.com/${contactData.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://facebook.com/${contactData.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://wa.me/${contactData.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-black mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-3">
              {navigationLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg text-black mb-4">Contato</h4>
            <div className="space-y-3">
              <p className="text-gray-600 flex items-center gap-2">
                <Phone size={16} />
                {contactData.phone}
              </p>
              <p className="text-gray-600 flex items-center gap-2">
                <Mail size={16} />
                {contactData.email}
              </p>
              <p className="text-gray-600 flex items-center gap-2">
                <MapPin size={16} />
                {locationData.city}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ubiratan Amorim. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Floating WhatsApp Button Component
const FloatingWhatsApp = () => {
  return (
    <a
      href={`https://wa.me/${contactData.whatsapp}?text=Olá! Gostaria de mais informações sobre o estúdio.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
};

// Main Landing Page Component
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeroCarousel />
        <TattooCategories />
        <AboutSection />
        <LocationSection />
        <Tour360Section />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default LandingPage;
