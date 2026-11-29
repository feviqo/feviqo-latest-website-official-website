/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense, ComponentType } from 'react';
import { TopAlertBar } from './components/TopAlertBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LogoMarquee } from './components/LogoMarquee';
import { ValuePillars } from './components/ValuePillars';
import { CaseStudiesSlider } from './components/CaseStudiesSlider';
import { AiToolsCarousel } from './components/AiToolsCarousel';
import { VideoGallerySection } from './components/VideoGallerySection';
import { ProcessFeatures } from './components/ProcessFeatures';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';

// Synchronous critical routes for instant zero-wait boot
import { VideoModal } from './components/VideoModal';
import { BookCallModal } from './components/BookCallModal';
import { PricingPage } from './components/PricingPage';
import { BookingPage } from './components/pages/BookingPage';
import { VideoGalleryPage } from './components/pages/VideoGalleryPage';
import { ContentCreatorsPage } from './components/pages/ContentCreatorsPage';
import { BusinessOwnersPage } from './components/pages/BusinessOwnersPage';
import { AgenciesPage } from './components/pages/AgenciesPage';
import { TestimonialsPage } from './components/pages/TestimonialsPage';
import { CaseStudiesPage } from './components/pages/CaseStudiesPage';
import { UnlimitedEditingPage } from './components/pages/UnlimitedEditingPage';
import { PlatformOverviewPage } from './components/pages/PlatformOverviewPage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { PrivacyPolicyPage } from './components/pages/PrivacyPolicyPage';
import { TermsPage } from './components/pages/TermsPage';
import { DmcaPolicyPage } from './components/pages/DmcaPolicyPage';
import { DisclaimerPage } from './components/pages/DisclaimerPage';
import { ContactPage } from './components/pages/ContactPage';
import { DramaPlatformMovedPage } from './components/pages/DramaPlatformMovedPage';

import { getSEOConfigForPath } from './seo/seoStore';
import { AppRoute, PreselectedPlan } from './types';
import { initializeAssetSync } from './services/assetService';
import { findVideoItem } from './data/videoRegistry';
import SEOHead from './seo/SEOHead';

function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (err) {
      try {
        const key = 'feviqo_lazy_chunk_reload_v2';
        const prev = Number(sessionStorage.getItem(key) || '0');
        if (Date.now() - prev > 15000) {
          sessionStorage.setItem(key, String(Date.now()));
          const u = new URL(window.location.href);
          u.searchParams.set('_fv', String(Date.now()).slice(-6));
          window.location.replace(u.toString());
        }
      } catch {}
      throw err;
    }
  });
}

// Keep internal/admin portals lazy-loaded so public bundle stays lean
const FeviqoFlowApp = lazyWithRetry(() =>
  import('./components/FeviqoFlowApp').then((m) => ({ default: m.FeviqoFlowApp }))
);
const SEOAdminModal = lazyWithRetry(() =>
  import('./components/admin/SEOAdminModal').then((m) => ({ default: m.SEOAdminModal }))
);

const SAFE_UTM_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
]);

function buildSanitizedMigrationUrl(search: string): string {
  try {
    const incoming = new URLSearchParams(search || '');
    const clean = new URLSearchParams();
    incoming.forEach((value, key) => {
      if (SAFE_UTM_PARAMS.has(key.toLowerCase()) && value.trim()) {
        clean.set(key.toLowerCase(), value.trim().slice(0, 120));
      }
    });
    const qs = clean.toString();
    return qs ? `/drama-platform-moved?${qs}` : '/drama-platform-moved';
  } catch {
    return '/drama-platform-moved';
  }
}

function isRetiredDramaPath(pathname: string, search: string = ''): boolean {
  const path = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/drama-platform-moved') return false;

  // Preserve agency portfolio video links if /watch?v=<known-agency-video>
  if (path === '/watch') {
    try {
      const params = new URLSearchParams(search || '');
      const v = params.get('v') || params.get('video');
      if (v && findVideoItem(v)) return false;
    } catch {}
    return true;
  }

  return (
    /^\/watch(\/|$)/.test(path) ||
    /^\/dramas?(\/|$)/.test(path) ||
    /^\/episodes?(\/|$)/.test(path) ||
    /^\/episode-\d+(\/|$)/.test(path) ||
    /^\/teskilat(\/|-|$)/.test(path) ||
    /^\/mehmed(\/|-|$)/.test(path) ||
    /^\/gunesin-dogdugu-yer(\/|$)/.test(path) ||
    /^\/yeralti(\/|$)/.test(path) ||
    /^\/turkish-drama(\/|$)/.test(path) ||
    /^\/memberships?(\/|$)/.test(path) ||
    /^\/account(\/|$)/.test(path) ||
    /^\/admin\/memberships(\/|$)/.test(path) ||
    /^\/admin\/automation(\/|$)/.test(path)
  );
}

