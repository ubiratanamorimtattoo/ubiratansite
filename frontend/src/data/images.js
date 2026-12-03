// Optimized site images.
//
// Every image lives in src/assets/img in WebP, in up to two sizes, named
//   <name>.<width>w.webp     e.g. mickey.640w.webp and mickey.1280w.webp
// image('mickey') returns { src, srcSet } so the browser downloads only the size
// that fits the screen: spread it on an <img> together with a `sizes` attribute.

const files = require.context('../assets/img', false, /\.\d+w\.webp$/);

const table = {};
files.keys().forEach((key) => {
  const match = key.match(/^\.\/(.+)\.(\d+)w\.webp$/);
  if (!match) return;
  const [, name, width] = match;
  const mod = files(key);
  const url = typeof mod === 'string' ? mod : mod.default;
  if (!table[name]) table[name] = [];
  table[name].push({ width: Number(width), url });
});

const cache = {};

export const image = (name) => {
  if (cache[name]) return cache[name];
  const variants = table[name];
  if (!variants) throw new Error(`Imagem "${name}" não encontrada em src/assets/img`);
  variants.sort((a, b) => a.width - b.width);
  cache[name] = {
    src: variants[variants.length - 1].url,
    srcSet: variants.map((v) => `${v.url} ${v.width}w`).join(', '),
  };
  return cache[name];
};
