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

export interface AzureSiteContent {
  logo: LandingImage;
  brand: string;
  links: readonly NavigationLink[];
  address: string;
  footerBackdrop: LandingImage;
}

export interface HeroSlide {
  title: string;
  image: LandingImage;
  href: string;
}

export interface HeroVideoSources {
  desktop: string;
  mobile: string;
}

export interface LandingContent {
  hero: {
    headline: readonly string[];
    tagline: string;
    background: LandingImage;
    mobileBackground: LandingImage;
    video: HeroVideoSources;
    slides: readonly [HeroSlide, ...HeroSlide[]];
  };
  company: {
    heading: string;
    subheading: string;
    overview: string;
    image: LandingImage;
  };
}
