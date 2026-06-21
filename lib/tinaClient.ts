import client from '@/tina/__generated__/client';

// Generic function to fetch content by language
export async function getContent<T>(
  collection: string,
  language: string = 'en'
): Promise<T | null> {
  try {
    // Cast to unknown first, then to the desired type to avoid TypeScript errors
    const queries = client.queries as unknown as Record<
      string, 
      (args: { relativePath: string }) => Promise<{ data: Record<string, unknown> }>
    >;
    
    const response = await queries[collection]({
      relativePath: `${language}.json`,
    });
    
    if (response.data && response.data[collection]) {
      return response.data[collection] as T;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching ${collection} content:`, error);
    return null;
  }
}

// Home page content types
export interface HomeContent {
  language: string;
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaText: string;
    priceLabel: string;
    price: string;
    pricePeriod: string;
    originalPrice: string;
    features: { text: string }[];
  };
  domainSearch: {
    title: string;
    subtitle: string;
    placeholder: string;
    ctaButton: string;
  };
  pricingPlans: {
    title: string;
    subtitle: string;
    plans: {
      name: string;
      description: string;
      price: string;
      period: string;
      originalPrice: string;
      features: { text: string }[];
    }[];
  };
  ultraFastHosting: {
    title: string;
    subtitle: string;
    badge: string;
    featureTitle: string;
    featureDescription: string;
  };
  coreFeatures: {
    features: { title: string; description: string }[];
  };
  migrationServices: {
    floatingText: string;
    title: string;
    description: string;
    ctaText: string;
  };
  visionSection: {
    title: string;
    subtitle: string;
  };
}

// About Us content types
export interface AboutUsContent {
  language: string;
  hero: {
    title: string;
    description: string;
    whyChooseTitle: string;
    features: { text: string }[];
  };
  mission: {
    title: string;
    description: string;
  };
  support: {
    title: string;
    description: string;
    cards: { title: string; description: string }[];
  };
  stats: {
    cards: { title: string; description: string }[];
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
  };
}

// Contact content types
export interface ContactContent {
  language: string;
  hero: {
    title: string;
    subtitle: string;
  };
  contactInfo: {
    emailTitle: string;
    emailDesc: string;
    liveChatTitle: string;
    liveChatDesc: string;
    ticketTitle: string;
    ticketDesc: string;
    liveChatButton: string;
    ticketButton: string;
  };
  form: {
    title: string;
    responseTime: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
  };
}

// Products content types
export interface ProductsContent {
  language: string;
  hero: {
    title: string;
    description: string;
    features: { title: string; description: string }[];
  };
  productsList: {
    title: string;
    buttonText: string;
    products: {
      title: string;
      description: string;
      price: string;
      pricePrefix: string;
      duration: string;
    }[];
  };
  visionSection: {
    title: string;
    description: string;
  };
}

// Shared Hosting content types
export interface SharedHostingContent {
  language: string;
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaButton: string;
    startingAt: string;
    price: string;
    period: string;
    features: { text: string }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    firstYear: string;
    billingCycle: string;
    managedText: string;
    ctaButton: string;
    plans: {
      name: string;
      description: string;
      saveBadge: string;
      price: string;
      renewal: string;
      features: { text: string }[];
    }[];
  };
}

// VPS content types
export interface VPSContent {
  language: string;
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaButton: string;
    startingAt: string;
    price: string;
    period: string;
    features: { text: string }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    managedServer: string;
    ctaButton: string;
    plans: {
      name: string;
      description: string;
      price: string;
      period: string;
      model: string;
      features: { text: string }[];
    }[];
  };
}

// Navbar content types
export interface NavbarContent {
  language: string;
  logo: {
    text: string;
    suffix: string;
  };
  menu: {
    domain: string;
    hosting: string;
    servers: string;
    security: string;
    about: string;
    contact: string;
    clientArea: string;
  };
}

// Footer content types
export interface FooterContent {
  language: string;
  branding: {
    text: string;
    suffix: string;
    tagline1: string;
    tagline2: string;
  };
  newsletter: {
    placeholder: string;
    button: string;
  };
  quickLinks: {
    title: string;
    shared: string;
    vps: string;
    managed: string;
    about: string;
    contact: string;
  };
  legal: {
    title: string;
    terms: string;
    aup: string;
    sla: string;
    privacy: string;
    copyright: string;
  };
  copyright: string;
}

// Fetch functions for each content type
export const getHomeContent = (language = 'en') => getContent<HomeContent>('home', language);
export const getAboutUsContent = (language = 'en') => getContent<AboutUsContent>('about_us', language);
export const getContactContent = (language = 'en') => getContent<ContactContent>('contact', language);
export const getProductsContent = (language = 'en') => getContent<ProductsContent>('products', language);
export const getSharedHostingContent = (language = 'en') => getContent<SharedHostingContent>('shared_hosting', language);
export const getVPSContent = (language = 'en') => getContent<VPSContent>('vps', language);
export const getNavbarContent = (language = 'en') => getContent<NavbarContent>('navbar', language);
export const getFooterContent = (language = 'en') => getContent<FooterContent>('footer', language);
