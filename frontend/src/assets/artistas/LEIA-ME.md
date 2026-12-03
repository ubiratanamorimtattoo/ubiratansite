# Fotos dos artistas

Cada pasta aqui é um artista. O nome da pasta é o nome que aparece no site.

```
Nome do Artista/
  perfil.jpg      foto do rosto (obrigatória)
  tatuando.jpg    foto tatuando (opcional)
  trabalhos/      fotos dos trabalhos, com qualquer nome
```

- **Novo artista:** crie uma pasta com o nome dele e coloque o `perfil.jpg` dentro.
- **Trabalhos:** coloque as fotos em `trabalhos/`. Elas aparecem em ordem pelo nome do arquivo (`01.jpg`, `02.jpg`, ...).
- **Foto tatuando:** salve como `tatuando.jpg` na pasta do artista. Ela aparece quando passam o mouse no card e no topo da página dele.
- Use `.jpg`, `.png` ou `.webp`. Fotos `.HEIC` do iPhone não abrem no navegador.
- Fotos de celular costumam ter 2 a 5 MB. Reduza para uns 1200 px no lado maior antes de colocar aqui, para o site carregar rápido.
- Instagram e estilo de cada artista ficam em `src/data/artists.js`, no `artistDetails`.
