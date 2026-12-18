export type SocialLink = {
  label: string;
  href: string;
};

export type BusinessTheme = {
  mode: "light" | "dark";
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  accentText: string;
  surface: string;
  border: string;
  star: string;
  starEmpty: string;
  buttonBg: string;
  buttonText: string;
};

export type BusinessConfig = {
  slug: string;
  name: string;
  tagline?: string;
  logoSrc?: string;
  logoFallbackSrc?: string;
  googleReviewLink?: string;
  notifyEmail?: string;
  socialLinks?: SocialLink[];
  theme?: BusinessTheme;
};

const lightTheme: BusinessTheme = {
  mode: "light",
  background: "#ffffff",
  foreground: "#202124",
  muted: "#5f6368",
  accent: "#1a73e8",
  accentText: "#1a73e8",
  surface: "#ffffff",
  border: "#dadce0",
  star: "#fbbc04",
  starEmpty: "#dadce0",
  buttonBg: "#1a73e8",
  buttonText: "#ffffff",
};

const hellfightTheme: BusinessTheme = {
  mode: "dark",
  background: "#050505",
  foreground: "#f5f5f5",
  muted: "#a3a3a3",
  accent: "#ffffff",
  accentText: "#ffffff",
  surface: "#121212",
  border: "#2a2a2a",
  star: "#e10600",
  starEmpty: "#3f3f3f",
  buttonBg: "#e10600",
  buttonText: "#ffffff",
};

/**
 * Registry of review landing pages. Add a business here, then expose it with
 * `src/app/<slug>/page.tsx` that renders `<BusinessReviewPage slug="..." />`.
 */
export const businesses: Record<string, BusinessConfig> = {
  test: {
    slug: "test",
    name: "Test",
    googleReviewLink:
      "https://www.google.com/maps/place/Hospoda+Na+H%C5%99i%C5%A1ti/@49.196167,13.8978201,10z/data=!4m12!1m2!2m1!1sRestaurants!3m8!1s0x4774ca052fd6ff61:0xc500a6812d9dc5bc!8m2!3d49.112459!4d13.8328516!9m1!1b1!15sCgtSZXN0YXVyYW50c1oNIgtyZXN0YXVyYW50c5IBCnJlc3RhdXJhbnTgAQA!16s%2Fg%2F11b_2zflyn?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D",
    theme: lightTheme,
  },
  hellfight: {
    slug: "hellfight",
    name: "HELL FIGHT",
    tagline: "Organizace bojových sportů – For ALL",
    logoSrc: "/businesses/hellfight/logo.png",
    logoFallbackSrc:
      "https://75281da5fc.clvaw-cdnwnd.com/bfd69b454c152cbe1e4ec4d6b5181bc5/200002449-2924429246/700/Nova%20verze%202.0%20HF%20loga-transparent.png?ph=75281da5fc",
    notifyEmail: "hellfight@email.cz",
    socialLinks: [
      { label: "Web", href: "https://www.hell-fight.cz/" },
      { label: "Instagram", href: "https://www.instagram.com/hellfight_cz" },
      {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61571511412806",
      },
      { label: "TikTok", href: "https://www.tiktok.com/@hell_fight" },
      { label: "YouTube", href: "https://www.youtube.com/@HellFight-PP" },
      { label: "E-mail", href: "mailto:hellfight@email.cz" },
    ],
    theme: hellfightTheme,
  },
};

export function getBusiness(slug: string): BusinessConfig | undefined {
  return businesses[slug];
}

export function listBusinessSlugs(): string[] {
  return Object.keys(businesses);
}
