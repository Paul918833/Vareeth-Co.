'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function AboutPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const fadeOverlayRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const openingRef = useRef<HTMLDivElement>(null);
  const vareethRef = useRef<HTMLDivElement>(null);
  const grandfatherRef = useRef<HTMLDivElement>(null);
  const millRef = useRef<HTMLDivElement>(null);
  const fatherRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const generationsRef = useRef<HTMLDivElement>(null);
  const meRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | undefined;

    if (!mobile) {
      lenis = new Lenis({ duration: 1.3, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis?.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    if (openingRef.current) {
      gsap.set(openingRef.current, { autoAlpha: 1 });
    }

    const laterScenes = [
      { ref: vareethRef, start: 6, end: 22 },
      { ref: grandfatherRef, start: 18, end: 36 },
      { ref: millRef, start: 32, end: 48 },
      { ref: fatherRef, start: 44, end: 60 },
      { ref: yearRef, start: 56, end: 72 },
      { ref: generationsRef, start: 68, end: 84 },
      { ref: meRef, start: 80, end: 92 },
      { ref: revealRef, start: 89, end: 100 },
    ];

    if (!mobile && containerRef.current) {
      let hasNavigated = false;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=800%',
          scrub: 1,
          pin: true,
          onLeave: () => {
            if (!hasNavigated) {
              hasNavigated = true;
              setTimeout(() => router.push('/'), 400);
            }
          },
        },
      });

      tl.to(openingRef.current, { autoAlpha: 0, y: -30, duration: 4 }, 2);
      if (scrollHintRef.current) {
        tl.to(scrollHintRef.current, { autoAlpha: 0, duration: 1.5 }, 0.5);
      }

      laterScenes.forEach(({ ref, start, end }) => {
        if (!ref.current) return;
        const fadeLen = Math.max((end - start) * 0.35, 2);
        gsap.set(ref.current, { autoAlpha: 0 });
        tl.fromTo(ref.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: fadeLen }, start).to(
          ref.current,
          { autoAlpha: 0, y: -30, duration: fadeLen },
          end - fadeLen
        );
      });

      if (fadeOverlayRef.current) {
        gsap.set(fadeOverlayRef.current, { autoAlpha: 0 });
        tl.to(fadeOverlayRef.current, { autoAlpha: 1, duration: 6 }, 95);
      }
    } else {
      if (openingRef.current) gsap.set(openingRef.current, { autoAlpha: 1, position: 'relative' });
      laterScenes.forEach(({ ref }) => {
        if (!ref.current) return;
        gsap.set(ref.current, { autoAlpha: 1, position: 'relative' });
        gsap.fromTo(
          ref.current,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1, scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
        );
      });
    }

    let moveHandler: ((e: MouseEvent) => void) | undefined;
    if (!mobile && cursorRef.current) {
      const cursor = cursorRef.current;
      moveHandler = (e: MouseEvent) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power2.out' });
      };
      window.addEventListener('mousemove', moveHandler);
      document.querySelectorAll('[data-cursor="hover"]').forEach((el) => {
        el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2.2, duration: 0.3 }));
        el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, duration: 0.3 }));
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis?.destroy();
      if (moveHandler) window.removeEventListener('mousemove', moveHandler);
    };
  }, [router]);

  return (
    <div className="bg-[#1a0f08] text-[#F5F1E8] overflow-hidden relative">
      {!isMobile && (
        <div
          ref={cursorRef}
          className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#D4AF37] pointer-events-none z-[60] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        />
      )}

      <div ref={fadeOverlayRef} className="fixed inset-0 bg-[#1a0f08] z-[70] pointer-events-none" style={{ opacity: 0 }} />

      <div
        ref={containerRef}
        className="relative"
        style={{ height: isMobile ? 'auto' : '100vh', overflow: 'hidden' }}
      >
        <div className="grain-overlay" />

        <h1 className="sr-only">
          About Vareeth &amp; Co. — Our Family&apos;s Spice-Making Legacy Since 1989
        </h1>

        <Scene refEl={openingRef} className="flex flex-col items-center justify-center text-center px-6">
          <p className="text-xl md:text-2xl text-[#A89080] tracking-wide mb-2">Some stories are inherited.</p>
          <p className="text-xl md:text-2xl text-[#D4AF37] tracking-wide mb-8">Ours was built.</p>
          <img src="/images/logo.png" alt="Vareeth & Co." className="w-16 h-16 opacity-70 mb-16" />
          <div ref={scrollHintRef} className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs uppercase tracking-widest text-[#A89080]">Scroll to begin</span>
            <ChevronDown className="w-5 h-5 text-[#D4AF37]" />
          </div>
        </Scene>

        <Scene refEl={vareethRef} className="flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#2C1810] to-[#1a0f08]">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tight mb-4">VAREETH</h2>
          <p className="text-xl md:text-2xl text-[#A89080]">Where it all began.</p>
        </Scene>

        <Scene refEl={grandfatherRef} className="flex flex-col items-center justify-center text-center px-6 max-w-2xl mx-auto">
          <p className="text-lg md:text-2xl text-[#F5F1E8]/90 mb-4">
            Years later, my grandfather rented a room to a mill owner.
          </p>
          <p className="text-lg md:text-2xl text-[#A89080] mb-4">The business was struggling to survive.</p>
          <p className="text-xl md:text-3xl text-[#D4AF37] font-semibold">My grandfather chose to help.</p>
        </Scene>

        <Scene refEl={millRef} className="flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#3a2418] to-[#2C1810]">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-[#D4AF37]">He bought the mill.</h2>
          <p className="text-lg md:text-2xl text-[#F5F1E8]/90">And took responsibility for its future.</p>
        </Scene>

        <Scene refEl={fatherRef} className="flex flex-col items-center justify-center text-center px-6">
          <div className="flex items-center gap-4 text-2xl md:text-4xl font-semibold text-[#F5F1E8] mb-6">
            <span>Grandfather</span>
            <span className="text-[#D4AF37]">→</span>
            <span>Father</span>
          </div>
          <p className="text-lg md:text-2xl text-[#A89080] max-w-xl">
            What one generation built, another carried forward.
          </p>
        </Scene>

        <Scene refEl={yearRef} className="flex flex-col items-center justify-center text-center px-6 bg-[#0f0805]">
          <h2 className="text-7xl md:text-9xl font-bold text-[#D4AF37] mb-6">1989</h2>
          <p className="text-xl md:text-2xl text-[#F5F1E8]/90 mb-2">A legacy continued.</p>
          <p className="text-base md:text-lg text-[#A89080] max-w-xl">
            Since 1989, our family has continued this journey with a commitment to quality, freshness and authenticity.
          </p>
        </Scene>

        <Scene refEl={generationsRef} className="flex flex-col items-center justify-center text-center px-6">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 text-lg md:text-2xl font-semibold mb-8">
            <span className="text-[#A89080]">Vareeth</span>
            <span className="text-[#D4AF37]">↓</span>
            <span className="text-[#A89080]">Grandfather</span>
            <span className="text-[#D4AF37]">↓</span>
            <span className="text-[#A89080]">Father</span>
            <span className="text-[#D4AF37]">↓</span>
            <span className="text-[#F5F1E8]">Me</span>
          </div>
          <p className="text-xl md:text-2xl text-[#D4AF37] font-medium">Generations changed. The values didn&apos;t.</p>
        </Scene>

        <Scene refEl={meRef} className="flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#2C1810] to-[#D4AF37]/10">
          <p className="text-4xl md:text-6xl font-bold text-[#D4AF37] mb-4">Now, it is my turn.</p>
          <p className="text-lg md:text-xl text-[#A89080] max-w-xl">
            I am taking this family legacy into a new generation.
          </p>
        </Scene>

        <Scene refEl={revealRef} className="flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-5xl md:text-7xl font-bold text-[#D4AF37] mb-4">VAREETH & CO.</h2>
          <p className="text-lg md:text-xl text-[#F5F1E8]/80 mb-2">Named after the man who started it all.</p>
          <p className="text-base md:text-lg text-[#A89080] max-w-xl mb-8">
            Vareeth was my great-grandfather — the first person in our family to enter the food business.
          </p>
          <p className="text-2xl md:text-3xl font-bold text-[#F5F1E8] mb-2">LEGACY IN EVERY SPOON.</p>
          <p className="text-lg text-[#A89080] mb-8">From our family to your kitchen.</p>
          {isMobile && (
            <Link
              href="/shop"
              className="inline-block bg-[#D4AF37] text-[#2C1810] font-semibold px-8 py-3 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
            >
              Explore Our Products →
            </Link>
          )}
        </Scene>
      </div>

      <style jsx global>{`
        .grain-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.04;
          z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
      `}</style>
    </div>
  );
}

function Scene({
  refEl,
  className,
  children,
}: {
  refEl: React.RefObject<HTMLDivElement>;
  className: string;
  children: React.ReactNode;
}) {
  const [isMobileScene, setIsMobileScene] = useState(false);
  useEffect(() => {
    setIsMobileScene(window.innerWidth < 768);
  }, []);

  return (
    <div
      ref={refEl}
      className={`w-full min-h-screen z-10 md:flex ${className}`}
      style={{ position: isMobileScene ? 'relative' : 'absolute', top: 0, left: 0, right: 0 }}
    >
      {children}
    </div>
  );
}
