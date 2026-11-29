import { BRAND_SYSTEM, GLOBAL_KEYWORD_TAXONOMY } from './taxonomy';

export interface PageSEOConfig {
  path: string;
  pageName: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string; // 'index, follow' | 'noindex, follow' | 'noindex, nofollow'
  schemaType: 'WebSite' | 'Organization' | 'Service' | 'BreadcrumbList' | 'VideoObject' | 'Article';
  customJsonLd?: string;
}

export const DEFAULT_PAGE_SEO: Record<string, PageSEOConfig> = {
  '/': {
    path: '/',
    pageName: 'Home Page',
    seoTitle: 'FEVIQO | Unlimited Video Editing & Performance Creative Studio',
    metaDescription: 'FEVIQO provides dedicated video editing, short-form content, and performance ad creative production for brands, creators, and agencies.',
    focusKeyword: 'FEVIQO video editing agency',
    secondaryKeywords: [
      'unlimited video editing services',
      'video editing subscription',
      'hire a dedicated video editor',
      'video post production agency',
      'professional video editing services',
      'content creator video editor',
      'direct response video ads',
      'video editors for hire',
      'Performance Ads Video Editing',
      'YouTube Content Production',
      'unlimited video editing subscription',
      'flat-rate monthly video editors',
      'dedicated creative editing pods',
      'e-commerce video ad creators',
      'TikTok virality video editors',
      'talking head podcast video editor',
      'Performance creative video editing',
    ],
    canonicalUrl: 'https://feviqo.com/',
    ogTitle: 'FEVIQO — Unlimited Video Editing, Performance Ads & YouTube Content Production',
    ogDescription: 'Produce high-converting TikTok, YouTube, and performance ad creatives at scale with dedicated flat-rate monthly video editors.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'WebSite',
  },
  '/unlimited-editing': {
    path: '/unlimited-editing',
    pageName: 'Unlimited Video Editing',
    seoTitle: 'Unlimited Video Editing Service | Dedicated Senior Editors | FEVIQO',
    metaDescription: 'Get dedicated senior video editors, flat-rate monthly pricing, 4K rendering, and 24–48 hour turnaround with FEVIQO unlimited video editing.',
    focusKeyword: 'unlimited video editing service',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.SUBSCRIPTION.concat(GLOBAL_KEYWORD_TAXONOMY.SPEED_SCALE),
    canonicalUrl: 'https://feviqo.com/unlimited-editing',
    ogTitle: 'Unlimited Video Editing Subscription — FEVIQO Studio',
    ogDescription: 'Scale your video content without hiring headaches. Flat monthly rate, unlimited revisions, 24-48h turnaround.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/creators': {
    path: '/creators',
    pageName: 'Content Creators',
    seoTitle: 'High-Retention Video Editing for YouTubers & Streamers | FEVIQO',
    metaDescription: 'Scale your YouTube channel, TikTok, and Reels with high-retention video editing designed to maximize watch time and subscriber engagement.',
    focusKeyword: 'YouTube video editing',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.SHORT_FORM.concat(GLOBAL_KEYWORD_TAXONOMY.YOUTUBE),
    canonicalUrl: 'https://feviqo.com/creators',
    ogTitle: 'High-Retention Video Editing for Creators — FEVIQO',
    ogDescription: 'Professional editing for YouTubers, streamers, and short-form creators. Boost watch time and engagement.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/agencies': {
    path: '/agencies',
    pageName: 'Marketers & Agencies',
    seoTitle: 'White-Label Video Editing Pods for Marketing Agencies | FEVIQO',
    metaDescription: 'Scale your marketing agency retainer capacity with white-label video editing pods and dedicated editors.',
    focusKeyword: 'white label video editing',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.WHITE_LABEL_AGENCY.concat(GLOBAL_KEYWORD_TAXONOMY.BUSINESS_INDUSTRY),
    canonicalUrl: 'https://feviqo.com/agencies',
    ogTitle: 'White-Label Video Editing Pods for Agencies — FEVIQO',
    ogDescription: 'White-label video editing team scaling agency retainer capacity with 24–48h turnarounds.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/business': {
    path: '/business',
    pageName: 'Business & Brands',
    seoTitle: 'Performance Ad Creatives & Founder Content Suite | FEVIQO',
    metaDescription: 'Turn 1 founder recording into a multi-channel video suite and direct-response performance ads for TikTok, Meta, and YouTube.',
    focusKeyword: 'performance ad creative',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.PERFORMANCE_CREATIVE.concat(GLOBAL_KEYWORD_TAXONOMY.PAID_SOCIAL),
    canonicalUrl: 'https://feviqo.com/business',
    ogTitle: 'Performance Ad Creatives for Brands — FEVIQO',
    ogDescription: 'Direct-response video ads for TikTok, Meta, and YouTube with hook variations designed for high ROAS.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/gallery': {
    path: '/gallery',
    pageName: 'Work Showcase',
    seoTitle: 'Video Editing Portfolio & Performance Showreel | FEVIQO',
    metaDescription: 'Explore FEVIQO video editing portfolio featuring creator hooks, luxury estate walkthroughs, performance ads, and motion design.',
    focusKeyword: 'video editing portfolio',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.VIDEO_EDITING.concat(GLOBAL_KEYWORD_TAXONOMY.MOTION_EXPLAINER),
    canonicalUrl: 'https://feviqo.com/gallery',
    ogTitle: 'Video Editing Portfolio & Work Showcase — FEVIQO',
    ogDescription: 'Watch our showreel featuring direct response ad creatives, creator shorts, and motion design.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/pricing': {
    path: '/pricing',
    pageName: 'Pricing',
    seoTitle: 'Transparent Flat-Rate Pricing | FEVIQO Unlimited Video Editing',
    metaDescription: 'Transparent pricing for flat-rate unlimited video editing, performance ad packages, and agency pods with no hidden fees.',
    focusKeyword: 'unlimited video editing pricing',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.SUBSCRIPTION.concat(GLOBAL_KEYWORD_TAXONOMY.COMMERCIAL_INTENT),
    canonicalUrl: 'https://feviqo.com/pricing',
    ogTitle: 'FEVIQO Pricing — Unlimited Video Editing & Performance Ads',
    ogDescription: 'Flat monthly rates for unlimited video editing. Dedicated editor, 24-48h turnaround, zero risk.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/about': {
    path: '/about',
    pageName: 'About Us',
    seoTitle: 'About FEVIQO Studio | Performance Creative & Video Editing Studio',
    metaDescription: 'Learn about FEVIQO performance creative studio, our global team of senior editors, and our mission to help brands and creators produce video at scale.',
    focusKeyword: 'FEVIQO studio',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.BRAND,
    canonicalUrl: 'https://feviqo.com/about',
    ogTitle: 'About FEVIQO Studio — Performance Creative Studio',
    ogDescription: 'Built for what’s next. FEVIQO powers video content creation for global brands, creators, and marketing agencies.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Organization',
  },
  '/booking': {
    path: '/booking',
    pageName: 'Booking Call',
    seoTitle: 'Book a Creative Strategy Call | FEVIQO Studio',
    metaDescription: 'Book a 15-minute creative strategy call with FEVIQO to discuss your video editing workflow, brand goals, or agency pod requirements.',
    focusKeyword: 'book video editing strategy call',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.COMMERCIAL_INTENT,
    canonicalUrl: 'https://feviqo.com/booking',
    ogTitle: 'Book a Strategy Call — FEVIQO Studio',
    ogDescription: 'Discuss your video editing needs with our creative director.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow',
    schemaType: 'Service',
  },
  '/case-studies': {
    path: '/case-studies',
    pageName: 'Case Studies',
    seoTitle: 'Video Editing Case Studies & Brand Results | FEVIQO Studio',
    metaDescription: 'Read how brands, YouTubers, and marketing agencies scaled revenue, watch time, and ROAS with FEVIQO video editing pods.',
    focusKeyword: 'video editing case studies',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.COMMERCIAL_INTENT,
    canonicalUrl: 'https://feviqo.com/case-studies',
    ogTitle: 'FEVIQO Case Studies — Client Growth & Results',
    ogDescription: 'Real results from brands and creators using FEVIQO flat-rate video editing services.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/testimonials': {
    path: '/testimonials',
    pageName: 'Testimonials',
    seoTitle: 'Client Reviews & Creator Testimonials | FEVIQO Studio',
    metaDescription: 'Read verified reviews and testimonials from top YouTubers, agency owners, and e-commerce founders using FEVIQO.',
    focusKeyword: 'FEVIQO video editing reviews',
    secondaryKeywords: GLOBAL_KEYWORD_TAXONOMY.BRAND,
    canonicalUrl: 'https://feviqo.com/testimonials',
    ogTitle: 'FEVIQO Reviews & Creator Testimonials',
    ogDescription: 'What creators and founders say about FEVIQO unlimited video editing services.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaType: 'Service',
  },
  '/drama-platform-moved': {
    path: '/drama-platform-moved',
    pageName: 'Drama Platform Moved',
    seoTitle: 'Our Turkish Drama Platform Has Moved | FEVIQO',
    metaDescription: 'FEVIQO has moved its Turkish drama experience and memberships to our new dedicated platform at https://feviqo.site/. FEVIQO.COM now focuses exclusively on video editing and creative services.',
    focusKeyword: 'FEVIQO Turkish drama platform moved',
    secondaryKeywords: ['feviqo.site', 'FEVIQO platform migration'],
    canonicalUrl: 'https://feviqo.com/drama-platform-moved',
    ogTitle: 'Our Turkish Drama Platform Has Moved — FEVIQO',
    ogDescription: 'All Turkish dramas, episodes, and memberships are now available on our new dedicated platform at https://feviqo.site/.',
    ogImage: 'https://feviqo.com/HEADER-removebg-preview.png',
    robots: 'noindex, follow',
    schemaType: 'WebSite',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    pageName: 'Privacy Policy',
    seoTitle: 'Privacy Policy & Cookie Disclosure | FEVIQO',
    metaDescription: 'Read how FEVIQO handles personal information, cookies, web beacons, third-party advertising partners, and opt-out controls.',
    focusKeyword: 'FEVIQO privacy policy',
    secondaryKeywords: ['privacy policy', 'cookies', 'opt-out', 'data protection'],
    canonicalUrl: 'https://feviqo.com/privacy-policy',
    ogTitle: 'Privacy Policy & Cookie Disclosure — FEVIQO',
    ogDescription: 'Learn how FEVIQO protects user privacy and handles website cookies.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'WebSite',
  },
  '/privacy': {
    path: '/privacy',
    pageName: 'Privacy Policy',
    seoTitle: 'Privacy Policy & Cookie Disclosure | FEVIQO',
    metaDescription: 'Read how FEVIQO handles personal information, website data, cookies, and privacy requests.',
    focusKeyword: 'FEVIQO privacy policy',
    secondaryKeywords: ['privacy', 'data protection', 'cookies'],
    canonicalUrl: 'https://feviqo.com/privacy-policy',
    ogTitle: 'Privacy Policy — FEVIQO',
    ogDescription: 'Information about FEVIQO privacy practices and cookies.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'noindex, follow',
    schemaType: 'WebSite',
  },
  '/terms': {
    path: '/terms',
    pageName: 'Terms of Service',
    seoTitle: 'Terms of Service | FEVIQO',
    metaDescription: 'Read the Terms of Service governing FEVIQO unlimited video editing subscriptions, client portal usage, and website access.',
    focusKeyword: 'FEVIQO terms of service',
    secondaryKeywords: ['terms of service', 'video editing service terms', 'client agreement'],
    canonicalUrl: 'https://feviqo.com/terms',
    ogTitle: 'Terms of Service — FEVIQO',
    ogDescription: 'Terms governing use of FEVIQO video editing services, FEVIQO Flow, and feviqo.com.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'WebSite',
  },
  '/dmca': {
    path: '/dmca',
    pageName: 'DMCA & Copyright Policy',
    seoTitle: 'DMCA & Copyright Policy | FEVIQO',
    metaDescription: 'Read FEVIQO.COM intellectual property standards, DMCA copyright compliance, and takedown notice instructions.',
    focusKeyword: 'FEVIQO DMCA policy',
    secondaryKeywords: ['DMCA', 'copyright policy', 'takedown notice'],
    canonicalUrl: 'https://feviqo.com/dmca',
    ogTitle: 'DMCA & Copyright Policy — FEVIQO',
    ogDescription: 'Copyright compliance and DMCA takedown request instructions for FEVIQO.COM.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'WebSite',
  },
  '/disclaimer': {
    path: '/disclaimer',
    pageName: 'Disclaimer',
    seoTitle: 'Disclaimer | FEVIQO',
    metaDescription: 'Read FEVIQO.COM service, portfolio performance, external link, and compliance disclaimer.',
    focusKeyword: 'FEVIQO disclaimer',
    secondaryKeywords: ['agency disclaimer', 'portfolio disclaimer', 'external links'],
    canonicalUrl: 'https://feviqo.com/disclaimer',
    ogTitle: 'Disclaimer — FEVIQO',
    ogDescription: 'Read FEVIQO.COM service and compliance disclaimer.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'WebSite',
  },
  '/contact': {
    path: '/contact',
    pageName: 'Contact Us',
    seoTitle: 'Contact Us | FEVIQO',
    metaDescription: 'Contact the FEVIQO video editing agency, client support team, or compliance desk via email or our online contact form.',
    focusKeyword: 'contact FEVIQO',
    secondaryKeywords: ['contact feviqo', 'video editing agency contact', 'support'],
    canonicalUrl: 'https://feviqo.com/contact',
    ogTitle: 'Contact Us — FEVIQO',
    ogDescription: 'Reach the FEVIQO video production studio and support team directly.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'WebSite',
  },
  '/platform': {
    path: '/platform',
    pageName: 'FEVIQO Flow Platform',
    seoTitle: 'FEVIQO Flow Platform | Video Editing Workspace',
    metaDescription: 'Access the FEVIQO Flow workspace for managing video editing requests, projects, and review workflows.',
    focusKeyword: 'FEVIQO Flow platform',
    secondaryKeywords: ['video editing client portal', 'video project management'],
    canonicalUrl: 'https://feviqo.com/platform',
    ogTitle: 'FEVIQO Flow Platform',
    ogDescription: 'Manage video editing requests, projects, and reviews in FEVIQO Flow.',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'index, follow',
    schemaType: 'Service',
  },
  '/admin': {
    path: '/admin',
    pageName: 'Admin Portal',
    seoTitle: 'FEVIQO Admin Portal',
    metaDescription: 'FEVIQO Internal Administration and Agency Project Portal.',
    focusKeyword: 'admin',
    secondaryKeywords: [],
    canonicalUrl: 'https://feviqo.com/admin',
    ogTitle: 'FEVIQO Admin Portal',
    ogDescription: 'Internal Agency Management System',
    ogImage: 'https://feviqo.com/feviqo1.png',
    robots: 'noindex, nofollow',
    schemaType: 'WebSite',
  },
};

const STORAGE_KEY = 'feviqo_seo_overrides_v1';

function formatCanonicalUrl(url: string): string {
  if (!url) return 'https://feviqo.com/';
  try {
    const u = new URL(url);
    if (u.pathname !== '/' && u.pathname.endsWith('/')) {
      u.pathname = u.pathname.slice(0, -1);
    }
    u.protocol = 'https:';
    u.host = 'feviqo.com';
    return u.toString();
  } catch {
    return url;
  }
}

export function getSEOConfigForPath(pathname: string): PageSEOConfig {
  let cleanPath = (pathname || '/').split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }

  let savedOverrides: Record<string, PageSEOConfig> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      savedOverrides = JSON.parse(raw);
    }
  } catch {
    // fallback
  }

  if (savedOverrides[cleanPath]) {
    const cfg = savedOverrides[cleanPath];
    return { ...cfg, canonicalUrl: formatCanonicalUrl(cfg.canonicalUrl) };
  }

  if (DEFAULT_PAGE_SEO[cleanPath]) {
    const cfg = DEFAULT_PAGE_SEO[cleanPath];
    return { ...cfg, canonicalUrl: formatCanonicalUrl(cfg.canonicalUrl) };
  }

  // Canonical agency route aliases
  const canonicalAliasTargets: Record<string, string> = {
    '/for-creators': '/creators',
    '/for-business': '/business',
    '/for-agencies': '/agencies',
    '/flow': '/admin',
  };
  const aliasTarget = canonicalAliasTargets[cleanPath];
  if (aliasTarget && DEFAULT_PAGE_SEO[aliasTarget]) {
    const cfg = DEFAULT_PAGE_SEO[aliasTarget];
    return { ...cfg, canonicalUrl: formatCanonicalUrl(cfg.canonicalUrl) };
  }

  if (cleanPath.startsWith('/admin/') || cleanPath.startsWith('/flow/')) {
    const cfg = DEFAULT_PAGE_SEO['/admin'];
    return { ...cfg, path: cleanPath };
  }

  // Unknown URLs return 404 from server and non-indexable metadata
  return {
    path: cleanPath,
    pageName: 'Unknown Route',
    seoTitle: `Page Not Found | ${BRAND_SYSTEM.name}`,
    metaDescription: 'This FEVIQO page could not be found.',
    focusKeyword: 'page not found',
    secondaryKeywords: [],
    canonicalUrl: 'https://feviqo.com/',
    ogTitle: `Page Not Found | ${BRAND_SYSTEM.name}`,
    ogDescription: 'This FEVIQO page could not be found.',
    ogImage: BRAND_SYSTEM.defaultOgImage,
    robots: 'noindex, follow',
    schemaType: 'WebSite',
  };
}

export function saveSEOConfigForPath(pathname: string, config: PageSEOConfig): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const savedOverrides: Record<string, PageSEOConfig> = raw ? JSON.parse(raw) : {};
    savedOverrides[pathname] = config;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedOverrides));
  } catch (e) {
    console.error('Failed to save SEO config', e);
  }
}

export {
  pingSearchEnginesForReindexing,
  getSearchEnginePingHistory,
} from './seoIndexingService';
export type { SearchEnginePingOptions, SearchEnginePingResult } from './seoIndexingService';
