// Artistas do estúdio
//
// Tudo é lido automaticamente das pastas em src/assets/artistas.
// Cada pasta é um artista, e o nome da pasta é o nome que aparece no site:
//
//   src/assets/artistas/<Nome do Artista>/
//     perfil.jpg       -> foto do rosto (obrigatória, aparece no card)
//     tatuando.jpg     -> foto tatuando (opcional, aparece ao passar o mouse e no topo da página do artista)
//     trabalhos/       -> fotos dos trabalhos (qualquer nome; ordem pelo nome do arquivo)
//
// Formatos aceitos: .jpg, .jpeg, .png, .webp (HEIC do iPhone não abre no navegador).

const images = require.context('../assets/artistas', true, /\.(jpe?g|png|webp)$/i);

// Informações extras opcionais, pela chave = nome da pasta.
// Ex.: 'Arthur Yoshioka': { instagram: 'arthuryoshioka', estilo: 'Blackwork' }
const artistDetails = {
  'Arthur Yoshioka': { instagram: '', estilo: '' },
  'Biella Viana': { instagram: '', estilo: '' },
  'Gabriel Fernandes': { instagram: '', estilo: '' },
  'Lua Brito': { instagram: '', estilo: '' },
  'Tony Santos': { instagram: '', estilo: '' },
  'Victor Rezende': { instagram: '', estilo: '' },
};

const slugify = (name) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const byFileName = (a, b) => a.localeCompare(b, 'pt-BR', { numeric: true, sensitivity: 'base' });

const buildArtists = () => {
  const map = {};

  images.keys().forEach((key) => {
    // key: "./Nome do Artista/perfil.jpg" ou "./Nome do Artista/trabalhos/foto.jpg"
    const parts = key.replace(/^\.\//, '').split('/');
    if (parts.length < 2) return;

    const name = parts[0];
    const file = parts.slice(1).join('/');
    const src = images(key);
    const url = typeof src === 'string' ? src : src.default;

    if (!map[name]) {
      map[name] = { name, slug: slugify(name), perfil: null, tatuando: null, works: [] };
    }
    const artist = map[name];
    const base = parts[parts.length - 1].replace(/\.[^.]+$/, '').toLowerCase();

    if (parts.length === 2 && base === 'perfil') artist.perfil = url;
    else if (parts.length === 2 && base === 'tatuando') artist.tatuando = url;
    else if (parts[1].toLowerCase() === 'trabalhos') artist.works.push({ file, src: url });
  });

  return Object.values(map)
    .filter((artist) => artist.perfil)
    .map((artist) => ({
      ...artist,
      firstName: artist.name.split(' ')[0],
      works: artist.works.sort((a, b) => byFileName(a.file, b.file)).map((w) => w.src),
      instagram: artistDetails[artist.name]?.instagram || '',
      estilo: artistDetails[artist.name]?.estilo || '',
    }))
    .sort((a, b) => byFileName(a.name, b.name));
};

export const artists = buildArtists();

export const getArtistBySlug = (slug) => artists.find((artist) => artist.slug === slug);
