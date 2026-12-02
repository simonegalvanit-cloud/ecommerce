// ── Hierarchical catalog ──────────────────────────────────────────────────────

export interface MainCat {
  key: string
  label: string
  desc: string
  comingSoon?: boolean
}

export interface SubCat {
  key: string
  label: string
  mainCat: string
}

export interface CatalogItem {
  key: string
  name: string
  mainCat: string
  subCat: string
}

export const MAIN_CATS: MainCat[] = [
  { key: 'shopper', label: 'Shopper', desc: 'Shopper in carta personalizzabili: neutro, fantasia, colorati, lusso, take away, e-commerce e portabottiglie.' },
  { key: 'scatole', label: 'Scatole', desc: 'Scatole portabottiglia in kraft, onda e goffrate, cesti e scatole regalo su misura.' },
]

export const SHOPPER_SUBCATS: SubCat[] = [
  { key: 'neutro',         label: 'Neutro',         mainCat: 'shopper' },
  { key: 'fantasia',       label: 'Fantasia',        mainCat: 'shopper' },
  { key: 'colorati',       label: 'Colorati',        mainCat: 'shopper' },
  { key: 'colorati-elite', label: 'Colorati Elite',  mainCat: 'shopper' },
  { key: 'manuali-lusso',  label: 'Manuali Lusso',   mainCat: 'shopper' },
  { key: 'take-away',      label: 'Take Away',       mainCat: 'shopper' },
  { key: 'ecommerce',      label: 'E-Commerce',      mainCat: 'shopper' },
  { key: 'portabottiglie', label: 'Portabottiglie',  mainCat: 'shopper' },
]

export const SCATOLE_SUBCATS: SubCat[] = [
  { key: 'portabottiglia-kraft',    label: 'Portabottiglia Kraft',    mainCat: 'scatole' },
  { key: 'portabottiglia-onda',     label: 'Portabottiglia Onda',     mainCat: 'scatole' },
  { key: 'portabottiglia-goffrate', label: 'Portabottiglia Goffrate', mainCat: 'scatole' },
  { key: 'cesti-regalo',            label: 'Scatole e Cesti Regalo',  mainCat: 'scatole' },
]

