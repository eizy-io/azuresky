export interface LandingImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  title: string;
  image: LandingImage;
  href: string;
}

export interface LandingContent {
  navigation: {
    logo: LandingImage;
    brand: string;
    links: readonly NavigationLink[];
  };
  footer: {
    address: string;
  };
  hero: {
    headline: readonly string[];
    tagline: string;
    background: LandingImage;
    mobileBackground: LandingImage;
    slides: readonly [HeroSlide, ...HeroSlide[]];
  };
  company: {
    heading: string;
    subheading: string;
    overview: string;
    bridge: string;
    paragraphs: readonly string[];
    mission: string;
    image: LandingImage;
    gallery: readonly [LandingImage, LandingImage];
  };
}
