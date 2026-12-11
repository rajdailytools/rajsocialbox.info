import { useEffect, useRef, useState } from 'react';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

interface AdsterraBannerIframeProps {
  unitName: string;
  adKey: string;
  scriptUrl: string;
  width: number;
  height: number;
}

/**
 * Isolates Adsterra `atOptions` banner scripts inside an exact-dimension same-origin iframe (`srcDoc`)
 * so multiple banner units never collide on global `window.atOptions`, synchronous `document.write`
 * calls succeed across SPA route transitions, and layout shift (CLS) is prevented.
 */
function AdsterraBannerIframe({
  unitName,
  adKey,
  scriptUrl,
  width,
  height,
}: AdsterraBannerIframeProps) {
  const srcDoc = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${width}px;
        height: ${height}px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script><script data-cfasync="false" src="${scriptUrl}"></script>
  </body>
</html>`;

  return (
    <iframe
      title={`Advertisement (${unitName})`}
      srcDoc={srcDoc}
      width={width}
      height={height}
      scrolling="no"
      frameBorder={0}
      loading="lazy"
      className="block border-0 overflow-hidden bg-transparent shrink-0"
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  );
}

/**
 * 1. ADSTERRA 160x300 BANNER (Ad Unit: 160x300_1)
 * Placement: Desktop sidebar advertising area only (>= 1024px) so narrow mobile layouts are never forced or overflowed.
 */
export function AdsterraSidebarBanner160x300({ className = '' }: { className?: string }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (!isDesktop) {
    return null;
  }

  return (
    <aside
      aria-label="Sidebar Advertisement"
      data-ad-unit="160x300_1"
      className={`rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-4 rsb-card-shadow flex flex-col items-center ${className}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-purple-300/65 mb-3">
        Advertisement
      </span>
      <div className="w-[160px] h-[300px] overflow-hidden flex items-center justify-center rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B]">
        <AdsterraBannerIframe
          unitName="160x300_1"
          adKey="b40062763ee3b9de7b8a9e031955e33f"
          scriptUrl="https://bicea.org/22/b40062763ee3b9de7b8a9e031955e33f"
          width={160}
          height={300}
        />
      </div>
    </aside>
  );
}

/**
 * 2. ADSTERRA 300x250 BANNER (Ad Unit: 300x250_1)
 * Placement: Below introduction or first major content section with clean spacing.
 */
export function AdsterraBanner300x250({ className = '' }: { className?: string }) {
  return (
    <aside
      aria-label="Advertisement"
      data-ad-unit="300x250_1"
      className={`w-full flex flex-col items-center justify-center my-8 overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[348px] rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 py-4 px-2 sm:px-5 rsb-card-shadow flex flex-col items-center">
        <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-purple-300/65 mb-3">
          Advertisement
        </span>
        <div className="w-[300px] max-w-full h-[250px] overflow-hidden flex items-center justify-center rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B]">
          <AdsterraBannerIframe
            unitName="300x250_1"
            adKey="6c73dc7b042c3060868b52bb3941dfa3"
            scriptUrl="https://bicea.org/22/6c73dc7b042c3060868b52bb3941dfa3"
            width={300}
            height={250}
          />
        </div>
      </div>
    </aside>
  );
}

/**
 * 3. ADSTERRA 320x50 MOBILE BANNER (Ad Unit: 320x50_1)
 * Placement: Mobile-friendly content area (< 768px), zero horizontal overflow, exact 320x50 dimensions preserved.
 */
export function AdsterraMobileBanner320x50({ className = '' }: { className?: string }) {
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (!isMobile) {
    return null;
  }

  return (
    <aside
      aria-label="Mobile Advertisement"
      data-ad-unit="320x50_1"
      className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center my-6 ${className}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-purple-300/65 mb-2">
        Advertisement
      </span>
      <div className="w-[320px] max-w-full h-[50px] overflow-hidden flex items-center justify-center rounded-xl border border-purple-100/90 dark:border-purple-800/50 bg-white dark:bg-[#1F143A]">
        <AdsterraBannerIframe
          unitName="320x50_1"
          adKey="96290bcaa50fc70e1fc93a6d96ff8e48"
          scriptUrl="https://bicea.org/22/96290bcaa50fc70e1fc93a6d96ff8e48"
          width={320}
          height={50}
        />
      </div>
    </aside>
  );
}

const NATIVE_BANNER_SCRIPT_URL = 'https://bicea.org/21/09dba6b0d63b3688d19452cb1b3787a2';
const NATIVE_BANNER_CONTAINER_ID = 'container-09dba6b0d63b3688d19452cb1b3787a2';

/**
 * 4. ADSTERRA NATIVE BANNER (Ad Unit: NativeBanner_1)
 * Placement: Naturally between content sections, responsive container, exact unmodified container ID.
 * Deduplicates script loading cleanly across route transitions.
 */
export function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const slotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slotEl = slotRef.current;
    const containerEl = containerRef.current;
    if (!slotEl || !containerEl) return;

    // Prevent duplicate NativeBanner_1 script tags in the document
    document
      .querySelectorAll(`script[src="${NATIVE_BANNER_SCRIPT_URL}"]`)
      .forEach((existing) => existing.remove());

    containerEl.innerHTML = '';

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-ad-unit', 'NativeBanner_1');
    script.src = NATIVE_BANNER_SCRIPT_URL;

    slotEl.insertBefore(script, containerEl);

    return () => {
      script.remove();
      if (containerEl) {
        containerEl.innerHTML = '';
      }
    };
  }, []);

  return (
    <aside
      aria-label="Sponsored Recommendations"
      data-ad-unit="NativeBanner_1"
      className={`w-full my-8 ${className}`}
    >
      <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-5 sm:p-6 rsb-card-shadow">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-purple-300/65">
            Advertisement
          </span>
        </div>
        <div ref={slotRef} className="w-full min-h-[120px] overflow-x-hidden">
          <div ref={containerRef} id={NATIVE_BANNER_CONTAINER_ID} />
        </div>
      </div>
    </aside>
  );
}
