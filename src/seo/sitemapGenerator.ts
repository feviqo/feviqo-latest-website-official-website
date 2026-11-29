import { DEFAULT_PAGE_SEO } from './seoStore';
import fs from 'fs';
import path from 'path';

const SITE_ORIGIN = 'https://feviqo.com';

interface VideoXmlInfo {
  thumbnail: string;
  title: string;
  description: string;
  contentLoc: string;
  duration?: string;
  pubDate?: string;
}

function escapeXml(unsafe: string): string {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatUrlNode(
  urlPath: string,
  priority: string = '0.9',
  changefreq: string = 'weekly',
  lastmod: string = new Date().toISOString().split('T')[0],
  imageLoc?: string,
  imageTitle?: string,
  videoInfo?: VideoXmlInfo
): string {
  let normalizedPath = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  if (normalizedPath !== '/' && normalizedPath.endsWith('/')) {
    normalizedPath = normalizedPath.slice(0, -1);
  }
  const fullLoc = `${SITE_ORIGIN}${normalizedPath}`;

  let node = `  <url>\n`;
  node += `    <loc>${escapeXml(fullLoc)}</loc>\n`;
  node += `    <lastmod>${lastmod}</lastmod>\n`;
  node += `    <changefreq>${changefreq}</changefreq>\n`;
  node += `    <priority>${priority}</priority>\n`;

  if (imageLoc) {
    node += `    <image:image>\n`;
    node += `      <image:loc>${escapeXml(imageLoc)}</image:loc>\n`;
    if (imageTitle) {
      node += `      <image:title>${escapeXml(imageTitle)}</image:title>\n`;
    }
    node += `    </image:image>\n`;
  }

  if (videoInfo) {
    node += `    <video:video>\n`;
    node += `      <video:thumbnail_loc>${escapeXml(videoInfo.thumbnail)}</video:thumbnail_loc>\n`;
    node += `      <video:title>${escapeXml(videoInfo.title)}</video:title>\n`;
    node += `      <video:description>${escapeXml(videoInfo.description)}</video:description>\n`;
    node += `      <video:player_loc>${escapeXml(fullLoc)}</video:player_loc>\n`;
    node += `      <video:content_loc>${escapeXml(videoInfo.contentLoc)}</video:content_loc>\n`;
    node += `      <video:duration>${videoInfo.duration || '45'}</video:duration>\n`;
    node += `      <video:publication_date>${videoInfo.pubDate || '2026-10-08T18:00:00+00:00'}</video:publication_date>\n`;
    node += `      <video:family_friendly>YES</video:family_friendly>\n`;
    node += `    </video:video>\n`;
  }

  node += `  </url>\n`;
  return node;
}

/**
 * Single Master Sitemap Generator (sitemap.xml)
 * Exclusively outputs valid, indexable FEVIQO.COM agency URLs.
 */
const DEFAULT_SITE_LASTMOD = '2026-11-28';

export function generateSitemapXml(): string {
  const seenUrls = new Set<string>();
  const defaultLastmod = DEFAULT_SITE_LASTMOD;

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n`;
  xml += `        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n`;

  const addNode = (
    urlPath: string,
    priority: string = '0.9',
    changefreq: string = 'weekly',
    lastmod: string = defaultLastmod,
    imageLoc?: string,
    imageTitle?: string,
    videoInfo?: VideoXmlInfo
  ) => {
    let normalizedPath = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
    if (normalizedPath !== '/' && normalizedPath.endsWith('/')) {
      normalizedPath = normalizedPath.slice(0, -1);
    }
    if (seenUrls.has(normalizedPath)) return;
    seenUrls.add(normalizedPath);
    xml += formatUrlNode(normalizedPath, priority, changefreq, lastmod, imageLoc, imageTitle, videoInfo);
  };

  const priorityFirstRoutes = [
    '/',
    '/unlimited-editing',
    '/pricing',
    '/gallery',
    '/creators',
    '/business',
    '/agencies',
    '/booking',
    '/case-studies',
    '/testimonials',
    '/platform',
    '/about',
  ];

  const allRouteKeys = [
    ...priorityFirstRoutes.filter((r) => Boolean(DEFAULT_PAGE_SEO[r])),
    ...Object.keys(DEFAULT_PAGE_SEO).filter((r) => !priorityFirstRoutes.includes(r)),
  ];

  allRouteKeys.forEach((routeKey) => {
    const config = DEFAULT_PAGE_SEO[routeKey];
    // Never advertise routes marked noindex (such as /admin, /flow, /drama-platform-moved)
    if (config?.robots?.toLowerCase().includes('noindex')) return;

    let priority = '0.85';
    let changefreq = 'weekly';

    if (routeKey === '/') {
      priority = '1.0';
      changefreq = 'daily';
    } else if (['/unlimited-editing', '/pricing', '/gallery', '/booking'].includes(routeKey)) {
      priority = '0.95';
    } else if (['/privacy', '/privacy-policy', '/terms', '/dmca', '/disclaimer', '/contact'].includes(routeKey)) {
      priority = '0.5';
      changefreq = 'monthly';
    }

    let videoInfo: VideoXmlInfo | undefined = undefined;
    if (routeKey === '/') {
      videoInfo = {
        thumbnail: 'https://feviqo.com/HEADER-removebg-preview.png',
        title: 'FEVIQO Unlimited Video Editing Showreel',
        description: 'High-converting creator hooks, brand edits, and performance ad creative samples from FEVIQO.',
        contentLoc: 'https://stream.mux.com/1SOwsPef4cWsfimczylaL5ulTCrpulBV1QG7KAmK77M.m3u8',
        duration: '45',
      };
    }

    addNode(
      routeKey,
      priority,
      changefreq,
      defaultLastmod,
      config?.ogImage,
      config?.seoTitle,
      videoInfo
    );
  });

  xml += `</urlset>\n`;
  return xml;
}

// Backward compatibility exports
export function generateMainSitemapXml(): string {
  return generateSitemapXml();
}

export function generateSitemapIndexXml(): string {
  return generateSitemapXml();
}

/**
 * Automatically regenerates single sitemap.xml on disk
 */
export function updateSitemapFiles(): void {
  try {
    const publicDir = path.join(process.cwd(), 'public');
    const xml = generateSitemapXml();

    const publicSitemapPath = path.join(publicDir, 'sitemap.xml');
    const existingPublic = fs.existsSync(publicSitemapPath)
      ? fs.readFileSync(publicSitemapPath, 'utf-8')
      : '';
    if (existingPublic !== xml) {
      fs.writeFileSync(publicSitemapPath, xml, 'utf-8');
    }

    const distDir = path.join(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      const distSitemapPath = path.join(distDir, 'sitemap.xml');
      const existingDist = fs.existsSync(distSitemapPath)
        ? fs.readFileSync(distSitemapPath, 'utf-8')
        : '';
      if (existingDist !== xml) {
        fs.writeFileSync(distSitemapPath, xml, 'utf-8');
      }
    }

    // Clean up any stale sub-sitemap files in public/ if they exist
    const staleFiles = [
      'sitemap-index.xml',
      'sitemap_index.xml',
      'sitemap-main.xml',
      'sitemap-episodes.xml',
      'sitemap-trending.xml',
    ];
    staleFiles.forEach((file) => {
      const p = path.join(publicDir, file);
      if (fs.existsSync(p)) {
        try { fs.unlinkSync(p); } catch {}
      }
    });
  } catch (err) {
    console.error('Failed to write sitemap file:', err);
  }
}

export function updateSitemapFile(): void {
  updateSitemapFiles();
}
