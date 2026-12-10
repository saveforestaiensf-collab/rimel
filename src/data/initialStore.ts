import { RIMEL_ASSETS } from '../lib/assets';
import { Collection, Product, SiteContent, SiteSettings } from '../types/rimel';

export const INITIAL_COLLECTIONS: Collection[] = [
  {
    id: 'velours-collection',
    name: 'Collection VELOURS',
    tagline: {
      fr: 'La Première Collection',
      en: 'The First Collection',
      ar: 'المجموعة الأولى',
    },
    description: {
      fr: 'Une rencontre entre la richesse des essences botaniques et l’élégance intemporelle. VELOURS exprime l’univers RIMEL à travers une signature olfactive pensée pour éveiller les sens.',
      en: 'An encounter between the richness of botanical essences and timeless elegance. VELOURS expresses the RIMEL universe through an olfactory signature crafted to awaken the senses.',
      ar: 'لقاء بين غنى الخلاصات النباتية والأناقة الخالدة. يعبر فيلور عن عالم ريميل من خلال توقيع عطري مصمم لإيقاظ الحواس.',
    },
    heroImage: RIMEL_ASSETS.collectionCampaign.src,
    active: true,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'rimel-velours-100',
    slug: 'velours',
    name: 'VELOURS',
    subtitle: {
      fr: 'Eau de Parfum',
      en: 'Eau de Parfum',
      ar: 'أو دو بارفان',
    },
    collectionId: 'velours-collection',
    volume: '100 ml',
    category: 'Eau de Parfum',
    olfactoryFamily: 'Botanique & Ambrée (À confirmer)',
    shortDescription: {
      fr: 'Une signature olfactive où les essences botaniques rencontrent la douceur d’un sillage velouté.',
      en: 'An olfactory signature where botanical essences meet the warmth of a velvety trail.',
      ar: 'توقيع عطري تلتقي فيه الخلاصات النباتية بنعومة أثر مخملي.',
    },
    description: {
      fr: 'VELOURS incarne la première expression de la Maison RIMEL. Présenté dans son flacon signature de 100 ml coiffé d’un bouchon doré miroir, il célèbre la noblesse des essences botaniques et la sobriété d’une élégance intemporelle.',
      en: 'VELOURS embodies the first expression of Maison RIMEL. Presented in its 100 ml signature flacon crowned with a mirror-gold cap, it celebrates botanical essences and timeless elegance.',
      ar: 'يجسد عطر فيلور التعبير الأول لدار ريميل. يأتي في زجاجته المميزة بسعة 100 مل مع غطاء ذهبي عاكس ليحتفي بنبل الخلاصات النباتية.',
    },
    priceDzd: 14500,
    available: true,
    stock: 24,
    featured: true,
    images: [
      RIMEL_ASSETS.veloursBottle.src,
      RIMEL_ASSETS.heroMobile.src,
      RIMEL_ASSETS.lightShowcase.src,
      RIMEL_ASSETS.collectionCampaign.src,
    ],
    notes: {
      top: [],
      heart: [],
      base: [],
      isConfigured: false,
    },
    composition: {
      fr: 'Formulation à base d’essences botaniques sélectionnées. Liste détaillée INCI en cours de validation avant lancement officiel (modifiable dans l’espace d’administration).',
      en: 'Formulated with selected botanical essences. Detailed INCI list awaiting final validation prior to official launch (editable in Admin).',
      ar: 'تركيبة معتمدة على خلاصات نباتية مختارة. القائمة التفصيلية للمكونات قيد الاعتماد النهائي (قابلة للتعديل من لوحة الإدارة).',
    },
    usageAdvice: {
      fr: 'Vaporiser délicatement sur les points de pulsation — poignets, creux du coude et nuque — à environ vingt centimètres de la peau.',
      en: 'Mist delicately onto pulse points — wrists, inner elbows, and neck — from approximately twenty centimeters away.',
      ar: 'يرش بلطف على نقاط النبض — المعصمين والرقبة — من مسافة تقارب عشرين سنتيمتراً.',
    },
  },
];

