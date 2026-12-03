import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Instagram, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { artists, getArtistBySlug } from '../data/artists';
import { contactData } from '../data/mock';

const whatsappLink = (message) =>
  `https://api.whatsapp.com/send?phone=${contactData.whatsapp}&text=${encodeURIComponent(message)}`;

// Full-screen viewer for the artist's works
const Lightbox = ({ images, index, onClose, onChange, artistName }) => {
  const hasMany = images.length > 1;

  const prev = useCallback(
    () => onChange((index - 1 + images.length) % images.length),
    [index, images.length, onChange]
  );
  const next = useCallback(
    () => onChange((index + 1) % images.length),
    [index, images.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMany && e.key === 'ArrowLeft') prev();
      if (hasMany && e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next, hasMany]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4" onClick={onClose}>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 text-white/60 hover:text-white transition-colors p-2"
        aria-label="Fechar"
      >
        <X size={32} />
      </button>

      {hasMany && (
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 text-white/60 hover:text-white transition-colors p-2"
          aria-label="Trabalho anterior"
        >
          <ChevronLeft size={40} />
        </button>
      )}

      <img
        src={images[index]}
        alt={`Trabalho de ${artistName} ${index + 1}`}
        className="max-h-[85vh] max-w-full object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      {hasMany && (
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 text-white/60 hover:text-white transition-colors p-2"
          aria-label="Próximo trabalho"
        >
          <ChevronRight size={40} />
        </button>
      )}

      {hasMany && (
        <div className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-sm tracking-widest">
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

const ArtistPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const artist = getArtistBySlug(slug);
  const [openIndex, setOpenIndex] = useState(null);

  // Start at the top whenever the artist changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpenIndex(null);
  }, [slug]);

  const goBack = () => navigate('/#artistas');

  if (!artist) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-serif text-3xl text-white">Artista não encontrado</h1>
        <Button
          onClick={goBack}
          className="bg-white text-black hover:bg-white/90 px-6 py-3 text-sm uppercase tracking-widest rounded-none"
        >
          Ver todos os artistas
        </Button>
      </div>
    );
  }

  const heroImage = artist.tatuando || artist.perfil;
  const otherArtists = artists.filter((a) => a.slug !== artist.slug);

  return (
    <div className="min-h-screen bg-black">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-sm py-4">
        <div className="container-custom flex items-center justify-between">
          <button
            onClick={goBack}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors"
          >
            <ArrowLeft size={18} />
            Artistas
          </button>
          <span className="font-serif text-white/80 text-sm md:text-base">Ubiratan Tattoo Studio</span>
        </div>
      </header>

      <main className="pt-24 md:pt-28">
        {/* Hero */}
        <section className="pb-16 md:pb-24">
          <div className="container-custom grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-16 items-center">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-900">
              <img
                src={heroImage}
                alt={artist.tatuando ? `${artist.name} tatuando` : artist.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              {artist.tatuando && (
                <img
                  src={artist.perfil}
                  alt={artist.name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover mb-6 border border-white/20"
                />
              )}
              <p className="text-white/50 text-xs uppercase tracking-[0.3em] mb-3">Artista</p>
              <h1 className="font-serif text-4xl md:text-6xl text-white mb-4">{artist.name}</h1>
              {artist.estilo && <p className="text-white/70 text-lg mb-6">{artist.estilo}</p>}

              <p className="text-white/50 text-sm mb-8">
                {artist.works.length > 0
                  ? `${artist.works.length} ${artist.works.length === 1 ? 'trabalho' : 'trabalhos'} no portfólio`
                  : 'Portfólio em breve'}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  onClick={() => window.open(whatsappLink(`Olá! Gostaria de fazer um orçamento com ${artist.name}.`), '_blank')}
                  className="bg-white text-black hover:bg-white/90 px-6 py-6 text-sm uppercase tracking-widest rounded-none"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Agendar com {artist.firstName}
                </Button>
                {artist.instagram && (
                  <a
                    href={`https://www.instagram.com/${artist.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                  >
                    <Instagram size={20} />
                    @{artist.instagram}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Works */}
        <section className="pb-16 md:pb-24">
          <div className="container-custom">
            <h2 className="font-serif text-2xl md:text-4xl text-white mb-8">Trabalhos</h2>

            {artist.works.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
                {artist.works.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="group relative aspect-square overflow-hidden bg-gray-900"
                    aria-label={`Abrir trabalho ${i + 1}`}
                  >
                    <img
                      src={src}
                      alt={`Trabalho de ${artist.name} ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-white/20 py-16 px-6 text-center">
                <p className="text-white/60">Em breve os trabalhos de {artist.firstName} vão aparecer aqui.</p>
              </div>
            )}
          </div>
        </section>

        {/* Other artists */}
        {otherArtists.length > 0 && (
          <section className="pb-24 md:pb-32">
            <div className="container-custom">
              <div className="border-t border-gray-800 pt-16">
                <h2 className="font-serif text-2xl md:text-3xl text-white mb-8">Outros artistas</h2>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
                  {otherArtists.map((other) => (
                    <button
                      key={other.slug}
                      type="button"
                      onClick={() => navigate(`/artistas/${other.slug}`)}
                      className="group text-left"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-gray-900 mb-2">
                        <img
                          src={other.perfil}
                          alt={other.name}
                          loading="lazy"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                        />
                      </div>
                      <span className="text-white/70 group-hover:text-white text-xs md:text-sm transition-colors">
                        {other.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {openIndex !== null && (
        <Lightbox
          images={artist.works}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          artistName={artist.name}
        />
      )}
    </div>
  );
};

export default ArtistPage;
