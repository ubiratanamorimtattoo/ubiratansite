import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, Play, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import FadeSlides from '../components/FadeSlides';
import { useInView } from '../hooks/useInView';
import { useAutoAdvance } from '../hooks/useAutoAdvance';
import { useMediaQuery } from '../hooks/useMediaQuery';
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
import { artists } from '../data/artists';

// Header Component
const Header = ({ isSchoolMode, setIsSchoolMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const toggleSchoolMode = () => {
    const newMode = !isSchoolMode;
    setIsSchoolMode(newMode);
    window.scrollTo(0, 0);
    // Update URL
    if (newMode) {
      navigate('/escola');
    } else {
      navigate('/');
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="container-custom flex items-center justify-between">
        {/* Desktop Navigation */}
        {!isSchoolMode && (
          <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center" translate="no">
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
        )}

        {/* Toggle School Mode Button - Enhanced */}
        <button
          onClick={toggleSchoolMode}
          className="group relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-500 transform hover:scale-105 overflow-hidden bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-black shadow-lg hover:shadow-amber-500/50"
          data-testid="toggle-mode-btn"
        >
          {/* Animated background shine effect */}
          <span className="absolute inset-0 w-full h-full transition-all duration-500 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full" style={{ transitionDuration: '700ms' }}></span>
          
          {/* Button content */}
          <span className="relative flex items-center gap-2">
            {isSchoolMode ? (
              <>
                <span className="text-lg transform group-hover:rotate-12 transition-transform duration-300">✒️</span>
                <span className="hidden sm:inline">Voltar ao Ubiratan Tattoo Studio</span>
                <span className="sm:hidden">Voltar ao Studio</span>
                <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </>
            ) : (
              <>
                <span className="text-lg transform group-hover:scale-110 transition-transform duration-300">🎓</span>
                <span className="hidden sm:inline">Ubiratan School</span>
                <span className="sm:hidden">School</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )}
          </span>
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {!isSchoolMode && (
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
      )}
    </header>
  );
};

// Hero Section Component
const HeroSection = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [sectionRef, inView] = useInView('0px');
  const [currentTattoo] = useAutoAdvance(heroData.tattooWorks.length, 3000, inView);

  return (
    <section ref={sectionRef} id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Lado Esquerdo (só no desktop) - Foto do Ubiratan.
          Não é montada no celular, para a foto nem ser baixada lá. */}
      {isDesktop && (
        <div className="absolute inset-y-0 left-0 w-1/2">
          <img
            {...heroData.image}
            sizes="50vw"
            alt={heroData.title}
            fetchPriority="high"
            className="w-full h-full object-cover object-top brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black" />
        </div>
      )}

      {/* Carrossel de Tattoos - tela cheia no celular, metade direita no desktop */}
      <div className="absolute inset-0 lg:left-1/2">
        <FadeSlides
          count={heroData.tattooWorks.length}
          index={currentTattoo}
          renderSlide={(i) => (
            <>
              <img
                {...heroData.tattooWorks[i]}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={`Trabalho ${i + 1}`}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 lg:bg-black/30" />
            </>
          )}
        />
      </div>

      {/* Gradiente inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent z-10" />

      {/* Content - Texto no fundo */}
      <div className="absolute bottom-8 md:bottom-12 left-0 right-0 px-6 md:px-16 z-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-3 leading-tight drop-shadow-lg">
            {heroData.title}
          </h1>
          <p className="text-white text-base md:text-base max-w-2xl mx-auto italic font-light leading-relaxed drop-shadow-md">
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
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-white">Nossos Trabalhos</h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {tattooCategories.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden cursor-pointer bg-gray-900"
              onClick={() => openModal(item)}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  {...item.image}
                  sizes="(min-width: 768px) 50vw, 75vw"
                  alt={`Tatuagem ${item.id}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover scale-[1.6] group-hover:scale-[1.7] transition-transform duration-700"
                />
              </div>

              {/* Overlay with button - only visible on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100">
                {item.instagramUrl && (
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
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
                )}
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

// Artists Section Component
const ArtistsSection = () => {
  const navigate = useNavigate();

  if (artists.length === 0) return null;

  return (
    <section id="artistas" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Nossos Artistas</h2>
          <p className="text-white/60">Escolha um artista para conhecer o trabalho dele</p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {artists.map((artist) => (
            <button
              key={artist.slug}
              type="button"
              onClick={() => navigate(`/artistas/${artist.slug}`)}
              className="group relative block w-full aspect-[3/4] overflow-hidden bg-gray-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={`Ver trabalhos de ${artist.name}`}
            >
              {/* Face photo */}
              <img
                src={artist.perfil}
                alt={artist.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              {/* Tattooing photo - fades in on hover when it exists */}
              {artist.tatuando && (
                <img
                  src={artist.tatuando}
                  alt={`${artist.name} tatuando`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

              {/* Name */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-serif text-lg md:text-2xl text-white leading-tight">{artist.name}</h3>
                {artist.estilo && (
                  <p className="text-white/60 text-xs md:text-sm mt-1">{artist.estilo}</p>
                )}
                <span className="inline-flex items-center gap-1 mt-2 md:mt-3 text-[10px] md:text-xs uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
                  Ver trabalhos <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// Styles Carousel Component
const StylesCarousel = () => {
  const [sectionRef, inView] = useInView();
  const [currentIndex, setCurrentIndex] = useAutoAdvance(tattooStyles.length, 4000, inView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % tattooStyles.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + tattooStyles.length) % tattooStyles.length);
  };

  if (tattooStyles.length === 0) return null;

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-black">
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
                  {...style.image}
                  sizes="(min-width: 896px) 896px, 100vw"
                  alt={style.name}
                  loading="lazy"
                  decoding="async"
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

          {/* Navigation Arrows - only when there is more than one style */}
          {tattooStyles.length > 1 && (
            <>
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
            </>
          )}
        </div>
      </div>
    </section>
  );
};

// Tattoo School Section Component
const TattooSchool = () => {
  const [sectionRef, inView] = useInView();
  const [currentWork] = useAutoAdvance(studentWorks.length, 3000, inView);

  return (
    <section ref={sectionRef} id="escola" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Carousel rotating like banner */}
          <div className="w-full lg:w-1/2">
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
              <FadeSlides
                count={studentWorks.length}
                index={currentWork}
                slideClassName="flex items-center justify-center"
                renderSlide={(i) => (
                  <img
                    {...studentWorks[i].image}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    alt={`Trabalho do aluno ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                )}
              />
            </div>
          </div>

          {/* Right - Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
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
            
            <h3 className="font-serif text-xl text-white/80 mb-6">
              Resultados dos Nossos Alunos
            </h3>

            <Button
              onClick={() => window.open(`https://api.whatsapp.com/send?phone=5511934633755&text=${encodeURIComponent("Olá! Gostaria de saber mais sobre o curso da Ubiratan School.")}`, '_blank')}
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
                {...aboutData.image}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Ubiratan Amorim"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-white/20 -z-10 hidden lg:block" />
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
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
    <section id="localizacao" className="py-24 md:py-32 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Localização</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Venha nos visitar e conhecer nosso espaço
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Address Info */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white">
                <MapPin className="text-black" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Endereço</h3>
                <p className="text-white/60">{locationData.address}</p>
                <p className="text-white/60">{locationData.city}</p>
                <p className="text-white/60">{locationData.postalCode}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white">
                <Phone className="text-black" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Telefone</h3>
                <p className="text-white/60">{contactData.phone}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white">
                <Mail className="text-black" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">E-mail</h3>
                <p className="text-white/60">{contactData.email}</p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start">
              <Button
                onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(locationData.fullAddress)}`, '_blank')}
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest rounded-none mt-4"
              >
                <ExternalLink size={18} className="mr-2" />
                Abrir no Google Maps
              </Button>
            </div>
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
    <footer id="contato" className="py-16 md:py-20 bg-black border-t border-gray-800">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo & Description */}
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">Ubiratan Amorim</h3>
            <p className="text-white/60 mb-6">
              Arte, expressão e técnica. Transformando ideias em arte permanente desde 2008.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/ubiratantattoostudio/"
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-white/80 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/UbiratanTattooStudio"
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-white/80 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${contactData.whatsapp}`}
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-white/80 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-3">
              {navigationLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <p className="text-white/60 flex items-center gap-2">
                <Phone size={16} />
                {contactData.phone}
              </p>
              <p className="text-white/60 flex items-center gap-2">
                <Mail size={16} />
                {contactData.email}
              </p>
              <p className="text-white/60 flex items-center gap-2">
                <MapPin size={16} />
                {locationData.city}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Ubiratan Amorim. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Floating WhatsApp Button Component
const FloatingWhatsApp = ({ isSchoolMode }) => {
  const whatsappNumber = isSchoolMode ? "5511934633755" : contactData.whatsapp;
  const message = encodeURIComponent(isSchoolMode 
    ? "Olá! Gostaria de saber mais sobre o curso da Ubiratan School." 
    : "Olá! Gostaria de agendar uma consulta.");
  return (
    <a
      href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group bg-green-500 hover:bg-green-600 text-white"
      aria-label="Contato via WhatsApp"
      data-testid="floating-whatsapp-btn"
    >
      <MessageCircle size={24} className="group-hover:animate-pulse" />
      <span className="font-medium text-sm hidden sm:inline">
        {isSchoolMode ? 'Fale Conosco' : 'Agendar Consulta'}
      </span>
    </a>
  );
};

// School mode lives in its own file, downloaded only when needed
const loadSchool = () => import('./UbiratanSchool');
const UbiratanSchoolSection = lazy(loadSchool);

// Main Landing Page Component
const LandingPage = ({ isSchoolRoute = false }) => {
  const [isSchoolMode, setIsSchoolMode] = useState(isSchoolRoute);

  const location = useLocation();

  // Sync state with route on mount
  useEffect(() => {
    setIsSchoolMode(isSchoolRoute);
  }, [isSchoolRoute]);

  // Once the page is idle, fetch the school code in the background so the switch is instant
  useEffect(() => {
    const prefetch = () => { loadSchool(); };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 5000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(prefetch, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to the section in the URL hash (e.g. coming back from an artist page to /#artistas)
  useEffect(() => {
    if (!location.hash) return;
    const timer = setTimeout(() => {
      const element = document.querySelector(location.hash);
      if (element) element.scrollIntoView({ behavior: 'instant' });
    }, 50);
    return () => clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className={`min-h-screen ${isSchoolMode ? 'bg-white' : 'bg-black'}`}>
      <Header isSchoolMode={isSchoolMode} setIsSchoolMode={setIsSchoolMode} />
      
      {/* Dark Portfolio Mode */}
      {!isSchoolMode && (
        <>
          <main>
            <HeroSection />
            <TattooCategories />
            <ArtistsSection />
            <StylesCarousel />
            <TattooSchool />
            <AboutSection />
            <LocationSection />
            <Tour360Section />
          </main>
          <Footer />
        </>
      )}

      {/* School Mode */}
      {isSchoolMode && (
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <UbiratanSchoolSection />
        </Suspense>
      )}

      <FloatingWhatsApp isSchoolMode={isSchoolMode} />
    </div>
  );
};

export default LandingPage;
