import { Language } from '../types/rimel';

export interface TranslationBundle {
  nav: {
    home: string;
    perfumes: string;
    collection: string;
    maison: string;
    contact: string;
    searchPlaceholder: string;
    searchEmpty: string;
    cart: string;
  };
  hero: {
    ctaCollection: string;
    ctaExplore: string;
    scroll: string;
  };
  collectionIntro: {
    cta: string;
  };
  showcase: {
    discover: string;
    addToCart: string;
    unavailable: string;
    pricePending: string;
    previousImage: string;
    nextImage: string;
  };
  essence: {
    pillar1: string;
    pillar2: string;
    pillar3: string;
    verificationNotice: string;
  };
  craftsmanship: {
    heading: string;
    subtitle: string;
    details: string[];
  };
  brandStory: {
    title: string;
    futureKicker: string;
    futureTitle: string;
    futureText: string;
  };
  shop: {
    title: string;
    subtitle: string;
    search: string;
    category: string;
    family: string;
    maxPrice: string;
    sort: string;
    all: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    inStock: string;
    outOfStock: string;
    noResults: string;
    resetFilters: string;
    viewProduct: string;
  };
  pdp: {
    backToShop: string;
    quantity: string;
    addToCart: string;
    buyNow: string;
    available: string;
    unavailable: string;
    priceOnConfig: string;
    tabs: {
      description: string;
      pyramid: string;
      composition: string;
      usage: string;
      shipping: string;
    };
    pyramid: {
      top: string;
      heart: string;
      base: string;
      pendingTitle: string;
      pendingBody: string;
    };
    shippingInfo: string;
  };
  cart: {
    title: string;
    empty: string;
    emptySub: string;
    subtotal: string;
    deliveryNote: string;
    continueShopping: string;
    checkout: string;
    remove: string;
    itemsCount: string;
  };
  checkout: {
    title: string;
    demoBanner: string;
    customerSection: string;
    fullName: string;
    phone: string;
    secondaryPhone: string;
    wilaya: string;
    selectWilaya: string;
    commune: string;
    communePlaceholder: string;
    address: string;
    notes: string;
    deliverySection: string;
    homeDelivery: string;
    stopDesk: string;
    stopDeskUnavailable: string;
    paymentSection: string;
    cashOnDelivery: string;
    codDescription: string;
    summarySection: string;
    subtotal: string;
    deliveryFee: string;
    total: string;
    submitOrder: string;
    requiredError: string;
    phoneError: string;
    emptyCartError: string;
    confirmationTitle: string;
    confirmationSubtitle: string;
    referenceLabel: string;
    demoNoticeConfirm: string;
    backHome: string;
  };
  newsletter: {
    title: string;
    description: string;
    emailPlaceholder: string;
    whatsappPlaceholder: string;
    consentLabel: string;
    submit: string;
    success: string;
    errorEmail: string;
    errorConsent: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sentMessage: string;
    directChannels: string;
    unconfiguredChannel: string;
    whatsappCta: string;
  };
  maison: {
    title: string;
    subtitle: string;
    philosophyKicker: string;
    philosophyTitle: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    legalTitle: string;
    contactTitle: string;
    cgv: string;
    privacy: string;
    shippingReturns: string;
    adminDemo: string;
    copyright: string;
    unconfiguredSocial: string;
  };
  common: {
    dzd: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  fr: {
    nav: {
      home: 'Accueil',
      perfumes: 'Nos Parfums',
      collection: 'Collection',
      maison: 'Notre Maison',
      contact: 'Contact',
      searchPlaceholder: 'Rechercher une fragrance…',
      searchEmpty: 'Aucune création ne correspond à votre recherche.',
      cart: 'Panier',
    },
    hero: {
      ctaCollection: 'Découvrir la collection',
      ctaExplore: 'Explorer VELOURS',
      scroll: 'Défiler',
    },
    collectionIntro: {
      cta: 'Découvrir VELOURS',
    },
    showcase: {
      discover: 'Découvrir le parfum',
      addToCart: 'Ajouter au panier',
      unavailable: 'Momentanément indisponible',
      pricePending: 'Tarif en cours de configuration',
      previousImage: 'Image précédente',
      nextImage: 'Image suivante',
    },
    essence: {
      pillar1: 'Essences sélectionnées',
      pillar2: 'Inspiration botanique',
      pillar3: 'Élégance intemporelle',
      verificationNotice:
        'Les mentions botaniques visibles sur les visuels de campagne font l’objet d’une vérification documentaire avant lancement public.',
    },
    craftsmanship: {
      heading: 'L’art du détail.',
      subtitle:
        'Chaque courbe du flacon a été pensée comme un écrin architectural au service du sillage.',
      details: [
        'Bouchon à finition dorée',
        'Flacon signature',
        'Vaporisateur',
        'Étiquette aux détails raffinés',
        'Format 100 ml',
      ],
    },
    brandStory: {
      title: 'L’Univers RIMEL',
      futureKicker: 'À venir · Esquisse de collection',
      futureTitle: 'Futures créations de la Maison',
      futureText:
        'Au-delà de VELOURS, RIMEL étudie de nouvelles expressions botaniques et sculpturales réservées aux prochaines chapitres de la Maison.',
    },
    shop: {
      title: 'Nos Parfums',
      subtitle: 'Des créations olfactives façonnées avec patience et justesse.',
      search: 'Rechercher…',
      category: 'Catégorie',
      family: 'Famille olfactive',
      maxPrice: 'Budget maximum',
      sort: 'Trier',
      all: 'Toutes',
      sortFeatured: 'Mis en avant',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      inStock: 'Disponible',
      outOfStock: 'Rupture de stock',
      noResults: 'Aucun parfum ne correspond à ces critères.',
      resetFilters: 'Réinitialiser',
      viewProduct: 'Découvrir',
    },
    pdp: {
      backToShop: 'Retour aux parfums',
      quantity: 'Quantité',
      addToCart: 'Ajouter au panier',
      buyNow: 'Commander maintenant',
      available: 'Disponible',
      unavailable: 'Indisponible',
      priceOnConfig: 'Tarif en cours de configuration',
      tabs: {
        description: 'Description',
        pyramid: 'Pyramide olfactive',
        composition: 'Composition',
        usage: 'Conseils d’utilisation',
        shipping: 'Livraison et retours',
      },
      pyramid: {
        top: 'Notes de tête',
        heart: 'Notes de cœur',
        base: 'Notes de fond',
        pendingTitle: 'Architecture olfactive en cours d’édition',
        pendingBody:
          'Les notes exactes de VELOURS seront publiées dès validation finale par la Maison (configurables dans l’espace d’administration).',
      },
      shippingInfo:
        'Expédition vers les 58 wilayas d’Algérie à domicile ou en point relais (Stop Desk) selon disponibilité. Paiement à la livraison en dinars algériens.',
    },
    cart: {
      title: 'Votre Sélection',
      empty: 'Votre panier est vide.',
      emptySub: 'Explorez notre première signature olfactive, VELOURS.',
      subtotal: 'Sous-total',
      deliveryNote: 'Frais de livraison calculés selon votre wilaya à l’étape suivante.',
      continueShopping: 'Continuer mes achats',
      checkout: 'Finaliser la commande',
      remove: 'Retirer',
      itemsCount: 'articles',
    },
    checkout: {
      title: 'Finalisation de commande',
      demoBanner:
        'Mode Démonstration Locale : aucun serveur de paiement ni expédition réelle n’est connecté. Les commandes sont enregistrées localement pour validation de parcours.',
      customerSection: 'Coordonnées de livraison',
      fullName: 'Nom complet',
      phone: 'Numéro de téléphone',
      secondaryPhone: 'Second numéro (optionnel)',
      wilaya: 'Wilaya',
      selectWilaya: 'Sélectionner une wilaya',
      commune: 'Commune',
      communePlaceholder: 'Saisir ou choisir votre commune',
      address: 'Adresse de livraison',
      notes: 'Instructions particulières (optionnel)',
      deliverySection: 'Mode de livraison',
      homeDelivery: 'Livraison à domicile',
      stopDesk: 'Stop Desk (bureau de retrait)',
      stopDeskUnavailable: 'Stop Desk non disponible pour cette wilaya',
      paymentSection: 'Mode de règlement',
      cashOnDelivery: 'Paiement à la livraison (Espèces)',
      codDescription: 'Réglez votre commande en dinars algériens lors de la remise du colis.',
      summarySection: 'Récapitulatif',
      subtotal: 'Sous-total',
      deliveryFee: 'Livraison',
      total: 'Total à régler',
      submitOrder: 'Enregistrer la commande (Démo)',
      requiredError: 'Veuillez renseigner tous les champs obligatoires.',
      phoneError: 'Veuillez saisir un numéro de téléphone algérien valide (ex. 05/06/07…).',
      emptyCartError: 'Votre panier est vide.',
      confirmationTitle: 'Demande de commande enregistrée (Démonstration)',
      confirmationSubtitle:
        'Votre simulation de commande a été enregistrée dans la démonstration locale avec la référence ci-dessous.',
      referenceLabel: 'Référence',
      demoNoticeConfirm:
        'Attention : ceci est une confirmation de démonstration locale et ne constitue pas une commande commerciale expédiée.',
      backHome: 'Retour à l’accueil',
    },
    newsletter: {
      title: 'Entrez dans l’univers RIMEL.',
      description: 'Découvrez nos nouvelles créations, nos collections et nos annonces exclusives.',
      emailPlaceholder: 'Votre adresse e-mail',
      whatsappPlaceholder: 'Numéro WhatsApp (optionnel)',
      consentLabel:
        'J’accepte de recevoir les communications exclusives de la Maison RIMEL.',
      submit: 'S’inscrire',
      success: 'Votre inscription a bien été enregistrée.',
      errorEmail: 'Veuillez saisir une adresse e-mail valide.',
      errorConsent: 'Veuillez confirmer votre consentement.',
    },
    contact: {
      title: 'Contacter la Maison',
      subtitle: 'Un échange privilégié avec l’équipe RIMEL.',
      name: 'Nom complet',
      email: 'Adresse e-mail',
      message: 'Votre message',
      send: 'Envoyer le message',
      sentMessage: 'Votre message a été enregistré localement (démonstration).',
      directChannels: 'Canaux directs',
      unconfiguredChannel: 'À configurer par la Maison dans les paramètres',
      whatsappCta: 'Écrire sur WhatsApp',
    },
    maison: {
      title: 'Notre Maison',
      subtitle: 'La nature devient une signature.',
      philosophyKicker: 'Savoir-faire & Sensibilité',
      philosophyTitle: 'Une parfumerie d’émotion et de présence',
    },
    footer: {
      description:
        'Maison de parfumerie inspirée par les essences botaniques et l’élégance intemporelle.',
      navigationTitle: 'Maison',
      legalTitle: 'Informations',
      contactTitle: 'Réseaux & Contact',
      cgv: 'Conditions générales de vente',
      privacy: 'Politique de confidentialité',
      shippingReturns: 'Livraison et retours',
      adminDemo: 'Espace Administration (Démo)',
      copyright: '© 2026 RIMEL. Tous droits réservés.',
      unconfiguredSocial: 'Liens sociaux en cours de configuration',
    },
    common: {
      dzd: 'DZD',
      close: 'Fermer',
    },
  },
  en: {
    nav: {
      home: 'Home',
      perfumes: 'Fragrances',
      collection: 'Collection',
      maison: 'Our House',
      contact: 'Contact',
      searchPlaceholder: 'Search a fragrance…',
      searchEmpty: 'No fragrance matches your search.',
      cart: 'Bag',
    },
    hero: {
      ctaCollection: 'Discover the Collection',
      ctaExplore: 'Explore VELOURS',
      scroll: 'Scroll',
    },
    collectionIntro: {
      cta: 'Discover VELOURS',
    },
    showcase: {
      discover: 'Discover the Fragrance',
      addToCart: 'Add to Bag',
      unavailable: 'Currently Unavailable',
      pricePending: 'Pricing pending configuration',
      previousImage: 'Previous image',
      nextImage: 'Next image',
    },
    essence: {
      pillar1: 'Selected Essences',
      pillar2: 'Botanical Inspiration',
      pillar3: 'Timeless Elegance',
      verificationNotice:
        'Botanical claims shown on campaign imagery are subject to formal verification prior to public launch.',
    },
    craftsmanship: {
      heading: 'The Art of Detail.',
      subtitle:
        'Every line of the flacon is conceived as an architectural vessel dedicated to the scent.',
      details: [
        'Gold-finished cap',
        'Signature flacon',
        'Fine atomizer',
        'Refined label detailing',
        '100 ml format',
      ],
    },
    brandStory: {
      title: 'The RIMEL Universe',
      futureKicker: 'Upcoming · Collection Sketch',
      futureTitle: 'Future Creations of the House',
      futureText:
        'Beyond VELOURS, RIMEL explores new botanical and sculptural expressions reserved for upcoming chapters of the House.',
    },
    shop: {
      title: 'Our Fragrances',
      subtitle: 'Olfactory creations shaped with patience and precision.',
      search: 'Search…',
      category: 'Category',
      family: 'Olfactory Family',
      maxPrice: 'Maximum budget',
      sort: 'Sort by',
      all: 'All',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      inStock: 'Available',
      outOfStock: 'Out of stock',
      noResults: 'No fragrance matches these criteria.',
      resetFilters: 'Reset',
      viewProduct: 'Discover',
    },
    pdp: {
      backToShop: 'Back to Fragrances',
      quantity: 'Quantity',
      addToCart: 'Add to Bag',
      buyNow: 'Buy Now',
      available: 'Available',
      unavailable: 'Unavailable',
      priceOnConfig: 'Pricing pending configuration',
      tabs: {
        description: 'Description',
        pyramid: 'Olfactory Pyramid',
        composition: 'Composition',
        usage: 'How to Apply',
        shipping: 'Delivery & Returns',
      },
      pyramid: {
        top: 'Top Notes',
        heart: 'Heart Notes',
        base: 'Base Notes',
        pendingTitle: 'Olfactory structure awaiting confirmation',
        pendingBody:
          'Verified fragrance notes for VELOURS will be published once confirmed by the House (editable in Admin).',
      },
      shippingInfo:
        'Delivery across all 58 Algerian wilayas to your home or Stop Desk pickup point where available. Cash on delivery in Algerian Dinars.',
    },
    cart: {
      title: 'Your Selection',
      empty: 'Your shopping bag is empty.',
      emptySub: 'Explore our first olfactory signature, VELOURS.',
      subtotal: 'Subtotal',
      deliveryNote: 'Delivery fees are calculated by wilaya at checkout.',
      continueShopping: 'Continue Shopping',
      checkout: 'Proceed to Checkout',
      remove: 'Remove',
      itemsCount: 'items',
    },
    checkout: {
      title: 'Checkout',
      demoBanner:
        'Local Demonstration Mode: no live payment gateway or courier backend is connected. Orders are stored locally for workflow testing.',
      customerSection: 'Delivery Details',
      fullName: 'Full Name',
      phone: 'Phone Number',
      secondaryPhone: 'Secondary Phone (optional)',
      wilaya: 'Wilaya',
      selectWilaya: 'Select a wilaya',
      commune: 'Commune',
      communePlaceholder: 'Enter or select your commune',
      address: 'Delivery Address',
      notes: 'Order Notes (optional)',
      deliverySection: 'Delivery Method',
      homeDelivery: 'Home Delivery',
      stopDesk: 'Stop Desk (Pickup Office)',
      stopDeskUnavailable: 'Stop Desk unavailable for this wilaya',
      paymentSection: 'Payment Method',
      cashOnDelivery: 'Cash on Delivery',
      codDescription: 'Pay in Algerian Dinars upon receiving your parcel.',
      summarySection: 'Order Summary',
      subtotal: 'Subtotal',
      deliveryFee: 'Delivery',
      total: 'Total Due',
      submitOrder: 'Place Demo Order',
      requiredError: 'Please complete all required fields.',
      phoneError: 'Please enter a valid Algerian phone number.',
      emptyCartError: 'Your bag is empty.',
      confirmationTitle: 'Demo Order Recorded',
      confirmationSubtitle:
        'Your demonstration order has been recorded locally under the reference below.',
      referenceLabel: 'Reference',
      demoNoticeConfirm:
        'Note: this is a local demonstration confirmation and does not represent a live commercial shipment.',
      backHome: 'Return Home',
    },
    newsletter: {
      title: 'Enter the World of RIMEL.',
      description: 'Discover our new creations, collections, and exclusive announcements.',
      emailPlaceholder: 'Your email address',
      whatsappPlaceholder: 'WhatsApp number (optional)',
      consentLabel: 'I agree to receive exclusive updates from Maison RIMEL.',
      submit: 'Subscribe',
      success: 'Your subscription has been recorded.',
      errorEmail: 'Please enter a valid email address.',
      errorConsent: 'Please confirm your consent.',
    },
    contact: {
      title: 'Contact the House',
      subtitle: 'A privileged dialogue with the RIMEL team.',
      name: 'Full Name',
      email: 'Email Address',
      message: 'Your Message',
      send: 'Send Message',
      sentMessage: 'Your message has been recorded locally (demonstration).',
      directChannels: 'Direct Channels',
      unconfiguredChannel: 'Pending configuration in House settings',
      whatsappCta: 'Message on WhatsApp',
    },
    maison: {
      title: 'Our House',
      subtitle: 'Nature becomes a signature.',
      philosophyKicker: 'Craft & Sensibility',
      philosophyTitle: 'Perfumery of emotion and presence',
    },
    footer: {
      description:
        'Perfume house inspired by botanical essences and timeless elegance.',
      navigationTitle: 'House',
      legalTitle: 'Information',
      contactTitle: 'Social & Contact',
      cgv: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      shippingReturns: 'Delivery & Returns',
      adminDemo: 'Admin Workspace (Demo)',
      copyright: '© 2026 RIMEL. All rights reserved.',
      unconfiguredSocial: 'Social links awaiting configuration',
    },
    common: {
      dzd: 'DZD',
      close: 'Close',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      perfumes: 'عطورنا',
      collection: 'المجموعة',
      maison: 'دار ريميل',
      contact: 'اتصل بنا',
      searchPlaceholder: 'ابحث عن عطر…',
      searchEmpty: 'لم يتم العثور على عطر مطابق.',
      cart: 'الحقيبة',
    },
    hero: {
      ctaCollection: 'اكتشف المجموعة',
      ctaExplore: 'استكشف فيلور',
      scroll: 'تمرير',
    },
    collectionIntro: {
      cta: 'اكتشف فيلور',
    },
    showcase: {
      discover: 'اكتشف العطر',
      addToCart: 'أضف إلى الحقيبة',
      unavailable: 'غير متوفر حالياً',
      pricePending: 'السعر قيد الضبط',
      previousImage: 'الصورة السابقة',
      nextImage: 'الصورة التالية',
    },
    essence: {
      pillar1: 'خلاصات مختارة',
      pillar2: 'إلهام نباتي',
      pillar3: 'أناقة خالدة',
      verificationNotice:
        'تخضع البيانات النباتية الظاهرة في صور الحملة للتحقق الرسمي قبل الإطلاق العام.',
    },
    craftsmanship: {
      heading: 'فن التفاصيل.',
      subtitle: 'صُممت كل تفصيلة في الزجاجة لتعكس الفخامة والانسيابية.',
      details: [
        'غطاء بلمسة ذهبية',
        'زجاجة مميزة',
        'رذاذ ناعم ودقيق',
        'ملصق بتفاصيل راقية',
        'سعة 100 مل',
      ],
    },
    brandStory: {
      title: 'عالم ريميل',
      futureKicker: 'قريباً · ملامح المجموعة القادمة',
      futureTitle: 'إبداعات الدار المستقبلية',
      futureText:
        'إلى جانب عطر فيلور، تواصل ريميل استكشاف تعبيرات نباتية ومعمارية جديدة لفصول الدار القادمة.',
    },
    shop: {
      title: 'عطورنا',
      subtitle: 'إبداعات عطرية مصاغة بعناية ورقي.',
      search: 'بحث…',
      category: 'الفئة',
      family: 'العائلة العطرية',
      maxPrice: 'الميزانية القصوى',
      sort: 'ترتيب',
      all: 'الكل',
      sortFeatured: 'المميزة',
      sortPriceAsc: 'السعر: من الأقل إلى الأعلى',
      sortPriceDesc: 'السعر: من الأعلى إلى الأقل',
      inStock: 'متوفر',
      outOfStock: 'نفد المخزون',
      noResults: 'لا توجد عطور تطابق هذه المعايير.',
      resetFilters: 'إعادة ضبط',
      viewProduct: 'اكتشف',
    },
    pdp: {
      backToShop: 'العودة إلى العطور',
      quantity: 'الكمية',
      addToCart: 'أضف إلى الحقيبة',
      buyNow: 'اطلب الآن',
      available: 'متوفر',
      unavailable: 'غير متوفر',
      priceOnConfig: 'السعر قيد الضبط',
      tabs: {
        description: 'الوصف',
        pyramid: 'الهرم العطري',
        composition: 'التركيبة',
        usage: 'نصائح الاستعمال',
        shipping: 'التوصيل والاسترجاع',
      },
      pyramid: {
        top: 'المقدمة العطرية',
        heart: 'قلب العطر',
        base: 'قاعدة العطر',
        pendingTitle: 'الهرم العطري قيد التوثيق',
        pendingBody:
          'سيتم نشر المكونات الدقيقة لعطر فيلور فور اعتمادها من قبل الدار (قابلة للتعديل في لوحة الإدارة).',
      },
      shippingInfo:
        'توصيل إلى 58 ولاية جزائرية للمنزل أو لمكتب الاستلام عند توفره. الدفع نقداً عند الاستلام بالدينار الجزائري.',
    },
    cart: {
      title: 'اختياراتك',
      empty: 'حقيبة التسوق فارغة.',
      emptySub: 'اكتشف توقيعنا العطري الأول، فيلور.',
      subtotal: 'المجموع الفرعي',
      deliveryNote: 'تُحسب رسوم التوصيل حسب الولاية في الخطوة التالية.',
      continueShopping: 'مواصلة التسوق',
      checkout: 'إتمام الطلب',
      remove: 'إزالة',
      itemsCount: 'عناصر',
    },
    checkout: {
      title: 'إتمام الطلب',
      demoBanner:
        'وضع العرض التجريبي المحلي: لا يوجد اتصال بخادم دفع أو شحن فعلي. تُحفظ الطلبات محلياً لأغراض التجربة.',
      customerSection: 'بيانات التوصيل',
      fullName: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      secondaryPhone: 'رقم هاتف إضافي (اختياري)',
      wilaya: 'الولاية',
      selectWilaya: 'اختر الولاية',
      commune: 'البلدية',
      communePlaceholder: 'أدخل أو اختر البلدية',
      address: 'عنوان التوصيل',
      notes: 'ملاحظات الطلب (اختياري)',
      deliverySection: 'طريقة التوصيل',
      homeDelivery: 'التوصيل للمنزل',
      stopDesk: 'الاستلام من المكتب (Stop Desk)',
      stopDeskUnavailable: 'الاستلام من المكتب غير متوفر لهذه الولاية',
      paymentSection: 'طريقة الدفع',
      cashOnDelivery: 'الدفع عند الاستلام',
      codDescription: 'ادفع بالدينار الجزائري عند استلام الطرد.',
      summarySection: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      deliveryFee: 'التوصيل',
      total: 'المجموع الإجمالي',
      submitOrder: 'تأكيد الطلب التجريبي',
      requiredError: 'يرجى ملء جميع الحقول الإلزامية.',
      phoneError: 'يرجى إدخال رقم هاتف جزائري صحيح.',
      emptyCartError: 'حقيبة التسوق فارغة.',
      confirmationTitle: 'تم تسجيل الطلب التجريبي',
      confirmationSubtitle: 'تم تسجيل طلبك في العرض المحلي المرجعي بالرقم أدناه.',
      referenceLabel: 'رقم المرجع',
      demoNoticeConfirm:
        'ملاحظة: هذا تأكيد عرض محلي فقط ولا يمثل شحنة تجارية فعلية.',
      backHome: 'العودة إلى الرئيسية',
    },
    newsletter: {
      title: 'ادخل عالم ريميل.',
      description: 'اكتشف إبداعاتنا الجديدة ومجموعاتنا وإعلاناتنا الحصرية.',
      emailPlaceholder: 'بريدك الإلكتروني',
      whatsappPlaceholder: 'رقم واتساب (اختياري)',
      consentLabel: 'أوافق على تلقي التحديثات الحصرية من دار ريميل.',
      submit: 'اشتراك',
      success: 'تم تسجيل اشتراكك بنجاح.',
      errorEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errorConsent: 'يرجى تأكيد موافقتك.',
    },
    contact: {
      title: 'تواصل مع الدار',
      subtitle: 'حوار مباشر مع فريق ريميل.',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      sentMessage: 'تم حفظ رسالتك محلياً (عرض تجريبي).',
      directChannels: 'قنوات التواصل',
      unconfiguredChannel: 'قيد الضبط من قبل الدار',
      whatsappCta: 'مراسلة عبر واتساب',
    },
    maison: {
      title: 'دار ريميل',
      subtitle: 'الطبيعة تصبح توقيعاً.',
      philosophyKicker: 'الإبداع والحس',
      philosophyTitle: 'عطور تنبض بالحضور والمشاعر',
    },
    footer: {
      description: 'دار عطور فاخرة مستوحاة من الخلاصات النباتية والأناقة الخالدة.',
      navigationTitle: 'الدار',
      legalTitle: 'معلومات',
      contactTitle: 'التواصل والشبكات',
      cgv: 'الشروط والأحكام',
      privacy: 'سياسة الخصوصية',
      shippingReturns: 'التوصيل والاسترجاع',
      adminDemo: 'لوحة الإدارة (عرض تجريبي)',
      copyright: '© 2026 ريميل. جميع الحقوق محفوظة.',
      unconfiguredSocial: 'روابط التواصل قيد الإعداد',
    },
    common: {
      dzd: 'د.ج',
      close: 'إغلاق',
    },
  },
};
