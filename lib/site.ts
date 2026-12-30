export const SITE = {
  name: 'Adonis Fashion',
  wordmark: 'ADONIS',
  /**
   * Drop your original uploaded logo at /public/logo.png
   * and set this to '/logo.png' — the SVG wordmark will be replaced automatically.
   */
  logoSrc: '/adonis-fashion-logo.png',

  tagline: 'Raichur’s destination for premium fashion.',

  whatsapp: {
    number: '919448975236',
    base: 'https://wa.me/919448975236',
    defaultMessage:
      'Hi Adonis Fashion! I came from your website and I’d like to know more about your collection and the current offers.',
  },

  instagram: {
    handle: '@adonisfashion.raichur',
    url: 'https://www.instagram.com/adonisfashion.raichur/',
  },

  address: {
    line1: 'Beside Bank of Maharashtra',
    line2: 'Gandhi Chowk',
    city: 'Raichur',
    pin: '584101',
    state: 'Karnataka',
    country: 'India',
    full: 'Beside Bank of Maharashtra, Gandhi Chowk, Raichur – 584101, Karnataka, India',
  },

  offer: 'UP TO 40% OFF',

  brands: [
    { name: "Levi's", note: 'Denim & Everyday Essentials', img: '/brand-levis.jpg', logo: '/logo-levis.webp', mark: "LEVI'S" },
    { name: 'U.S. Polo Assn.', note: 'Sportswear & Timeless Classics', img: '/look-uspa-01.jpg', logo: '/logo-uspa.webp', mark: 'U.S. POLO ASSN.' },
    { name: 'Rare Rabbit', note: 'Contemporary Menswear', img: '/brand-rare-rabbit.webp', logo: null, mark: 'RARE RABBIT' },
  ] as const,
}

export const IMG = {
  hero: '/look-uspa-02.jpg',
  lookbook: [
    '/look-levis-01.jpg',
    '/look-rare-01.jpg',
    '/look-uspa-03.jpg',
    '/look-levis-02.jpg',
    '/look-rare-02.webp',
    '/look-rare-03.jpg',
    '/look-levis-03.jpg',
    '/look-uspa-04.jpg',
    '/look-rare-04.webp',
  ],
}

export const waLink = (message?: string) =>
  `${SITE.whatsapp.base}?text=${encodeURIComponent(message ?? SITE.whatsapp.defaultMessage)}`

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  'Adonis Fashion, Gandhi Chowk, Raichur, Karnataka 584101'
)}&output=embed`

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  SITE.address.full
)}`
