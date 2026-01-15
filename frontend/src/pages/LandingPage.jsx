import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, Play, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  heroData,
  tattooCategories,
  tattooStyles,
  schoolData,
  studentWorks,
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
      <div className="container-custom flex items-center justify-center py-4">
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" translate="no">
          {navigationLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.href)}
              className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors duration-300 notranslate"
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
        <nav className="container-custom py-6 flex flex-col gap-4" translate="no">
          {navigationLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.href)}
              className="text-white/80 hover:text-white text-left py-2 uppercase tracking-widest transition-colors duration-300 notranslate"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

// Hero Section Component
const HeroSection = () => {
  const [currentTattoo, setCurrentTattoo] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTattoo((prev) => (prev + 1) % heroData.tattooWorks.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Layout com duas colunas */}
      <div className="absolute inset-0 flex">
        {/* Lado Esquerdo - Foto do Ubiratan */}
        <div className="relative w-full lg:w-1/2 h-full">
          <img
            src={heroData.image}
            alt={heroData.title}
            className="w-full h-full object-cover object-top brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 lg:to-black" />
        </div>

        {/* Lado Direito - Carrossel de Tattoos */}
        <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full">
          {heroData.tattooWorks.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentTattoo ? 'opacity-100' : 'opacity-0'}`}
            >
              <img
                src={img}
                alt={`Trabalho ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          ))}
          
          {/* Indicadores */}
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {heroData.tattooWorks.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTattoo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentTattoo ? 'bg-white w-6' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Gradiente inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent z-10" />

      {/* Content - Texto no fundo */}
      <div className="absolute bottom-8 md:bottom-12 left-0 right-0 px-8 md:px-16 z-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-serif text-2xl md:text-4xl lg:text-5xl text-white font-bold mb-3 leading-tight drop-shadow-lg">
            {heroData.title}
          </h1>
          <p className="text-white text-sm md:text-base max-w-2xl mx-auto italic font-light leading-relaxed drop-shadow-md">
            "{heroData.subtitle}"
          </p>
        </div>
      </div>
    </section>
  );
};

