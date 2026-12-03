// ============================================
// UBIRATAN SCHOOL SECTION - MODO ESCOLA
// ============================================
// Separado da página principal para só ser baixado quando alguém abre o modo Escola.

import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import FadeSlides from '../components/FadeSlides';
import { useInView } from '../hooks/useInView';
import { useAutoAdvance } from '../hooks/useAutoAdvance';
import { image } from '../data/images';
import { locationData } from '../data/mock';

const aluno1Images = ['escola-aluno1-1', 'escola-aluno1-2', 'escola-aluno1-3'].map((name) => image(name));
const aluno2Images = ['escola-aluno2-1', 'escola-aluno2-2', 'escola-aluno2-3'].map((name) => image(name));
const aluno3Images = ['escola-aluno3-1', 'escola-aluno3-2', 'escola-aluno3-3'].map((name) => image(name));

// Carrossel de trabalhos dos alunos (lado direito do topo)
const studentWorksImages = [...aluno1Images, ...aluno2Images, ...aluno3Images];

// School Hero Section
const SchoolHero = () => {
  const [sectionRef, inView] = useInView('0px');
  const [currentImage] = useAutoAdvance(studentWorksImages.length, 3000, inView);

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden bg-black" data-testid="school-hero">
      {/* Layout com duas colunas */}
      <div className="absolute inset-0 flex flex-col-reverse lg:flex-row">

        {/* Lado Esquerdo (Desktop) / Embaixo (Mobile) - Textos da Escola */}
        <div className="relative w-full lg:w-1/2 h-auto py-8 lg:py-0 lg:h-full flex items-center justify-center bg-black z-10">
          <div className="text-center px-8 md:px-16 lg:px-20">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-bold mb-4 leading-tight">
              Ubiratan School
            </h1>
            <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
            <p className="text-gray-300 text-sm md:text-base lg:text-lg max-w-md mx-auto italic font-light leading-relaxed mb-6 lg:mb-8">
              "Do zero ao avançado com metodologia prática e foco no mercado real"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#school-about"
                className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors duration-300"
                data-testid="school-hero-cta"
              >
                Conheça o Curso
              </a>
              <a
                href="https://wa.me/5511934633755"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-white text-white font-medium rounded-full hover:bg-white hover:text-black transition-colors duration-300"
                data-testid="school-hero-whatsapp"
              >
                Fale Conosco
              </a>
            </div>
          </div>
        </div>

        {/* Lado Direito (Desktop) / Em Cima (Mobile) - Carrossel de trabalhos dos alunos */}
        <div className="relative w-full lg:w-1/2 h-[60vh] lg:h-full">
          <FadeSlides
            count={studentWorksImages.length}
            index={currentImage}
            renderSlide={(i) => (
              <img
                {...studentWorksImages[i]}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={`Trabalho de aluno ${i + 1}`}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover"
              />
            )}
          />
          {/* Gradiente para suavizar a transição */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

// Student Card Component with Carousel
const StudentCard = ({ name, images, currentImage }) => {
  return (
    <div className="bg-black rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20">
      <div className="aspect-square overflow-hidden relative">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImage ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              {...img}
              sizes="(min-width: 768px) 33vw, 100vw"
              alt={`Trabalho de ${name}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="p-6 text-center bg-white">
        <h3 className="font-serif text-xl text-black mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">Resultado após o curso</p>
      </div>
    </div>
  );
};

// School Student Results Section
const SchoolResults = () => {
  const [sectionRef, inView] = useInView();
  const [tick] = useAutoAdvance(3, 3000, inView);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Resultados dos Alunos
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Veja o que nossos alunos conquistaram após a formação
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <StudentCard name="Aluno 1" images={aluno1Images} currentImage={tick % 3} />
          <StudentCard name="Aluno 2" images={aluno2Images} currentImage={tick % 3} />
          <StudentCard name="Aluno 3" images={aluno3Images} currentImage={tick % 3} />
        </div>
      </div>
    </section>
  );
};

// School About Section
const SchoolAbout = () => {
  return (
    <section id="school-about" className="py-16 md:py-24 bg-black">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
              <img
                {...image('escola-sobre')}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Ubiratan School"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <span className="text-gray-500 uppercase tracking-widest text-sm mb-4 block">
              Sobre a Escola
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-8">
              Ubiratan School
            </h2>
            <div className="space-y-6 text-gray-400">
              <p className="leading-relaxed">
                A <strong className="text-white">Ubiratan School</strong> é referência em formação profissional de tatuadores.
                Com mais de uma década de experiência no mercado e mais de 30 prêmios em convenções nacionais
                e internacionais, oferecemos uma metodologia única e prática.
              </p>
              <p className="leading-relaxed">
                Nossa abordagem vai além da técnica: preparamos você para o mercado real,
                com acompanhamento personalizado, desde os fundamentos até técnicas avançadas
                de realismo, aquarela, fine line e muito mais.
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">Diferenciais:</strong> Turmas reduzidas, material incluso,
                certificação reconhecida, suporte pós-curso e networking com profissionais da área.
              </p>
            </div>
            <div className="mt-10">
              <Button
                onClick={() => window.open(`https://api.whatsapp.com/send?phone=5511934633755&text=${encodeURIComponent("Olá! Gostaria de saber mais sobre o curso da Ubiratan School.")}`, '_blank')}
                className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-sm uppercase tracking-widest rounded-none"
              >
                Quero Me Inscrever
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// School Location Section
const SchoolLocation = () => {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Localização
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Venha nos conhecer pessoalmente
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Address Info */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white text-black rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Endereço</h3>
                <p className="text-gray-400">{locationData.address}</p>
                <p className="text-gray-400">{locationData.city}</p>
                <p className="text-gray-400">{locationData.postalCode}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white text-black rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Telefone</h3>
                <p className="text-gray-400">(11) 93463-3755</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <div className="p-3 bg-white text-black rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">E-mail</h3>
                <p className="text-gray-400">Ubiratanschool@gmail.com</p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start">
              <Button
                onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(locationData.fullAddress)}`, '_blank')}
                className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-sm uppercase tracking-widest rounded-none mt-4"
              >
                <ExternalLink size={18} className="mr-2" />
                Abrir no Google Maps
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] rounded-lg overflow-hidden shadow-xl border border-gray-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.2!2d-46.5547!3d-23.5614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5fb2c15797a7%3A0x8a1234567890!2sR.%20Prof.%20Jo%C3%A3o%20de%20Oliveira%20Torres%2C%20405%20-%20Jardim%20An%C3%A1lia%20Franco%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2003337-010!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Escola"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// School Footer
const SchoolFooter = () => {
  return (
    <footer className="py-12 md:py-16 bg-black border-t border-gray-800">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">Ubiratan School</h3>
            <p className="text-gray-400 mb-6">
              Formando tatuadores profissionais com excelência e dedicação desde 2008.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://www.instagram.com/ubiratan_school/"
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-gray-200 transition-colors rounded-lg"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/UbiratanTattooStudio"
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-gray-200 transition-colors rounded-lg"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=5511934633755"
                target="_blank"
                rel="noopener"
                className="p-3 bg-white text-black hover:bg-gray-200 transition-colors rounded-lg"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-serif text-lg text-white mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Sobre o Curso
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Resultados dos Alunos
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Localização
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contato
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="font-serif text-lg text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <p className="text-gray-400 flex items-center gap-2 justify-center md:justify-start">
                <Phone size={16} />
                (11) 93463-3755
              </p>
              <p className="text-gray-400 flex items-center gap-2 justify-center md:justify-start">
                <Mail size={16} />
                Ubiratanschool@gmail.com
              </p>
              <p className="text-gray-400 flex items-center gap-2 justify-center md:justify-start">
                <MapPin size={16} />
                {locationData.city}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ubiratan School – Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};

// Complete School Section Component
const UbiratanSchoolSection = () => {
  return (
    <div className="min-h-screen bg-black">
      <SchoolHero />
      <SchoolResults />
      <SchoolAbout />
      <SchoolLocation />
      <SchoolFooter />
    </div>
  );
};

export default UbiratanSchoolSection;
