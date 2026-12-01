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
    url: string;
    links: readonly NavigationLink[];
  };
  hero: {
    headline: readonly string[];
    background: LandingImage;
    slides: readonly [HeroSlide, ...HeroSlide[]];
  };
  energy: {
    lead: string;
    heading: string;
    note: string;
    paragraphs: readonly string[];
    image: LandingImage;
    gallery: readonly [LandingImage, LandingImage];
  };
}
