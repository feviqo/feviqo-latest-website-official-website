import { getSEOConfigForPath } from './seoStore';

function escapeAttr(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function transformHTMLForRoute(html: string, reqPath: string): string {
  let cleanPath = (reqPath || '/').split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }
  const config = getSEOConfigForPath(cleanPath);

  let transformed = html;

  // 1. Title
  transformed = transformed.replace(
    /<title>.*?<\/title>/i,
    `<title>${escapeHtmlText(config.seoTitle)}</title>`
  );

  // 2. Meta description
  transformed = transformed.replace(
    /<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(config.metaDescription)}" />`
  );

  // 2b. Meta keywords
  const keywordsStr =
    config.secondaryKeywords && config.secondaryKeywords.length > 0
      ? [config.focusKeyword, ...config.secondaryKeywords].join(', ')
      : config.focusKeyword;

  if (/<meta\s+name=["']keywords["']/i.test(transformed)) {
    transformed = transformed.replace(
      /<meta\s+name=["']keywords["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="keywords" content="${escapeAttr(keywordsStr)}" />`
    );
  } else {
    transformed = transformed.replace(
      '</head>',
      `  <meta name="keywords" content="${escapeAttr(keywordsStr)}" />\n  </head>`
    );
  }

  // 3. OpenGraph Title, Description, URL, Image, Type
  transformed = transformed.replace(
    /<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(config.ogTitle)}" />`
  );
  transformed = transformed.replace(
    /<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(config.ogDescription)}" />`
  );
  transformed = transformed.replace(
    /<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(config.canonicalUrl)}" />`
  );
  transformed = transformed.replace(
    /<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(config.ogImage)}" />\n  <meta property="og:image:secure_url" content="${escapeAttr(config.ogImage)}" />`
  );

  // 3b. Twitter / X Cards Title, Description, Image
  transformed = transformed.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(config.ogTitle)}" />`
  );
  transformed = transformed.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(config.ogDescription)}" />`
  );
  transformed = transformed.replace(
    /<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(config.ogImage)}" />`
  );

  transformed = transformed.replace(
    /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:type" content="website" />`
  );

  // 4. Inject Canonical Link & Robots Indexing Tags
  transformed = transformed.replace(/<meta\s+name=["']robots["']\s+content=["'][\s\S]*?["']\s*\/?>/gi, '');
  transformed = transformed.replace(/<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/gi, '');
  transformed = transformed.replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');

  const canonicalTag = `<link rel="canonical" href="${escapeAttr(config.canonicalUrl)}" />`;
  const robotsTag = `<meta name="robots" content="${escapeAttr(config.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')}" />`;
  transformed = transformed.replace('</head>', `  ${robotsTag}\n  ${canonicalTag}\n  </head>`);

  // 5. Inject Clean Agency JSON-LD Schema
  const schemaObj: any = {
    "@context": "https://schema.org",
    "@graph": [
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
        "alternateName": ["Feviqo", "FEVIQO Video", "FEVIQO Media", "FEVIQO Editing Agency"],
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
        ],
        "sameAs": [
          "https://www.youtube.com/@feviqo",
          "https://www.instagram.com/feviqo.co/",
          "https://www.facebook.com/people/Feviqo/61588711067413/",
          "https://www.linkedin.com/company/feviqo/"
        ]
      }
    ]
  };

  if (cleanPath === '/' || cleanPath === '') {
    schemaObj["@graph"].push({
      "@type": "VideoObject",
      "@id": "https://feviqo.com/#video",
      "name": "FEVIQO Unlimited Video Editing Showreel",
      "description": "High-converting creator hooks, luxury villa walkthroughs, performance ad creative samples, and motion graphics edited by FEVIQO dedicated editors.",
      "thumbnailUrl": ["https://feviqo.com/HEADER-removebg-preview.png"],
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
    schemaObj["@graph"].push({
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

  const jsonLdScript = `<script type="application/ld+json" id="feviqo-server-jsonld">${JSON.stringify(schemaObj)}</script>`;
  transformed = transformed.replace('</head>', `  ${jsonLdScript}\n  </head>`);

  // Strip any legacy boot loader or duplicate noscript block
  transformed = transformed.replace(/<div id="feviqo-ssr-shell"[\s\S]*?<\/main><\/div>/gi, '');
  transformed = transformed.replace(/<!--FEVIQO_BOOT_SEO_START-->[\s\S]*?<!--FEVIQO_BOOT_SEO_END-->/gi, '');
  transformed = transformed.replace(/<div class="feviqo-boot-seo">[\s\S]*?<\/nav><\/div>/gi, '');
  transformed = transformed.replace(/<noscript id="feviqo-noscript-fallback">[\s\S]*?<\/noscript>/gi, '');

  const isMigrationRoute = cleanPath === '/drama-platform-moved';
  const noscriptFallback = isMigrationRoute
    ? `<noscript id="feviqo-noscript-fallback"><div style="max-width:760px;margin:0 auto;padding:40px 20px;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;"><h1>Our Turkish Drama Platform Has Moved</h1><p>FEVIQO's Turkish drama platform has moved! All Turkish dramas, episodes, and memberships are now available on our new dedicated platform.</p><p><a href="https://feviqo.site/">VISIT THE NEW FEVIQO PLATFORM</a> · <a href="https://feviqo.site/">Continue to FEVIQO.SITE</a></p><p><a href="https://feviqo.com/">Return to FEVIQO.COM Video Editing Agency</a></p></div></noscript>`
    : `<noscript id="feviqo-noscript-fallback"><div style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;"><h1>${escapeHtmlText(config.seoTitle)}</h1><p>${escapeHtmlText(config.metaDescription)}</p><nav aria-label="FEVIQO Navigation"><a href="https://feviqo.com/">FEVIQO Home</a> · <a href="https://feviqo.com/unlimited-editing">Unlimited Video Editing</a> · <a href="https://feviqo.com/pricing">Pricing</a> · <a href="https://feviqo.com/gallery">Video Gallery</a> · <a href="https://feviqo.com/creators">For Creators</a> · <a href="https://feviqo.com/business">For Businesses</a> · <a href="https://feviqo.com/agencies">For Agencies</a> · <a href="https://feviqo.com/booking">Book a Call</a> · <a href="https://feviqo.com/about">About FEVIQO</a> · <a href="https://feviqo.com/contact">Contact</a> · <a href="https://feviqo.com/sitemap.xml">Sitemap</a></nav></div></noscript>`;

  transformed = transformed.replace('</body>', `  ${noscriptFallback}\n  </body>`);

  return transformed;
}
