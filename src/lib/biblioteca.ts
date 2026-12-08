/**
 * Biblioteca de trabajos — fotos reales de casos de Natural Veneers por tipo de carilla.
 * Para agregar fotos: subirlas a /public/img/biblioteca/<seccion>/ y añadirlas aquí.
 */

export interface LibraryPhoto {
  src: string
  w: number
  h: number
}

export interface LibrarySection {
  id: 'estratificadas' | 'maquilladas' | 'feldespato'
  num: string
  titleEs: string
  titleEn: string
  tagEs: string
  tagEn: string
  descEs: string
  descEn: string
  photos: LibraryPhoto[]
}

export const LIBRARY: LibrarySection[] = [
  {
    id: 'estratificadas',
    num: '01',
    titleEs: 'Carillas Estratificadas',
    titleEn: 'Layered Veneers',
    tagEs: 'Premium',
    tagEn: 'Premium',
    descEs: 'Capas de porcelana aplicadas a mano para mimetizar el esmalte: translucidez, profundidad y naturalidad.',
    descEn: 'Hand-applied porcelain layers that mimic enamel: translucency, depth and a natural look.',
    photos: [
      { src: '/img/biblioteca/estratificadas/01.jpg', w: 2000, h: 1656 },
      { src: '/img/biblioteca/estratificadas/02.jpg', w: 1333, h: 2000 },
      { src: '/img/biblioteca/estratificadas/03.jpg', w: 2000, h: 1716 },
      { src: '/img/biblioteca/estratificadas/04.jpg', w: 2000, h: 1528 },
      { src: '/img/biblioteca/estratificadas/05.jpg', w: 1763, h: 2000 },
      { src: '/img/biblioteca/estratificadas/06.jpg', w: 2000, h: 1920 },
      { src: '/img/biblioteca/estratificadas/07.jpg', w: 1333, h: 2000 },
      { src: '/img/biblioteca/estratificadas/08.jpg', w: 1528, h: 2000 },
      { src: '/img/biblioteca/estratificadas/09.jpg', w: 2000, h: 1333 },
      { src: '/img/biblioteca/estratificadas/10.jpg', w: 1333, h: 2000 },
    ],
  },
  {
    id: 'maquilladas',
    num: '02',
    titleEs: 'Carillas Maquilladas',
    titleEn: 'Stained Veneers',
    tagEs: 'Caracterizadas',
    tagEn: 'Characterized',
    descEs: 'Caracterizadas con maquillaje cerámico en superficie para lograr color, profundidad y naturalidad.',
    descEn: 'Characterized with surface ceramic stains to achieve color, depth and a natural look.',
    photos: [
      { src: '/img/biblioteca/maquilladas/01.jpg', w: 2000, h: 1528 },
      { src: '/img/biblioteca/maquilladas/02.jpg', w: 2000, h: 1470 },
      { src: '/img/biblioteca/maquilladas/03.jpg', w: 1609, h: 2000 },
      { src: '/img/biblioteca/maquilladas/04.jpg', w: 1333, h: 2000 },
      { src: '/img/biblioteca/maquilladas/05.jpg', w: 1364, h: 2000 },
      { src: '/img/biblioteca/maquilladas/06.jpg', w: 2000, h: 1600 },
      { src: '/img/biblioteca/maquilladas/07.jpg', w: 1540, h: 2000 },
      { src: '/img/biblioteca/maquilladas/08.jpg', w: 1811, h: 2000 },
      { src: '/img/biblioteca/maquilladas/09.jpg', w: 1479, h: 2000 },
      { src: '/img/biblioteca/maquilladas/10.jpg', w: 2000, h: 1333 },
      { src: '/img/biblioteca/maquilladas/11.jpg', w: 2000, h: 1977 },
    ],
  },
  {
    id: 'feldespato',
    num: '03',
    titleEs: 'Feldespato Puro',
    titleEn: 'Pure Feldspar',
    tagEs: 'Ultra-fino',
    tagEn: 'Ultra-thin',
    descEs: 'La porcelana más cercana al diente natural. Ultra-finas, hasta 0.3 mm de grosor.',
    descEn: 'The porcelain closest to the natural tooth. Ultra-thin, down to 0.3 mm thickness.',
    photos: [
      { src: '/img/biblioteca/feldespato/01.jpg', w: 1080, h: 732 },
      { src: '/img/biblioteca/feldespato/02.jpg', w: 1080, h: 1920 },
      { src: '/img/biblioteca/feldespato/03.jpg', w: 1333, h: 2000 },
    ],
  },
]