// Tattoo Gallery Grid Component
const TattooCategories = () => {
  const [selectedTattoo, setSelectedTattoo] = useState(null);
  const [hoveredTattoo, setHoveredTattoo] = useState(null);

  const openModal = (item) => {
    if (item.instagramUrl) {
      setSelectedTattoo(item);
    }
  };

  const closeModal = () => {
    setSelectedTattoo(null);
  };

  // Extrair o ID do post do Instagram para embed
  const getInstagramEmbedUrl = (url) => {
    if (!url) return '';
    // Garante que a URL termina com / antes de adicionar embed
    const cleanUrl = url.endsWith('/') ? url : `${url}/`;
    return `${cleanUrl}embed/captioned/`;
  };

  return (
    <section id="estilos" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {tattooCategories.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden cursor-pointer bg-gray-900"
              onMouseEnter={() => setHoveredTattoo(item.id)}
              onMouseLeave={() => setHoveredTattoo(null)}
              onClick={() => openModal(item)}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={`Tatuagem ${item.id}`}
                  className={`w-full h-full object-cover scale-[1.6] transition-all duration-700 ${hoveredTattoo === item.id ? 'scale-[1.7] opacity-0' : 'opacity-100'}`}
                />
                
                {/* Instagram Preview on Hover */}
                {item.instagramUrl && (
                  <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredTattoo === item.id ? 'opacity-100' : 'opacity-0'}`}>
                    <iframe
                      src={hoveredTattoo === item.id ? getInstagramEmbedUrl(item.instagramUrl) : ''}
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      allowTransparency="true"
                      className="w-full h-full scale-150 pointer-events-none"
                      title="Instagram Preview"
                    />
                  </div>
                )}
              </div>

              {/* Overlay with button - only visible on hover */}
              <div className={`absolute inset-0 bg-black/50 transition-opacity duration-500 flex flex-col justify-end p-6 ${hoveredTattoo === item.id ? 'opacity-100' : 'opacity-0'}`}>
                <div className={`transform transition-transform duration-500 ${hoveredTattoo === item.id ? 'translate-y-0' : 'translate-y-full'}`}>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(item);
                    }}
                    className="bg-white text-black hover:bg-white/90 px-6 py-3 text-xs uppercase tracking-widest rounded-none"
                  >
                    Ver Mais
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedTattoo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90" onClick={closeModal}>
          <div 
            className="relative bg-gray-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 text-white/60 hover:text-white transition-colors bg-black/50 rounded-full p-1"
              aria-label="Fechar"
            >
              <X size={28} />
            </button>

            {/* Instagram Video Embed */}
            <div className="w-full md:w-1/2 bg-black flex items-center justify-center min-h-[350px] md:min-h-[600px] flex-shrink-0">
              <iframe
                src={getInstagramEmbedUrl(selectedTattoo.instagramUrl)}
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                allowTransparency="true"
                allowFullScreen="true"
                className="w-full h-full min-h-[350px] md:min-h-[600px]"
                title="Instagram Video"
              />
            </div>

            {/* Content Side */}
            <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center flex-shrink-0">
              <h2 className="font-serif text-2xl md:text-4xl text-white mb-4 md:mb-6">
                {selectedTattoo.title}
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
                {selectedTattoo.description}
              </p>
              <Button
                onClick={() => window.open(`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent('Olá! Gostaria de um orçamento para tatuagem.')}`, '_blank')}
                className="bg-white text-black hover:bg-white/90 px-6 md:px-8 py-4 text-sm uppercase tracking-widest rounded-none w-fit"
              >
                Solicitar Orçamento
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// Styles Carousel Component
const StylesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    if (tattooStyles.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % tattooStyles.length);
    }
  }, []);

  const prevSlide = () => {
    if (tattooStyles.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + tattooStyles.length) % tattooStyles.length);
    }
  };

  useEffect(() => {
    if (tattooStyles.length > 0) {
      const timer = setInterval(nextSlide, 4000);
      return () => clearInterval(timer);
    }
  }, [nextSlide]);

  if (tattooStyles.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-gray-950">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Outros Estilos</h2>
          <p className="text-white/60">Conheça mais trabalhos do nosso estúdio</p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Image */}
          <div className="relative h-[500px] md:h-[600px] overflow-hidden">
            {tattooStyles.map((style, index) => (
              <div
                key={style.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-105'
                }`}
              >
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <h3 className="font-serif text-2xl md:text-4xl text-white mb-4">
                    {style.name}
                  </h3>
                  <Button
                    onClick={() => window.open(`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent(style.whatsappMessage)}`, '_blank')}
                    className="bg-white text-black hover:bg-white/90 px-6 py-3 text-sm uppercase tracking-widest rounded-none"
                  >
                    Quero esse estilo
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2 z-10"
            aria-label="Estilo anterior"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2 z-10"
            aria-label="Próximo estilo"
          >
            <ChevronRight size={40} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {tattooStyles.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentIndex 
                    ? 'bg-white w-8' 
                    : 'bg-white/30 w-2 hover:bg-white/50'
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

// Tattoo School Section Component
const TattooSchool = () => {
  const [currentWork, setCurrentWork] = useState(0);

  const nextWork = useCallback(() => {
    setCurrentWork((prev) => (prev + 1) % studentWorks.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextWork, 3000);
    return () => clearInterval(timer);
  }, [nextWork]);

  return (
    <section id="escola" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Banner Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-20">
          {/* Left - Text Content */}
          <div className="text-center lg:text-left">
            <span className="text-white/50 uppercase tracking-widest text-sm mb-4 block">
              Aprenda com os melhores
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              {schoolData.title}
            </h2>
            <p className="text-2xl md:text-3xl text-white/80 font-light mb-6">
              {schoolData.subtitle}
            </p>
            <p className="text-white/60 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {schoolData.description}
            </p>
            <Button
              onClick={() => window.open(`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent(schoolData.whatsappMessage)}`, '_blank')}
              className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
            >
              Quero Saber Mais
            </Button>
          </div>

          {/* Right - Video */}
          <div>
            <div className="relative aspect-[9/16] max-h-[500px] mx-auto overflow-hidden">
              <video
                src={schoolData.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Student Works Carousel */}
        <div>
          <h3 className="font-serif text-2xl md:text-3xl text-white text-center mb-8">
            Resultados dos Nossos Alunos
          </h3>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Carousel */}
            <div className="relative h-[400px] md:h-[500px] overflow-hidden">
              {studentWorks.map((work, index) => (
                <div
                  key={work.id}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                    index === currentWork 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <img
                    src={work.image}
                    alt={`Trabalho do aluno ${index + 1}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentWork((prev) => (prev - 1 + studentWorks.length) % studentWorks.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
              aria-label="Trabalho anterior"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={() => setCurrentWork((prev) => (prev + 1) % studentWorks.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
              aria-label="Próximo trabalho"
            >
              <ChevronRight size={40} />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {studentWorks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentWork(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentWork 
                      ? 'bg-white w-8' 
                      : 'bg-white/30 w-2 hover:bg-white/50'
                  }`}
                  aria-label={`Ver trabalho ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-10">
            <Button
              onClick={() => window.open(`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent(schoolData.whatsappMessage)}`, '_blank')}
              className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
            >
              Comece Sua Jornada
            </Button>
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
                className="w-full h-full object-cover"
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
                onClick={() => window.open(`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent('Olá! Gostaria de agendar uma consulta.')}`, '_blank')}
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
              style={{ border: 0 }}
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

        {/* Google Maps 360 Tour */}
        <div className="relative max-w-5xl mx-auto overflow-hidden flex justify-center">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!4v1767975707276!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQzloUFBCaGdF!2m2!1d-23.55610781737393!2d-46.56317590472408!3f336.73!4f-3.1899999999999977!5f0.7820865974627469" 
            style={{ border: 0 }}
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Tour Virtual 360° do Estúdio"
            className="w-full h-[450px] md:w-[800px] md:h-[600px]"
          />
        </div>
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
                href="https://www.instagram.com/ubiratantattoostudio/"
                target="_blank"
                rel="noopener"
                className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/UbiratanTattooStudio"
                target="_blank"
                rel="noopener"
                className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${contactData.whatsapp}`}
                target="_blank"
                rel="noopener"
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
  const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta.");
  return (
    <a
      href={`https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
      aria-label="Agendar consulta via WhatsApp"
      data-testid="floating-whatsapp-btn"
    >
      <MessageCircle size={24} className="group-hover:animate-pulse" />
      <span className="font-medium text-sm hidden sm:inline">Agendar Consulta</span>
    </a>
  );
};

// Main Landing Page Component
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeroSection />
        <TattooCategories />
        <StylesCarousel />
        <TattooSchool />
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