export const CATALOG_ITEMS: CatalogItem[] = [
  // ── NEUTRO ──────────────────────────────────────────────────────────────
  { key: 'neutro-maniglia-piatta',         name: 'Maniglia Piatta',         mainCat: 'shopper', subCat: 'neutro' },
  { key: 'neutro-maniglia-ritorta',        name: 'Maniglia Ritorta',        mainCat: 'shopper', subCat: 'neutro' },
  { key: 'neutro-maniglia-ritorta-neutro', name: 'Maniglia Ritorta Neutro', mainCat: 'shopper', subCat: 'neutro' },
  { key: 'neutro-j-fold',                  name: 'J-Fold',                  mainCat: 'shopper', subCat: 'neutro' },
  // ── FANTASIA ────────────────────────────────────────────────────────────
  { key: 'fantasia-duo-italy',   name: 'Maniglia Ritorta Duo Italy',     mainCat: 'shopper', subCat: 'fantasia' },
  { key: 'fantasia-argento-oro', name: 'Maniglia Ritorta Argento & Oro', mainCat: 'shopper', subCat: 'fantasia' },
  // ── COLORATI ────────────────────────────────────────────────────────────
  { key: 'colorati-pastello', name: 'Maniglia Ritorta Colorati Pastello', mainCat: 'shopper', subCat: 'colorati' },
  { key: 'colorati-sealing',  name: 'Maniglia Ritorta Colorati Sealing',  mainCat: 'shopper', subCat: 'colorati' },
  { key: 'colorati-j-fold',   name: 'J-Fold Colorati',                   mainCat: 'shopper', subCat: 'colorati' },
  // ── COLORATI ELITE ──────────────────────────────────────────────────────
  { key: 'elite-j-fold-bronzo-platino', name: 'J-Fold Bronzo & Platino', mainCat: 'shopper', subCat: 'colorati-elite' },
  { key: 'elite-j-fold-bicolor',        name: 'J-Fold Bicolor',          mainCat: 'shopper', subCat: 'colorati-elite' },
  // ── MANUALI LUSSO ───────────────────────────────────────────────────────
  { key: 'lusso-natural',             name: 'Shopper Lusso Natural',             mainCat: 'shopper', subCat: 'manuali-lusso' },
  { key: 'lusso-monopatinato-opaco',  name: 'Shopper Lusso Monopatinato Opaco',  mainCat: 'shopper', subCat: 'manuali-lusso' },
  { key: 'lusso-monopatinato-lucido', name: 'Shopper Lusso Monopatinato Lucido', mainCat: 'shopper', subCat: 'manuali-lusso' },
  // ── TAKE AWAY ───────────────────────────────────────────────────────────
  { key: 'ta-maniglia-piatta',          name: 'Maniglia Piatta',                 mainCat: 'shopper', subCat: 'take-away' },
  { key: 'ta-maniglia-piatta-colorati', name: 'Maniglia Piatta Colorati',        mainCat: 'shopper', subCat: 'take-away' },
  { key: 'ta-flat-maxi-bags',           name: 'Flat Maxi / Flat Maxi Plus Bags', mainCat: 'shopper', subCat: 'take-away' },
  { key: 'ta-maniglia-ritorta',         name: 'Maniglia Ritorta',                mainCat: 'shopper', subCat: 'take-away' },
  { key: 'ta-surf-bags',                name: 'Surf Large / X-Large Bags',       mainCat: 'shopper', subCat: 'take-away' },
  { key: 'ta-food-delivery-kraft',      name: 'Shopper Food Delivery Kraft',     mainCat: 'shopper', subCat: 'take-away' },
  // ── E-COMMERCE ──────────────────────────────────────────────────────────
  { key: 'ec-light',             name: 'E-Commerce Light',             mainCat: 'shopper', subCat: 'ecommerce' },
  { key: 'ec-premium-envelopes', name: 'Premium E-Commerce Envelopes', mainCat: 'shopper', subCat: 'ecommerce' },
  { key: 'ec-basic-envelopes',   name: 'Basic E-Commerce Envelopes',   mainCat: 'shopper', subCat: 'ecommerce' },
  // ── PORTABOTTIGLIE ──────────────────────────────────────────────────────
  { key: 'pb-sealing-120g',         name: 'Buste in Carta Sealing 120g',        mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-finestra-pvc',         name: 'Sacchetti con Finestra in PVC',      mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-sacchetti-lusso',      name: 'Sacchetti Lusso',                    mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-sacchetti-lusso-nero', name: 'Sacchetti Lusso Nero',               mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-kraft-liscio',         name: 'Buste in Carta Kraft Liscio',        mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-kraft-lusso',          name: 'Buste Carta Kraft Lusso',            mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-lusso-lucida',         name: 'Buste Lusso Plastificazione Lucida', mainCat: 'shopper', subCat: 'portabottiglie' },
  { key: 'pb-lusso-opaca',          name: 'Buste Lusso Plastificazione Opaca',  mainCat: 'shopper', subCat: 'portabottiglie' },
  // ── SCATOLE PORTABOTTIGLIA KRAFT ────────────────────────────────────────
  { key: 'pbk-1bott',      name: '1 Bott. Kraft Avana Liscio',           mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  { key: 'pbk-2bott',      name: '2 Bott. Kraft Avana Liscio',           mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  { key: 'pbk-3bott',      name: '3 Bott. Kraft Avana Liscio',           mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  { key: 'pbk-champagne',  name: 'Champagne 1 Bott. Kraft Avana Liscio', mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  { key: 'pbk-magnum',     name: 'Magnum 1 Bott. Kraft Avana Liscio',    mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  { key: 'pbk-cantinetta', name: 'Cantinetta',                           mainCat: 'scatole', subCat: 'portabottiglia-kraft' },
  // ── SCATOLE PORTABOTTIGLIA ONDA ─────────────────────────────────────────
  { key: 'pbo-1bott', name: '1 Bott. Onda', mainCat: 'scatole', subCat: 'portabottiglia-onda' },
  { key: 'pbo-2bott', name: '2 Bott. Onda', mainCat: 'scatole', subCat: 'portabottiglia-onda' },
  { key: 'pbo-3bott', name: '3 Bott. Onda', mainCat: 'scatole', subCat: 'portabottiglia-onda' },
  // ── SCATOLE PORTABOTTIGLIA GOFFRATE ─────────────────────────────────────
  { key: 'pbg-1bott',      name: '1 Bott. Seta Nero',           mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-2bott',      name: '2 Bott. Seta Nero',           mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-3bott',      name: '3 Bott. Seta Nero',           mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-bordolese',  name: '1 Bott. Seta Nero Bordolese', mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-champagne',  name: '1 Bott. Seta Nero Champagne', mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-magnum',     name: '1 Bott. Seta Nero Magnum',    mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-cantinetta', name: 'Cantinetta',                  mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-gift-1bott', name: 'Gift 1 Bott. Seta Nero',      mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-gift-2bott', name: 'Gift 2 Bott. Seta Nero',      mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  { key: 'pbg-gift-3bott', name: 'Gift 3 Bott. Seta Nero',      mainCat: 'scatole', subCat: 'portabottiglia-goffrate' },
  // ── SCATOLE E CESTI REGALO ──────────────────────────────────────────────
  { key: 'sr-segreto-cordini', name: 'Segreto con Cordini Kraft Avana Liscio',  mainCat: 'scatole', subCat: 'cesti-regalo' },
  { key: 'sr-portapanettone',  name: 'Portapanettone + Bott. Kraft Avana',      mainCat: 'scatole', subCat: 'cesti-regalo' },
  { key: 'sr-segreto-kraft',   name: 'Segreto Kraft Avana Liscio',              mainCat: 'scatole', subCat: 'cesti-regalo' },
  { key: 'sr-cesto-incastro',  name: 'Cesto a Incastro c/Maniglie Onda Avana',  mainCat: 'scatole', subCat: 'cesti-regalo' },
]

// ── Product specs (configurable products) ────────────────────────────────────

export interface SpecSize {
  format: string   // e.g. "18+8×24"
  weightGr: number
  moq: number
  /** If set, only these color keys are available for this size. */
  availableColors?: string[]
}

export interface SpecColor {
  key: string
  label: string
  hex: string
  ref?: string
  /** Product photo for this specific color variant */
  image?: string
}

export interface FoilColor {
  key: string
  label: string
  hex: string
}

export interface ProductSpec {
  productKey: string
  name: string
  subtitle: string
  sizes: SpecSize[]
  colors: SpecColor[]
  foilColors: FoilColor[]
  /** If set, only these print modes are offered. Default: all three. */
  printModes?: ('none' | 'digital' | 'hot-foil')[]
  /** Path relative to /public, e.g. '/products/maniglia-piatta.png' */
  image?: string
}

export const PRODUCT_SPECS: ProductSpec[] = [
  {
    productKey: 'pb-kraft-lusso',
    name: 'Buste Carta Kraft Lusso',
    subtitle: 'Con manici cotone in tinta · Ideali per birre e distillati',
    sizes: [
      { format: '1 bott. nero 12×10×30',  weightGr: 170, moq: 100, availableColors: ['nero']        },
      { format: '1 bott. avana 12×10×30', weightGr: 130, moq: 100, availableColors: ['avana-kraft'] },
    ],
    colors: [
      { key: 'avana-kraft', label: 'Avana Kraft', hex: '#C4956A' },
      { key: 'nero',        label: 'Nero',        hex: '#1C1C1C' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-lusso-lucida',
    name: 'Buste Lusso Plastificazione Lucida',
    subtitle: 'Con manici cotone in tinta',
    sizes: [
      { format: '1 bott. 12×10×41', weightGr: 210, moq: 100 },
    ],
    colors: [
      { key: 'bianco', label: 'Bianco', hex: '#FFFFFF' },
      { key: 'nero',   label: 'Nero',   hex: '#1C1C1C' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-lusso-opaca',
    name: 'Buste Lusso Plastificazione Opaca',
    subtitle: 'Con manici cotone in tinta',
    sizes: [
      { format: '1 bott. 10×9×39',  weightGr: 210, moq: 150 },
      { format: '2 bott. 17,5×9×39', weightGr: 210, moq: 70  },
    ],
    colors: [
      { key: 'bianco', label: 'Bianco', hex: '#FFFFFF' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-kraft-liscio',
    name: 'Buste in Carta Kraft Liscio',
    subtitle: 'Con rinforzi e manico a fagiolo',
    sizes: [
      { format: '1 bott. 11×9×42',              weightGr: 210, moq: 100 },
      { format: '2 bott. 18×9×42',              weightGr: 210, moq: 100 },
      { format: '1 bott. orizz./barattoli 35×10×18', weightGr: 210, moq: 50  },
    ],
    colors: [
      { key: 'carta-kraft', label: 'Carta Kraft', hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-finestra-pvc',
    name: 'Sacchetti con Finestra in PVC',
    subtitle: 'Carta kraft avana',
    sizes: [
      { format: '1 bott. 7,2×6,8×31',   weightGr: 210, moq: 100 },
      { format: '1 bott. 9×8,5×37',     weightGr: 210, moq: 100 },
      { format: '2 bott. 17,5×8,5×37',  weightGr: 210, moq: 100 },
    ],
    colors: [
      { key: 'avana-kraft', label: 'Avana Kraft', hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-sacchetti-lusso',
    name: 'Sacchetti Lusso',
    subtitle: 'Carta uso mano naturale · Fondo avana liscio',
    sizes: [
      { format: '1 bott. 10×9×39',              weightGr: 210, moq: 150 },
      { format: '2 bott. 17,5×9×39',            weightGr: 210, moq: 70  },
      { format: '1 bott. Magnum 11,5×11,5×42',  weightGr: 210, moq: 100 },
      { format: '1 bott. kraft avana 7,2×6,8×31', weightGr: 210, moq: 100 },
    ],
    colors: [
      { key: 'avana-kraft', label: 'Avana Kraft', hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-sacchetti-lusso-nero',
    name: 'Sacchetti Lusso Nero',
    subtitle: 'Carta uso mano naturale · Fondo pieno colore nero',
    sizes: [
      { format: '1 bott. 10×9×39',             weightGr: 210, moq: 150 },
      { format: '2 bott. 17,5×9×39',           weightGr: 210, moq: 70  },
      { format: '1 bott. Magnum 11,5×11,5×42', weightGr: 210, moq: 100 },
    ],
    colors: [
      { key: 'nero', label: 'Nero', hex: '#1C1C1C' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'pb-sealing-120g',
    name: 'Buste in Carta Sealing 120gr',
    subtitle: 'Stampa fondo pieno · Maniglia ritorta in carta',
    sizes: [
      {
        format: '1 bott. 14+8,5×39,5', weightGr: 110, moq: 250,
        availableColors: ['nero', 'cipria', 'rosso', 'verde-scuro', 'blu-notte', 'bordeaux', 'marrone'],
      },
      {
        format: '2 bott. 18+8×40', weightGr: 120, moq: 300,
        availableColors: ['bordeaux', 'avana-kraft-sealing'],
      },
      {
        format: '1 bott. automatica 14×8,5×38', weightGr: 120, moq: 300,
        availableColors: ['avana-erba'],
      },
    ],
    colors: [
      { key: 'nero',              label: 'Nero',              hex: '#1C1C1C', ref: '143' },
      { key: 'cipria',            label: 'Cipria',            hex: '#E8CCBA', ref: '296' },
      { key: 'rosso',             label: 'Rosso',             hex: '#C0392B', ref: '144' },
      { key: 'verde-scuro',       label: 'Verde Scuro',       hex: '#1B5E20', ref: '160' },
      { key: 'blu-notte',         label: 'Blu Notte',         hex: '#1A237E', ref: '145' },
      { key: 'bordeaux',          label: 'Bordeaux',          hex: '#7B1C2A', ref: '146' },
      { key: 'marrone',           label: 'Marrone',           hex: '#6B3A2A', ref: '295' },
      { key: 'avana-kraft-sealing', label: 'Avana Kraft/Sealing', hex: '#C4956A' },
      { key: 'avana-erba',        label: 'Avana Carta Erba',  hex: '#B8A878' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ec-light',
    name: 'E-Commerce Light',
    subtitle: 'Carta avana · Vernice impermeabile · 2 bande adesive · Apertura facilitata',
    sizes: [
      { format: '30+06×40+8', weightGr: 100, moq: 400 },
      { format: '45+06×50+8', weightGr: 100, moq: 250 },
    ],
    colors: [
      { key: 'avana', label: 'Avana', hex: '#C4956A' },
    ],
    foilColors: [],
    printModes: ['none', 'digital'],
  },
  {
    productKey: 'ec-premium-envelopes',
    name: 'Premium E-Commerce Envelopes',
    subtitle: 'Carta duplex avana · 2 bande adesive · Apertura facilitata',
    sizes: [
      { format: '26×08×35+8', weightGr: 135, moq: 200 },
      { format: '34×08×41+8', weightGr: 135, moq: 200 },
    ],
    colors: [
      { key: 'avana', label: 'Avana', hex: '#C4956A' },
    ],
    foilColors: [],
    printModes: ['none', 'digital'],
  },
  {
    productKey: 'ec-basic-envelopes',
    name: 'Basic E-Commerce Envelopes',
    subtitle: 'Carta duplex avana · 2 bande adesive · Apertura facilitata',
    sizes: [
      { format: '26×08×35+8', weightGr: 110, moq: 200 },
      { format: '34×08×41+8', weightGr: 110, moq: 200 },
    ],
    colors: [
      { key: 'avana', label: 'Avana', hex: '#C4956A' },
    ],
    foilColors: [],
    printModes: ['none', 'digital'],
  },
  {
    productKey: 'ta-surf-bags',
    name: 'Surf Large / X-Large Bags',
    subtitle: 'Shopper fondo largo · Bordo risvoltato',
    sizes: [
      { format: '25×15×24', weightGr: 110, moq: 195 },
      { format: '35×22×32', weightGr: 110, moq: 120 },
    ],
    colors: [
      { key: 'bianco-kraft', label: 'Bianco Kraft',   hex: '#FFFFFF'  },
      { key: 'avana-biokraft', label: 'Avana BioKraft', hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ta-food-delivery-kraft',
    name: 'Shopper Food Delivery Kraft',
    subtitle: 'Carta kraft · Cordino in cotone in tinta',
    sizes: [
      { format: '35+28×31 avana',  weightGr: 170, moq: 100, availableColors: ['avana']  },
      { format: '23+24×34 avana',  weightGr: 170, moq: 80,  availableColors: ['avana']  },
      { format: '27+16×31 avana',  weightGr: 170, moq: 100, availableColors: ['avana']  },
      { format: '35+28×31 bianco', weightGr: 180, moq: 100, availableColors: ['bianco'] },
      { format: '23+24×34 bianco', weightGr: 180, moq: 100, availableColors: ['bianco'] },
      { format: '27+16×31 bianco', weightGr: 180, moq: 100, availableColors: ['bianco'] },
    ],
    colors: [
      { key: 'bianco', label: 'Bianco', hex: '#FFFFFF' },
      { key: 'avana',  label: 'Avana',  hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ta-flat-maxi-bags',
    name: 'Flat Maxi / Flat Maxi Plus Bags',
    subtitle: 'Shopper fondo largo · Maniglia piattina · Avana kraft',
    sizes: [
      { format: '36×32×36', weightGr: 120, moq: 150 },
      { format: '40×35×35', weightGr: 120, moq: 100 },
    ],
    colors: [
      { key: 'avana-kraft', label: 'Avana Kraft', hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ta-maniglia-ritorta',
    name: 'Shopper Take Away Maniglia Ritorta',
    subtitle: 'Carta bianca e avana',
    sizes: [
      { format: '27+17×29', weightGr: 100, moq: 250 },
      { format: '36+22×33', weightGr: 100, moq: 150 },
      { format: '35+35×40', weightGr: 120, moq: 150 },
    ],
    colors: [
      { key: 'bianca', label: 'Bianca', hex: '#FFFFFF', ref: '233' },
      { key: 'avana',  label: 'Avana',  hex: '#C4956A', ref: '232' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ta-maniglia-piatta',
    name: 'Shopper Take Away Maniglia Piatta',
    subtitle: 'Carta bianca e avana',
    sizes: [
      { format: '27+17×29', weightGr: 90, moq: 300 },
      { format: '32+17×29', weightGr: 90, moq: 300 },
      { format: '32+22×34', weightGr: 90, moq: 250 },
      { format: '35+25×27', weightGr: 90, moq: 250 },
    ],
    colors: [
      { key: 'bianca', label: 'Bianca', hex: '#FFFFFF', ref: '216' },
      { key: 'avana',  label: 'Avana',  hex: '#C4956A', ref: '215' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'ta-maniglia-piatta-colorati',
    name: 'Shopper Take Away Maniglia Piatta Colorati',
    subtitle: 'Carta bianca · Rosso e nero · Maniglia colorata',
    sizes: [
      { format: '27+17×29', weightGr: 90, moq: 300 },
      { format: '32+22×34', weightGr: 90, moq: 250 },
      { format: '35+25×27', weightGr: 90, moq: 250 },
    ],
    colors: [
      { key: 'rosso', label: 'Rosso', hex: '#C0392B', ref: '285' },
      { key: 'nero',  label: 'Nero',  hex: '#1C1C1C', ref: '276' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'lusso-monopatinato-lucido',
    name: 'Shopper Lusso Monopatinato Lucido',
    subtitle: 'Bordo risvoltato · Plastificazione lucida · Maniglia di cotone in tinta',
    sizes: [
      { format: '11+11×40', weightGr: 190, moq: 100, availableColors: ['bianco', 'rosso', 'nero'] },
      { format: '16+08×24', weightGr: 190, moq: 100, availableColors: ['bianco', 'rosso', 'nero'] },
      { format: '24+10×32', weightGr: 190, moq: 100, availableColors: ['bianco', 'rosso', 'nero'] },
      { format: '32+10×27', weightGr: 190, moq: 100 },
      { format: '42+13×36', weightGr: 190, moq: 100 },
      { format: '54+13×45', weightGr: 190, moq: 100 },
    ],
    colors: [
      { key: 'bianco',  label: 'Bianco',  hex: '#FFFFFF' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'tortora', label: 'Tortora', hex: '#B8A898' },
      { key: 'rosso',   label: 'Rosso',   hex: '#D32F2F' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'lusso-monopatinato-opaco',
    name: 'Shopper Lusso Monopatinato Opaco',
    subtitle: 'Bordo risvoltato · Plastificazione opaca · Maniglia di cotone in tinta',
    sizes: [
      { format: '16+08×24', weightGr: 190, moq: 100, availableColors: ['nero', 'marrone'] },
      { format: '24+10×32', weightGr: 190, moq: 100, availableColors: ['nero', 'marrone'] },
      { format: '32+10×27', weightGr: 190, moq: 100 },
      { format: '42+13×36', weightGr: 190, moq: 100 },
      { format: '54+13×45', weightGr: 190, moq: 100 },
      { format: '60+15×50', weightGr: 190, moq: 100, availableColors: ['nero'] },
      { format: '60+20×50', weightGr: 190, moq: 100, availableColors: ['nero'] },
    ],
    colors: [
      { key: 'bianco',  label: 'Bianco',  hex: '#FFFFFF'  },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C'  },
      { key: 'giallo',  label: 'Giallo',  hex: '#F5D000'  },
      { key: 'arancio', label: 'Arancio', hex: '#E8521A'  },
      { key: 'marrone', label: 'Marrone', hex: '#6B3A2A'  },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'lusso-natural',
    name: 'Shopper Lusso Natural',
    subtitle: 'Bordo risvoltato · Carta bianca fondo pieno · Maniglia in tinta',
    sizes: [
      { format: '11+11×40',  weightGr: 186, moq: 100, availableColors: ['bianco'] },
      { format: '16+08×24',  weightGr: 186, moq: 100, availableColors: ['bianco', 'avana'] },
      { format: '24+10×32',  weightGr: 186, moq: 100 },
      { format: '32+10×27',  weightGr: 186, moq: 100 },
      { format: '42+13×36',  weightGr: 186, moq: 100 },
      { format: '54+13×45',  weightGr: 186, moq: 100 },
      { format: '60+15×50',  weightGr: 186, moq: 100, availableColors: ['nero'] },
      { format: '70+30×60',  weightGr: 186, moq: 50,  availableColors: ['nero'] },
    ],
    colors: [
      { key: 'bianco', label: 'Bianco', hex: '#FFFFFF' },
      { key: 'nero',   label: 'Nero',   hex: '#1C1C1C' },
      { key: 'avana',  label: 'Avana',  hex: '#C4956A' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'elite-j-fold-bronzo-platino',
    name: 'J-Fold Bronzo & Platino',
    subtitle: 'Bordo risvoltato · Carta bianca fondo pieno · Maniglia di cotone colorata',
    sizes: [
      { format: '19+9×25+6',  weightGr: 100, moq: 250 },
      { format: '22+10×27+6', weightGr: 100, moq: 200 },
      { format: '27+12×31+6', weightGr: 110, moq: 150 },
      { format: '35+13×31+6', weightGr: 110, moq: 150 },
      { format: '45+15×33+6', weightGr: 120, moq: 150 },
      { format: '54+16×43+6', weightGr: 130, moq: 100 },
    ],
    colors: [
      { key: 'bronzo',  label: 'Bronzo',  hex: '#B87333', ref: '104' },
      { key: 'platino', label: 'Platino', hex: '#B8B8A8', ref: '236' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'elite-j-fold-bicolor',
    name: 'J-Fold Bicolor',
    subtitle: 'Bordo risvoltato · Carta bianca bicolor · Maniglia di carta colorata',
    sizes: [
      { format: '22+10×27+6', weightGr: 100, moq: 200 },
      { format: '35+13×31+6', weightGr: 110, moq: 150 },
      { format: '45+15×33+6', weightGr: 120, moq: 150 },
      { format: '54+16×43+6', weightGr: 130, moq: 125 },
    ],
    colors: [
      { key: 'nocciola', label: 'Nocciola / Beige', hex: '#C8A882', ref: '108' },
      { key: 'grigio',   label: 'Grigio / Nero',    hex: '#7A7A7A', ref: '141' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'colorati-j-fold',
    name: 'Shopper J-Fold Colorati',
    subtitle: 'Bordo risvoltato · Carta bianca fondo pieno · Maniglia di cotone',
    sizes: [
      { format: '19+9×25+6',  weightGr: 100, moq: 250 },
      { format: '22+10×27+6', weightGr: 100, moq: 200 },
      { format: '27+12×31+6', weightGr: 110, moq: 150 },
      { format: '35+13×31+6', weightGr: 110, moq: 150 },
      { format: '45+15×33+6', weightGr: 120, moq: 150 },
      { format: '54+16×43+6', weightGr: 130, moq: 100 },
    ],
    colors: [
      { key: 'rosso', label: 'Rosso', hex: '#D32F2F', ref: '106' },
      { key: 'blu',   label: 'Blu',   hex: '#1A3A6B', ref: '140' },
      { key: 'caffe', label: 'Caffè', hex: '#6D4C41', ref: '107' },
      { key: 'nero',  label: 'Nero',  hex: '#1C1C1C', ref: '105' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'colorati-sealing',
    name: 'Shopper Maniglia Ritorta Colorati Sealing',
    subtitle: 'Carta sealing avana · Fondo pieno · Maniglia colorata',
    sizes: [
      { format: '14+8,5×21,5', weightGr: 100, moq: 400 },
      { format: '18+8×24',     weightGr: 100, moq: 250 },
      { format: '22+10×29',    weightGr: 100, moq: 250 },
      { format: '27+12×37',    weightGr: 100, moq: 250 },
      { format: '36+12×41',    weightGr: 100, moq: 150 },
      { format: '45+15×49',    weightGr: 110, moq: 200 },
      { format: '55+15×49',    weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'verde-scuro', label: 'Verde Scuro', hex: '#1B5E20', ref: '40' },
      { key: 'bordeaux',    label: 'Bordeaux',    hex: '#7B1C2A', ref: '41' },
      { key: 'blu-notte',   label: 'Blu Notte',   hex: '#1A237E', ref: '51' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'colorati-pastello',
    name: 'Shopper Maniglia Ritorta Colorati Pastello',
    subtitle: 'Carta bianca · Fondo pieno · Maniglia colorata',
    sizes: [
      { format: '14+8,5×21,5', weightGr: 100, moq: 400 },
      { format: '18+8×24',     weightGr: 100, moq: 250 },
      { format: '22+10×29',    weightGr: 100, moq: 250 },
      { format: '27+12×37',    weightGr: 100, moq: 250 },
      { format: '36+12×41',    weightGr: 100, moq: 200 },
      { format: '45+15×49',    weightGr: 110, moq: 200 },
      { format: '55+15×49',    weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'crema',          label: 'Crema',         hex: '#F0E68C', ref: '39'  },
      { key: 'turchese',       label: 'Turchese',      hex: '#5BC8D5', ref: '187' },
      { key: 'rosa',           label: 'Rosa',          hex: '#F4A7B9', ref: '210' },
      { key: 'arancio',        label: 'Arancio',       hex: '#E8521A', ref: '138' },
      { key: 'verde-chiaro',   label: 'Verde Chiaro',  hex: '#7BC243', ref: '139' },
      { key: 'giallo',         label: 'Giallo',        hex: '#F5D000', ref: '137' },
      { key: 'viola',          label: 'Viola',         hex: '#6B2D8B', ref: '159' },
      { key: 'blu-elettrico',  label: 'Blu Elettrico', hex: '#1E3FAE', ref: '188' },
      { key: 'fucsia',         label: 'Fucsia',        hex: '#E91E8C', ref: '50'  },
      { key: 'marrone',        label: 'Marrone',       hex: '#6B3A2A', ref: '60'  },
      { key: 'avorio',         label: 'Avorio',        hex: '#F5F0DC', ref: '103' },
      { key: 'nero',           label: 'Nero',          hex: '#1C1C1C', ref: '61'  },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'fantasia-argento-oro',
    name: 'Shopper Maniglia Ritorta Argento e Oro',
    subtitle: 'Carta bianca · Maniglia colorata',
    sizes: [
      { format: '14+8,5×21,5', weightGr: 100, moq: 400 },
      { format: '18+8×24',     weightGr: 100, moq: 250 },
      { format: '22+10×29',    weightGr: 100, moq: 250 },
      { format: '27+12×37',    weightGr: 100, moq: 250 },
      { format: '36+12×41',    weightGr: 100, moq: 200 },
      { format: '45+15×49',    weightGr: 110, moq: 200 },
      { format: '55+15×49',    weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'argento', label: 'Argento', hex: '#A8A9AD', ref: '123' },
      { key: 'oro',     label: 'Oro',     hex: '#C9A227', ref: '122' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'fantasia-duo-italy',
    name: 'Shopper Maniglia Ritorta Duo Italy',
    subtitle: 'Carta bianca · Stampa nero e grigio',
    sizes: [
      { format: '24+11×21', weightGr: 100, moq: 250 },
      { format: '32+13×28', weightGr: 100, moq: 250 },
      { format: '40+12×31', weightGr: 100, moq: 200 },
      { format: '55+15×39', weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'bianca-nero', label: 'Bianca / Nero',   hex: '#1C1C1C', ref: '251' },
      { key: 'grigio',      label: 'Bianca / Grigio', hex: '#9E9E9E', ref: '252' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
    printModes: ['none', 'hot-foil'],
  },
  {
    productKey: 'neutro-maniglia-ritorta',
    name: 'Shopper Maniglia Ritorta',
    subtitle: 'Carta avana, bianca e sealing avana',
    sizes: [
      { format: '14+8,5×21',    weightGr: 100, moq: 400 },
      { format: '14+8,5×39,5',  weightGr: 110, moq: 250 },
      { format: '18+8×24',      weightGr: 100, moq: 250 },
      { format: '22+10×29',     weightGr: 100, moq: 250 },
      { format: '27+12×37',     weightGr: 100, moq: 200 },
      { format: '32+13×41',     weightGr: 100, moq: 200 },
      { format: '36+12×41',     weightGr: 100, moq: 150 },
      { format: '45+15×49',     weightGr: 110, moq: 200 },
      { format: '55+15×49',     weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'avana',         label: 'Avana',        hex: '#C4956A', ref: '34' },
      { key: 'bianca',        label: 'Bianca',        hex: '#FFFFFF', ref: '35' },
      { key: 'sealing-avana', label: 'Sealing Avana', hex: '#D4AA82', ref: '36' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'neutro-maniglia-ritorta-neutro',
    name: 'Shopper Maniglia Ritorta Italy',
    subtitle: 'Carta avana e bianca',
    sizes: [
      { format: '24+11×21', weightGr: 100, moq: 250 },
      { format: '24+11×31', weightGr: 100, moq: 300 },
      { format: '32+13×28', weightGr: 100, moq: 250 },
      { format: '40+12×31', weightGr: 100, moq: 200 },
      { format: '42+13×37', weightGr: 100, moq: 200 },
      { format: '55+15×39', weightGr: 110, moq: 150 },
    ],
    colors: [
      { key: 'avana',  label: 'Avana',  hex: '#C4956A', ref: '220' },
      { key: 'bianca', label: 'Bianca', hex: '#FFFFFF',  ref: '219' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'neutro-j-fold',
    name: 'Shopper J-Fold Neutro Elite',
    subtitle: 'Bordo risvoltato · Carta bianca e avana · Maniglia in cotone',
    sizes: [
      { format: '19+9×25+6',  weightGr: 100, moq: 250 },
      { format: '22+10×27+6', weightGr: 100, moq: 200 },
      { format: '27+12×31+6', weightGr: 110, moq: 150 },
      { format: '35+13×31+6', weightGr: 110, moq: 150 },
      { format: '45+15×33+6', weightGr: 120, moq: 150 },
      { format: '54+16×43+6', weightGr: 130, moq: 100 },
    ],
    colors: [
      { key: 'avana',  label: 'Avana',  hex: '#C4956A', ref: '235' },
      { key: 'bianca', label: 'Bianca', hex: '#FFFFFF',  ref: '84'  },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
  {
    productKey: 'neutro-maniglia-piatta',
    name: 'Shopper Maniglia Piatta',
    subtitle: 'Carta avana, bianca e sealing avana',
    image: '/products/maniglia-piatta-senza-stampa.png',
    sizes: [
      { format: '18+8×24',  weightGr: 80,  moq: 250 },
      { format: '22+10×29', weightGr: 80,  moq: 250 },
      { format: '27+12×37', weightGr: 90,  moq: 350 },
      { format: '32+13×41', weightGr: 90,  moq: 300 },
      { format: '32+17×45', weightGr: 90,  moq: 250 },
      { format: '45+15×49', weightGr: 110, moq: 200 },
    ],
    colors: [
      { key: 'avana',         label: 'Avana',         hex: '#C4956A', ref: '29' },
      { key: 'bianca',        label: 'Bianca',         hex: '#FFFFFF', ref: '30' },
      { key: 'sealing-avana', label: 'Sealing Avana',  hex: '#D4AA82', ref: '31' },
    ],
    foilColors: [
      { key: 'oro',     label: 'Oro',     hex: '#C9A227' },
      { key: 'argento', label: 'Argento', hex: '#A8A9AD' },
      { key: 'rame',    label: 'Rame',    hex: '#B87333' },
      { key: 'bianco',  label: 'Bianco',  hex: '#F2F2F2' },
      { key: 'nero',    label: 'Nero',    hex: '#1C1C1C' },
      { key: 'rosso',   label: 'Rosso',   hex: '#C0392B' },
      { key: 'bordo',   label: 'Bordò',   hex: '#722F37' },
      { key: 'verde',   label: 'Verde',   hex: '#2E7D32' },
    ],
  },
]

export function getProductSpec(productKey: string): ProductSpec | undefined {
  return PRODUCT_SPECS.find(s => s.productKey === productKey)
}
