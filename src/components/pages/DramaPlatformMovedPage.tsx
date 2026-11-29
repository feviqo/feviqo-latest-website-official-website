import React, { useEffect } from 'react';
import { ArrowRight, ExternalLink, ArrowLeft } from 'lucide-react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { AppRoute } from '../../types';

interface DramaPlatformMovedPageProps {
  onBackToHome: () => void;
  onBookCall?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigatePricing?: () => void;
  onNavigateFlow?: (view?: 'login' | 'register' | 'admin') => void;
  onNavigatePage: (route: AppRoute) => void;
}

const NEW_DRAMA_PLATFORM_URL = 'https://feviqo.site/';

export const DramaPlatformMovedPage: React.FC<DramaPlatformMovedPageProps> = ({
  onBackToHome,
  onBookCall = () => {},
  onNavigateSection = () => {},
  onNavigatePricing = () => {},
  onNavigateFlow = () => {},
  onNavigatePage,
}) => {
  useEffect(() => {
    document.title = 'Our Turkish Drama Platform Has Moved | FEVIQO';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B0B0D] font-sans antialiased selection:bg-[#22C55E] selection:text-[#0B0B0D] flex flex-col">
      <Navbar
        onBookCall={onBookCall}
        onNavigateSection={onNavigateSection}
        onNavigatePricing={onNavigatePricing}
        onNavigateFlow={onNavigateFlow}
        onNavigatePage={onNavigatePage}
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="w-full max-w-2xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-5">
            FEVIQO Platform Notice
          </p>

          <h1 className="font-coolvetica text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0B0B0D] leading-[1.08] mb-6">
            Our Turkish Drama Platform Has Moved
          </h1>

          <p className="font-neue text-lg sm:text-xl font-semibold text-[#0B0B0D] leading-relaxed mb-4">
            FEVIQO&rsquo;s Turkish drama platform has moved!
          </p>

          <p className="font-neue text-base sm:text-lg text-[#4A4A5A] leading-relaxed max-w-xl mx-auto mb-3">
            All Turkish dramas, episodes, and memberships are now available on our new dedicated platform.
          </p>

          <p className="font-neue text-sm sm:text-base text-[#4A4A5A] leading-relaxed max-w-xl mx-auto mb-10">
            We&rsquo;ve moved our Turkish drama experience to a dedicated platform. You can now find Turkish dramas, Urdu-dubbed episodes, and membership access at our new website.
          </p>

          <div className="flex flex-col items-center gap-4 mb-10">
            <a
              href={NEW_DRAMA_PLATFORM_URL}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0B0B0D] font-extrabold text-sm sm:text-base tracking-wide transition-colors"
            >
              <span>VISIT THE NEW FEVIQO PLATFORM</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={NEW_DRAMA_PLATFORM_URL}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0D] hover:text-[#16A34A] underline underline-offset-4 transition-colors"
            >
              <span>Continue to FEVIQO.SITE</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="border-t border-slate-200 pt-8 max-w-lg mx-auto space-y-4">
            <p className="text-xs sm:text-sm text-[#4A4A5A] leading-relaxed">
              Your existing FEVIQO.COM account and video editing services are separate from the new drama platform.
            </p>

            <div>
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey) {
                    e.preventDefault();
                    onBackToHome();
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0B0B0D] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>Return to FEVIQO.COM Video Editing Agency</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer
        onBookCall={onBookCall}
        onGetStarted={onBookCall}
        onNavigateSection={onNavigateSection}
        onNavigatePricing={onNavigatePricing}
        onNavigateFlow={() => onNavigateFlow('login')}
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
};
