export type AssetKey =
  | 'heroMobile'
  | 'collectionCampaign'
  | 'craftsmanship'
  | 'botanicalPhilosophy'
  | 'heroDesktop'
  | 'lightShowcase'
  | 'veloursBottle'
  | 'embossedLogo'
  | 'logoGold'
  | 'logoWhiteGold'
  | 'logoBlackGold'
  | 'futureConceptBottle'
  | 'collectionWhiteClean';

export interface AssetDefinition {
  key: AssetKey;
  originalName: string;
  src: string;
  role: string;
  alt: string;
  category: 'campaign' | 'product' | 'logo' | 'concept';
  hasEmbeddedText: boolean;
}

export const RIMEL_ASSETS: Record<AssetKey, AssetDefinition> = {
  heroMobile: {
    key: 'heroMobile',
    originalName: 'download',
    src: '/assets/aistudio/download_3062d076.png',
    role: 'Mobile hero background & vertical VELOURS product study',
    alt: 'RIMEL VELOURS Eau de Parfum 100 ml — Photographie verticale cristalline',
    category: 'product',
    hasEmbeddedText: false,
  },
  collectionCampaign: {
    key: 'collectionCampaign',
    originalName: 'download (1)',
    src: '/assets/aistudio/download__1__5f0abc76.png',
    role: 'VELOURS luxury collection introduction campaign',
    alt: 'Collection RIMEL VELOURS Eau de Parfum — L’Élégance Naturelle',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  craftsmanship: {
    key: 'craftsmanship',
    originalName: 'download (2)',
    src: '/assets/aistudio/download__2__351f0eb6.png',
    role: 'Bottle craftsmanship & anatomical detail presentation',
    alt: 'Détails du flacon RIMEL VELOURS — Bouchon doré, vaporisation fine, flacon signature',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  botanicalPhilosophy: {
    key: 'botanicalPhilosophy',
    originalName: 'download (3)',
    src: '/assets/aistudio/download__3__45fceed5.png',
    role: 'Botanical essential oils & brand philosophy visual',
    alt: 'RIMEL Eau de Parfum aux huiles essentielles et pipette botanique',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  heroDesktop: {
    key: 'heroDesktop',
    originalName: 'download (4)',
    src: '/assets/aistudio/download__4__a7b481a8.png',
    role: 'Main desktop hero — black and gold luxury campaign',
    alt: 'Campagne RIMEL VELOURS — Flacons sur pierre et satin doré',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  lightShowcase: {
    key: 'lightShowcase',
    originalName: 'download (5)',
    src: '/assets/aistudio/download__5__dcd96848.png',
    role: 'Light luxury collection showcase',
    alt: 'Collection RIMEL VELOURS sur pierre travertin baignée de lumière',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  veloursBottle: {
    key: 'veloursBottle',
    originalName: 'download (6)',
    src: '/assets/aistudio/download__6__384440f0.png',
    role: 'Primary VELOURS product photography on natural stone',
    alt: 'Flacon RIMEL VELOURS Eau de Parfum 100 ml sur pierre naturelle',
    category: 'product',
    hasEmbeddedText: false,
  },
  embossedLogo: {
    key: 'embossedLogo',
    originalName: 'download (7)',
    src: '/assets/aistudio/download__7__6dabaf42.png',
    role: 'Gold embossed RIMEL logo on textured ivory material',
    alt: 'Emblème RIMEL doré embossé sur papier texturé ivoire',
    category: 'campaign',
    hasEmbeddedText: true,
  },
  logoGold: {
    key: 'logoGold',
    originalName: 'download (8)',
    src: '/assets/aistudio/download__8__59582b60.png',
    role: 'Metallic gold RIMEL logo for luxury accents',
    alt: 'Logo officiel RIMEL or métallique',
    category: 'logo',
    hasEmbeddedText: true,
  },
  logoWhiteGold: {
    key: 'logoWhiteGold',
    originalName: 'download (9)',
    src: '/assets/aistudio/download__9__a6a5e3a0.png',
    role: 'White and gold RIMEL logo for dark navbar, menu, and footer',
    alt: 'Logo officiel RIMEL blanc et or',
    category: 'logo',
    hasEmbeddedText: true,
  },
  logoBlackGold: {
    key: 'logoBlackGold',
    originalName: 'download (10)',
    src: '/assets/aistudio/download__10__9a0a5f90.png',
    role: 'Black and gold RIMEL logo for white or ivory backgrounds',
    alt: 'Logo officiel RIMEL noir et or',
    category: 'logo',
    hasEmbeddedText: true,
  },
  futureConceptBottle: {
    key: 'futureConceptBottle',
    originalName: 'download (11)',
    src: '/assets/aistudio/download__11__f47c3275.png',
    role: 'Alternative bottle concept reserved for future fragrance creations',
    alt: 'Esquisse de flacon futur — Maison RIMEL',
    category: 'concept',
    hasEmbeddedText: true,
  },
  collectionWhiteClean: {
    key: 'collectionWhiteClean',
    originalName: '212121',
    src: '/assets/aistudio/212121_527b2e44.png',
    role: 'Clean white-background VELOURS collection composition',
    alt: 'Collection RIMEL VELOURS Eau de Parfum sur travertin',
    category: 'campaign',
    hasEmbeddedText: false,
  },
};

export const ASSET_LIST: AssetDefinition[] = Object.values(RIMEL_ASSETS);