function resolveRouteFromLocation(pathname: string, hash: string, search: string): AppRoute {
  const path = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  const cleanHash = (hash || '').toLowerCase();

  if (path === '/drama-platform-moved' || isRetiredDramaPath(path, search)) {
    return 'drama-platform-moved';
  }
  if (path === '/admin' || path.startsWith('/admin/') || cleanHash.includes('#admin')) return 'flow';
  if (path === '/flow' || path.startsWith('/flow/') || cleanHash.includes('#flow')) return 'flow';
  if (path === '/pricing' || cleanHash.includes('#pricing')) return 'pricing';
  if (path === '/booking' || cleanHash.includes('#booking')) return 'booking';
  if (path === '/gallery' || cleanHash.includes('#gallery')) return 'gallery';
  if (path === '/creators' || path === '/for-creators' || cleanHash.includes('#creators')) return 'creators';
  if (path === '/business' || path === '/for-business' || cleanHash.includes('#business')) return 'business';
  if (path === '/agencies' || path === '/for-agencies' || cleanHash.includes('#agencies')) return 'agencies';
  if (path === '/testimonials' || cleanHash.includes('#testimonials')) return 'testimonials';
  if (path === '/case-studies' || cleanHash.includes('#case-studies')) return 'case-studies';
  if (path === '/unlimited-editing' || cleanHash.includes('#unlimited-editing')) return 'unlimited-editing';
  if (path === '/platform' || cleanHash.includes('#platform')) return 'platform';
  if (path === '/about' || cleanHash.includes('#about')) return 'about';
  if (path === '/privacy-policy' || path === '/privacy' || cleanHash.includes('#privacy')) return 'privacy';
  if (path === '/terms' || cleanHash.includes('#terms')) return 'terms';
  if (path === '/dmca' || cleanHash.includes('#dmca')) return 'dmca';
  if (path === '/disclaimer' || cleanHash.includes('#disclaimer')) return 'disclaimer';
  if (path === '/contact' || cleanHash.includes('#contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    if (typeof window !== 'undefined') {
      return resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash,
        window.location.search
      );
    }
    return 'home';
  });

  const [flowInitialView, setFlowInitialView] = useState<'login' | 'register' | 'admin'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (
        !isRetiredDramaPath(path, window.location.search) &&
        (path === '/admin' || path.startsWith('/admin/') || hash.includes('#admin'))
      ) {
        return 'admin';
      }
    }
    return 'login';
  });

  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>('');
  const [activeVideoAspect, setActiveVideoAspect] = useState<'16/9' | '9/16'>('16/9');
  const [isBookCallModalOpen, setIsBookCallModalOpen] = useState(false);
  const [preselectedPlanForBooking, setPreselectedPlanForBooking] = useState<PreselectedPlan | null>(null);

  useEffect(() => {
    const handleUrlStateAndVideo = () => {
      const rawPath = window.location.pathname;
      const path = rawPath.toLowerCase().replace(/\/+$/, '') || '/';
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);

      // Client-side fallback for any retired drama URL (server-side returns HTTP 301)
      if (isRetiredDramaPath(path, window.location.search)) {
        const cleanMigrationUrl = buildSanitizedMigrationUrl(window.location.search);
        try {
          window.history.replaceState({ route: 'drama-platform-moved' }, '', cleanMigrationUrl);
        } catch {}
        setCurrentRoute('drama-platform-moved');
        return;
      }

      let videoQueryParam: string | null = params.get('v') || params.get('video');

      if (!videoQueryParam && hash.includes('v=')) {
        const hashSearch = hash.includes('?') ? hash.substring(hash.indexOf('?')) : hash.replace('#', '?');
        const hashParams = new URLSearchParams(hashSearch);
        videoQueryParam = hashParams.get('v') || hashParams.get('video');
      }

      if (videoQueryParam) {
        const item = findVideoItem(videoQueryParam);
        const cleanId = item ? item.id : videoQueryParam;
        setActiveVideoModal(cleanId);
        setActiveVideoTitle(item?.title || '');
        setActiveVideoAspect(item?.orientation === 'vertical' ? '9/16' : '16/9');
        setCurrentRoute('gallery');
        if (path === '/watch') {
          try {
            window.history.replaceState({ route: 'gallery', v: cleanId }, '', `/gallery?v=${encodeURIComponent(cleanId)}`);
          } catch {}
        }
        return;
      }

      const resolved = resolveRouteFromLocation(path, hash, window.location.search);
      if (resolved === 'flow' && (path === '/admin' || path.startsWith('/admin/') || hash.includes('#admin'))) {
        setFlowInitialView('admin');
      }
      setCurrentRoute(resolved);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        setIsSEOAdminOpen(prev => !prev);
      }
    };

    const handleCustomUrlNavigate = (evt: Event) => {
      const targetUrl = (evt as CustomEvent<string>)?.detail;
      if (!targetUrl || typeof targetUrl !== 'string') return;
      try {
        window.history.pushState({}, '', targetUrl);
      } catch {}
      handleUrlStateAndVideo();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleUrlStateAndVideo();
    window.addEventListener('popstate', handleUrlStateAndVideo);
    window.addEventListener('feviqo-navigate-url', handleCustomUrlNavigate);
    window.addEventListener('keydown', handleKeyDown);
    initializeAssetSync();
    return () => {
      window.removeEventListener('popstate', handleUrlStateAndVideo);
      window.removeEventListener('feviqo-navigate-url', handleCustomUrlNavigate);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Dynamic SEO title & metadata updates for agency routes
  useEffect(() => {
    const titles: Record<AppRoute, string> = {
      'home': 'FEVIQO - Unlimited Video Editing Service & Creative Agency',
      'unlimited-editing': 'Unlimited Video Editing Service - Flat Monthly Rate | FEVIQO',
      'gallery': 'Video Editing Portfolio, TikTok & YouTube Reel Samples | FEVIQO',
      'creators': 'Video Editing for YouTube, TikTok & Reels Creators | FEVIQO',
      'business': 'Video Editing for Brands, SaaS & E-Commerce Ads | FEVIQO',
      'agencies': 'White-Label Video Editing Agency Solution | FEVIQO',
      'pricing': 'Unlimited Video Editing Pricing & Plans | FEVIQO',
      'booking': 'Schedule Strategy Call - Unlimited Video Editing | FEVIQO',
      'case-studies': 'Client Case Studies & Video Editing ROI Results | FEVIQO',
      'testimonials': 'Client Reviews & Top Rated Video Editors | FEVIQO',
      'about': 'About FEVIQO - Dedicated Senior Video Editors | FEVIQO',
      'flow': 'FEVIQO Flow - Video Request Portal & Dashboard',
      'platform': 'FEVIQO Flow Portal - Manage Video Edits & Assets',
      'admin': 'FEVIQO Admin Portal - Dashboard & Client Management',
      'drama-platform-moved': 'Our Turkish Drama Platform Has Moved | FEVIQO',
      'privacy': 'Privacy Policy & Advertising Cookie Disclosure | FEVIQO',
      'terms': 'Terms of Service | FEVIQO',
      'dmca': 'DMCA & Copyright Policy | FEVIQO',
      'disclaimer': 'Disclaimer | FEVIQO',
      'contact': 'Contact Us | FEVIQO',
    };

    const pathConfig = getSEOConfigForPath(window.location.pathname);
    if (pathConfig && pathConfig.seoTitle && window.location.pathname !== '/') {
      document.title = pathConfig.seoTitle;
    } else if (titles[currentRoute]) {
      document.title = titles[currentRoute];
    }
  }, [currentRoute]);

  const navigateTo = (route: AppRoute, initialFlowView?: 'login' | 'register' | 'admin') => {
    if (route === 'admin' || initialFlowView === 'admin') {
      setCurrentRoute('flow');
      setFlowInitialView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try {
        window.history.pushState({ route: 'admin' }, '', '/admin');
      } catch {}
      return;
    }

    setCurrentRoute(route);
    if (initialFlowView) {
      setFlowInitialView(initialFlowView);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const newPath =
      route === 'home'
        ? '/'
        : route === 'privacy'
        ? '/privacy-policy'
        : `/${route}`;
    try {
      window.history.pushState({ route }, '', newPath);
    } catch {
      // ignore
    }
  };

  const handleOpenVideo = (vimeoIdOrSource: string, title?: string, aspect?: '16/9' | '9/16') => {
    const item = findVideoItem(vimeoIdOrSource);
    const videoSource = item ? (item.src || item.id) : vimeoIdOrSource;
    const cleanTitle = title || item?.title || '';
    const cleanAspect = aspect || (item?.orientation === 'vertical' ? '9/16' : '16/9');

    setActiveVideoModal(videoSource);
    setActiveVideoTitle(cleanTitle);
    setActiveVideoAspect(cleanAspect);

    try {
      const shareId = item?.id || videoSource;
      const sharePath = `/gallery?v=${encodeURIComponent(shareId)}`;
      window.history.pushState({ v: shareId }, '', sharePath);
    } catch {}
  };

  const handleCloseVideo = () => {
    setActiveVideoModal(null);
    setActiveVideoTitle('');

    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('v');
      url.searchParams.delete('video');
      url.searchParams.delete('watch');
      window.history.pushState({}, '', url.toString());
    } catch {}
  };

  const handleOpenBookCall = (plan?: any) => {
    if (plan && typeof plan === 'object' && typeof plan.name === 'string') {
      setPreselectedPlanForBooking(plan as PreselectedPlan);
    } else if (typeof plan === 'string') {
      const lower = plan.toLowerCase();
      const name = lower.includes('scale') ? 'Scale Plan' : lower.includes('in-house') || lower.includes('inhouse') ? 'In-House Studio' : 'Pro Plan';
      const id = lower.includes('scale') ? 'scale' : lower.includes('in-house') || lower.includes('inhouse') ? 'inhouse' : 'pro';
      setPreselectedPlanForBooking({ id, name, monthlyRate: 0, cycle: 'quarterly' });
    } else {
      setPreselectedPlanForBooking(null);
    }
    navigateTo('booking');
  };

  const handleCloseBookCall = () => {
    setIsBookCallModalOpen(false);
    setPreselectedPlanForBooking(null);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentRoute !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderCurrentRoute = () => {
    switch (currentRoute) {
      case 'booking':
        return (
          <BookingPage 
            preselectedPlan={preselectedPlanForBooking}
            onNavigateHome={() => navigateTo('home')}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigatePage={(route) => navigateTo(route)}
            onOpenFlow={(view) => navigateTo('flow', view)}
          />
        );

      case 'pricing':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-900 text-white font-sans selection:bg-[#22C55E] selection:text-white">
            <PricingPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onOpenFlow={(view) => navigateTo('flow', view)}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'flow':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FBFBFC] text-slate-900 font-sans selection:bg-[#22C55E] selection:text-slate-950">
            <FeviqoFlowApp 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              initialView={flowInitialView}
            />
          </div>
        );

      case 'gallery':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <VideoGalleryPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onOpenVideo={handleOpenVideo}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateSection={handleNavigateSection}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'creators':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <ContentCreatorsPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenVideo={handleOpenVideo}
              onNavigateSubpage={(subpage) => navigateTo(subpage)}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'business':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <BusinessOwnersPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenVideo={handleOpenVideo}
              onNavigateSubpage={(subpage) => navigateTo(subpage)}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'agencies':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <AgenciesPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenVideo={handleOpenVideo}
              onNavigateSubpage={(subpage) => navigateTo(subpage)}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'testimonials':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <TestimonialsPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenVideo={handleOpenVideo}
              onNavigateSection={handleNavigateSection}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'case-studies':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <CaseStudiesPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenVideo={handleOpenVideo}
              onNavigateSection={handleNavigateSection}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'unlimited-editing':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <UnlimitedEditingPage 
              onBackToHome={() => navigateTo('home')}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onOpenFlow={(view) => navigateTo('flow', view)}
              onNavigateSection={handleNavigateSection}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'platform':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <PlatformOverviewPage 
              onBackToHome={() => navigateTo('home')}
              onOpenFlow={(view) => navigateTo('flow', view)}
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateSection={handleNavigateSection}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'about':
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#070709] text-white font-sans selection:bg-[#22C55E] selection:text-white flex flex-col">
            <Navbar 
              onBookCall={handleOpenBookCall} 
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />
            <AboutUsPage 
              onBookCall={handleOpenBookCall}
              onNavigatePricing={() => navigateTo('pricing')}
            />
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );

      case 'drama-platform-moved':
        return (
          <DramaPlatformMovedPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigateSection={handleNavigateSection}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'privacy':
        return (
          <PrivacyPolicyPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'terms':
        return (
          <TermsPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'dmca':
        return (
          <DmcaPolicyPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'disclaimer':
        return (
          <DisclaimerPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'contact':
        return (
          <ContactPage
            onBackToHome={() => navigateTo('home')}
            onBookCall={handleOpenBookCall}
            onNavigatePricing={() => navigateTo('pricing')}
            onNavigateFlow={(view) => navigateTo('flow', view)}
            onNavigatePage={(route) => navigateTo(route)}
          />
        );

      case 'home':
      default:
        return (
          <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 font-sans flex flex-col selection:bg-[#22C55E] selection:text-white">
            {/* Top Banner Alert */}
            <TopAlertBar onBookCall={handleOpenBookCall} />

            {/* Main Navigation Bar */}
            <Navbar 
              onBookCall={handleOpenBookCall} 
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={(view) => navigateTo('flow', view)}
              onNavigatePage={(route) => navigateTo(route)}
            />

            {/* Main Page Content */}
            <main className="flex-1 w-full max-w-full overflow-x-hidden">
              {/* 1. Hero Section */}
              <HeroSection 
                onBookCall={handleOpenBookCall} 
                onOpenVideo={handleOpenVideo}
              />

              {/* 2. Client Logos Infinite Marquee */}
              <LogoMarquee />

              {/* 3. Value Proposition Pillars ("You Create. We Edit.") */}
              <ValuePillars onGetStarted={handleOpenBookCall} />

              {/* 4. High-Impact Case Studies ("Edits That Pay Off") */}
              <CaseStudiesSlider />

              {/* 5. Continuous AI-Powered Tools Marquee Suite */}
              <AiToolsCarousel />

              {/* 6. Video Gallery Showcase ("We Edit It All") */}
              <VideoGallerySection 
                onOpenVideo={handleOpenVideo} 
                onBookCall={handleOpenBookCall}
                onNavigateGallery={() => navigateTo('gallery')}
              />

              {/* 7. Scroll-Animated Process Features ("Video Creation Should Be Easy") */}
              <ProcessFeatures />

              {/* 8. Comparison Section ("The Video Editing Choices In 2026") */}
              <ComparisonSection 
                onChooseOption={handleOpenBookCall}
                onNavigatePricing={() => navigateTo('pricing')}
              />

              {/* 9. FAQ Section */}
              <FaqSection />

              {/* 10. Consultation & Team Booking ("Got Questions?") */}
              <BookingSection onBookCall={handleOpenBookCall} />
            </main>

            {/* 11. Unified Footer */}
            <Footer 
              onBookCall={handleOpenBookCall}
              onGetStarted={handleOpenBookCall}
              onNavigateSection={handleNavigateSection}
              onNavigatePricing={() => navigateTo('pricing')}
              onNavigateFlow={() => navigateTo('flow')}
              onNavigatePage={(route) => navigateTo(route)}
            />
          </div>
        );
    }
  };

  const [isSEOAdminOpen, setIsSEOAdminOpen] = useState(false);

  // Map AppRoute enum to canonical path
  const getPathForRoute = (route: AppRoute): string => {
    switch (route) {
      case 'home': return '/';
      case 'unlimited-editing': return '/unlimited-editing';
      case 'creators': return '/creators';
      case 'business': return '/business';
      case 'agencies': return '/agencies';
      case 'gallery': return '/gallery';
      case 'pricing': return '/pricing';
      case 'booking': return '/booking';
      case 'case-studies': return '/case-studies';
      case 'testimonials': return '/testimonials';
      case 'about': return '/about';
      case 'flow': return '/admin';
      case 'platform': return '/platform';
      case 'drama-platform-moved': return '/drama-platform-moved';
      case 'privacy': return '/privacy-policy';
      case 'terms': return '/terms';
      case 'dmca': return '/dmca';
      case 'disclaimer': return '/disclaimer';
      case 'contact': return '/contact';
      default: return '/';
    }
  };

  const seoPath = typeof window !== 'undefined'
    && currentRoute === 'home'
    && window.location.pathname !== '/'
    ? window.location.pathname
    : getPathForRoute(currentRoute);

  return (
    <>
      <SEOHead pathname={seoPath} />

      <Suspense fallback={null}>
        <div className="w-full">
          {renderCurrentRoute()}
        </div>

        {/* Admin SEO CMS Control Modal */}
        {isSEOAdminOpen && (
          <SEOAdminModal 
            isOpen={isSEOAdminOpen}
            onClose={() => setIsSEOAdminOpen(false)}
            currentPath={getPathForRoute(currentRoute)}
          />
        )}

        {/* Global Video Modal Player */}
        {activeVideoModal && (
          <VideoModal 
            vimeoId={activeVideoModal}
            videoUrl={activeVideoModal}
            title={activeVideoTitle}
            aspectRatio={activeVideoAspect}
            onClose={handleCloseVideo}
          />
        )}

        {/* Global Book a Strategy Call Modal */}
        {isBookCallModalOpen && (
          <BookCallModal 
            isOpen={isBookCallModalOpen}
            onClose={handleCloseBookCall}
            preselectedPlan={preselectedPlanForBooking}
          />
        )}
      </Suspense>

      {/* Global Cookie Consent Banner */}
      <CookieBanner />
    </>
  );
}
