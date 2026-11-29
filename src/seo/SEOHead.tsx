import React, { useEffect } from 'react';
import { getSEOConfigForPath } from './seoStore';

interface SEOHeadProps {
  pathname: string;
  overrideConfig?: Partial<ReturnType<typeof getSEOConfigForPath>>;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ pathname, overrideConfig }) => {
  const baseConfig = getSEOConfigForPath(pathname);
  const config = { ...baseConfig, ...overrideConfig };

  useEffect(() => {
    // 1. Title
    document.title = config.seoTitle;

    // 2. Helper to set/update meta tag
    const setMeta = (attrName: string, attrVal: string, contentVal: string) => {
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', contentVal);
    };

    // 3. Meta Keywords directive
    const allKeywords = [config.focusKeyword, ...(config.secondaryKeywords || [])].filter(Boolean).join(', ');
    if (allKeywords) {
      setMeta('name', 'keywords', allKeywords);
    }

    // 4. Meta directives
    setMeta('name', 'description', config.metaDescription);
    setMeta('name', 'robots', config.robots);

    // 5. OpenGraph Tags
    setMeta('property', 'og:title', config.ogTitle);
    setMeta('property', 'og:description', config.ogDescription);
    setMeta('property', 'og:url', config.canonicalUrl);
    setMeta('property', 'og:image', config.ogImage);
    setMeta('property', 'og:image:secure_url', config.ogImage);
    setMeta('property', 'og:type', 'website');

    // 6. Twitter / X Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', config.ogTitle);
    setMeta('name', 'twitter:description', config.ogDescription);
    setMeta('name', 'twitter:image', config.ogImage);

    // 7. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', config.canonicalUrl);

    // 8. JSON-LD Dynamic Schema Script (reuse server-injected script to avoid duplicate Schema graphs)
    let jsonLdScript =
      document.getElementById('feviqo-server-jsonld') ||
      document.getElementById('feviqo-dynamic-jsonld');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.setAttribute('type', 'application/ld+json');
      jsonLdScript.setAttribute('id', 'feviqo-server-jsonld');
      document.head.appendChild(jsonLdScript);
    }

    const schemaGraph: any[] = [
      {
        "@type": "WebSite",
        "@id": "https://feviqo.com/#website",
        "url": "https://feviqo.com",
        "name": "FEVIQO",
        "alternateName": ["FEVIQO Video Editing", "FEVIQO Agency", "FEVIQO Studio"],
        "description": "FEVIQO - Unlimited Video Editing Service & Creative Post-Production Agency for Brands and Creators."
      },
      {
        "@type": "Organization",
        "@id": "https://feviqo.com/#organization",
        "name": "FEVIQO",
        "legalName": "FEVIQO Unlimited Video Editing Studio",
        "url": "https://feviqo.com",
        "logo": "https://feviqo.com/feviqo1.png",
        "image": "https://feviqo.com/HEADER-removebg-preview.png",
        "email": "partner@feviqo.com",
        "disambiguatingDescription": "FEVIQO is a digital video editing agency, creative studio, and post-production platform for creators, brands, and marketing agencies. FEVIQO is NOT an adhesive or glue product.",
        "knowsAbout": [
          "Video Editing",
          "Content Creation",
          "YouTube Video Editing",
          "TikTok Video Editing",
          "Post Production",
          "Video Marketing",
          "Performance Ads",
          "Performance Ads Video Editing",
          "YouTube Content Production",
          "Unlimited Video Editing Subscription",
          "Flat-Rate Monthly Video Editors"
        ]
      }
    ];

    if (pathname === '/' || pathname === '') {
      schemaGraph.push({
        "@type": "VideoObject",
        "@id": "https://feviqo.com/#video",
        "name": "FEVIQO Unlimited Video Editing Showreel",
        "description": "High-converting creator hooks, luxury villa walkthroughs, performance ad creative samples, and motion graphics edited by FEVIQO dedicated editors.",
        "thumbnailUrl": [
          "https://feviqo.com/HEADER-removebg-preview.png"
        ],
        "uploadDate": "2026-01-15T08:00:00+00:00",
        "contentUrl": "https://stream.mux.com/hQglpqXvqnXLQq57m01p5dRGsGT3JQjUxJZX4sc02pfWs.m3u8",
        "embedUrl": "https://feviqo.com/",
        "duration": "PT0M45S",
        "isFamilyFriendly": true,
        "mainEntityOfPage": "https://feviqo.com/",
        "publisher": {
          "@id": "https://feviqo.com/#organization"
        }
      });
    } else if (config.schemaType === 'Service') {
      schemaGraph.push({
        "@type": "Service",
        "@id": `${config.canonicalUrl}#service`,
        "name": config.seoTitle,
        "serviceType": "Video Editing & Post Production",
        "provider": {
          "@id": "https://feviqo.com/#organization"
        },
        "description": config.metaDescription
      });
    }

    if (config.customJsonLd) {
      try {
        const parsed = JSON.parse(config.customJsonLd);
        schemaGraph.push(parsed);
      } catch {
        // ignore invalid JSON
      }
    }

    jsonLdScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": schemaGraph
    });
  }, [pathname, config]);

  return null;
};

export default SEOHead;