export const INITIAL_CONTENT: SiteContent = {
  heroKicker: {
    fr: 'LA SIGNATURE RIMEL',
    en: 'THE RIMEL SIGNATURE',
    ar: 'توقيع ريميل',
  },
  heroTitle: {
    fr: 'VELOURS',
    en: 'VELOURS',
    ar: 'فيلور',
  },
  heroSlogan: {
    fr: 'L’élégance à l’état pur.',
    en: 'Elegance in its purest form.',
    ar: 'الأناقة في أصفى صورها.',
  },
  heroSubtitle: {
    fr: 'Une invitation à découvrir un univers où la nature rencontre l’art du parfum.',
    en: 'An invitation to discover a world where nature meets the art of perfumery.',
    ar: 'دعوة لاكتشاف عالم تلتقي فيه الطبيعة بفن العطور.',
  },
  collectionKicker: {
    fr: 'LA PREMIÈRE COLLECTION',
    en: 'THE FIRST COLLECTION',
    ar: 'المجموعة الأولى',
  },
  collectionTitle: {
    fr: 'VELOURS',
    en: 'VELOURS',
    ar: 'فيلور',
  },
  collectionDescription: {
    fr: 'Une rencontre entre la richesse des essences botaniques et l’élégance intemporelle. VELOURS exprime l’univers RIMEL à travers une signature olfactive pensée pour éveiller les sens.',
    en: 'An encounter between the richness of botanical essences and timeless elegance. VELOURS expresses the RIMEL universe through an olfactory signature crafted to awaken the senses.',
    ar: 'لقاء بين غنى الخلاصات النباتية والأناقة الخالدة. يعبر فيلور عن عالم ريميل بتوقيع عطري يوقظ الحواس.',
  },
  essenceTitle: {
    fr: 'La nature au cœur de notre création.',
    en: 'Nature at the heart of our creation.',
    ar: 'الطبيعة في قلب إبداعنا.',
  },
  essenceDescription: {
    fr: 'RIMEL explore l’art de la parfumerie à travers des essences soigneusement sélectionnées, une sensibilité botanique et une recherche d’élégance dans chaque création.',
    en: 'RIMEL explores the art of perfumery through carefully selected essences, botanical sensibility, and a pursuit of elegance in every creation.',
    ar: 'تستكشف ريميل فن العطور عبر خلاصات مختارة بعناية، وحس نباتي رفيع، وسعي دائم للأناقة في كل إبداع.',
  },
  brandStoryQuote: {
    fr: '« Un parfum n’est pas simplement une fragrance. C’est une présence, une émotion et une signature. »',
    en: '“A perfume is not merely a fragrance. It is a presence, an emotion, and a signature.”',
    ar: '«العطر ليس مجرد رائحة، بل هو حضور ومشاعر وتوقيع خاص.»',
  },
  brandStoryBody: {
    fr: 'Inspirée par la noblesse des huiles essentielles et la pureté des matières botaniques, la Maison RIMEL façonne des sillages pensés pour accompagner chaque instant avec retenue, intensité et justesse.',
    en: 'Inspired by the nobility of essential oils and the purity of botanical materials, Maison RIMEL shapes trails designed to accompany every moment with poise, depth, and grace.',
    ar: 'تستلهم دار ريميل من نبل الزيوت العطرية ونقاء المواد النباتية لتصوغ نفحات ترافق كل لحظة برصانة وعمق.',
  },
};

export const INITIAL_SETTINGS: SiteSettings = {
  brandEmail: '',
  emailActive: false,
  whatsappNumber: '',
  whatsappActive: false,
  instagramUrl: '',
  instagramActive: false,
  tiktokUrl: '',
  tiktokActive: false,
  demoOrderPrefix: 'RML',
  defaultCurrency: 'DZD',
};
