'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Link from 'next/link';

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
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

    const scenes = [
      { ref: openingRef, start: 0, end: 10 },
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
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=900%',
          scrub: 1,
          pin: true,
        },
      });

      scenes.forEach(({ ref, start, end }) => {
        if (!ref.current) return;
        const fadeLen = Math.max((end - start) * 0.35, 2);
        const sceneLen = end - start;

        gsap.set(ref.current, { autoAlpha: 0 });
        const img = ref.current.querySelector('.scene-image');
        if (img) gsap.set(img, { scale: 1, autoAlpha: 0 });

        tl.fromTo(ref.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: fadeLen }, start);

        if (img) {
          tl.fromTo(img, { autoAlpha: 0 }, { autoAlpha: 1, duration: fadeLen * 0.8 }, start);
          tl.to(img, { scale: 1.12, xPercent: -3, yPercent: -2, duration: sceneLen, ease: 'none' }, start);
        }

        tl.to(ref.current, { autoAlpha: 0, y: -40, duration: fadeLen }, end - fadeLen);
      });
    } else {
      scenes.forEach(({ ref }) => {
        if (!ref.current) return;
        gsap.set(ref.current, { autoAlpha: 1 });
        gsap.fromTo(
          ref.current,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1, scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
        );
        const img = ref.current.querySelector('.scene-image');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1, autoAlpha: 0 },
            {
              scale: 1.08,
              autoAlpha: 1,
              duration: 1.5,
              scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom top', scrub: 1 },
            }
          );
        }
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
  }, []);

  return (
    <div className="bg-[#1a0f08] text-[#F5F1E8] overflow-hidden relative">
      {!isMobile && (
        <div
          ref={cursorRef}
          className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#D4AF37] pointer-events-none z-[60] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        />
      )}

      <div
        ref={containerRef}
        className="relative"
        style={{ height: isMobile ? 'auto' : '100vh', overflow: 'hidden' }}
      >
        <div className="grain-overlay" />

        <Scene refEl={openingRef} className="flex flex-col items-center justify-center text-center px-6">
          <p className="text-xl md:text-2xl text-[#A89080] tracking-wide mb-2">Some stories are inherited.</p>
          <p className="text-xl md:text-2xl text-[#D4AF37] tracking-wide mb-8">Ours was built.</p>
          <img src="/images/logo.png" alt="Vareeth & Co." className="w-16 h-16 opacity-70" />
        </Scene>

        <Scene refEl={vareethRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/vareeth-scene.jpg" alt="Vareeth — where it all began" />
        </Scene>

        <Scene refEl={grandfatherRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/grandfather-struggle.jpg" alt="Grandfather and the struggling mill" />
        </Scene>

        <Scene refEl={millRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/mill-bought.jpg" alt="He bought the mill" />
        </Scene>

        <Scene refEl={fatherRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/generation-handoff.jpg" alt="Grandfather to father" />
        </Scene>

        <Scene refEl={yearRef} className="flex flex-col items-center justify-center text-center px-6 bg-[#0f0805]">
          <h2 className="text-7xl md:text-9xl font-bold text-[#D4AF37] mb-6">1989</h2>
          <p className="text-xl md:text-2xl text-[#F5F1E8]/90 mb-2">A legacy continued.</p>
          <p className="text-base md:text-lg text-[#A89080] max-w-xl">
            Since 1989, our family has continued this journey with a commitment to quality, freshness and authenticity.
          </p>
        </Scene>

        <Scene refEl={generationsRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/generations-timeline.jpg" alt="Vareeth to Grandfather to Father to Me" />
        </Scene>

        <Scene refEl={meRef} className="flex items-center justify-center px-6">
          <SceneImage src="/about/me-new-chapter.jpg" alt="Now, it is my turn" />
        </Scene>

        <Scene refEl={revealRef} className="flex flex-col items-center justify-center px-6">
          <SceneImage src="/about/legacy-reveal.png" alt="Vareeth & Co. — Legacy in every spoon" />
          <Link
            href="/shop"
            data-cursor="hover"
            className="inline-block bg-[#D4AF37] text-[#2C1810] font-semibold px-8 py-3 rounded-lg hover:bg-[#D4AF37]/90 transition-colors mt-8"
          >
            Explore Our Products →
          </Link>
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

function SceneImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-full max-w-2xl aspect-square rounded-2xl overflow-hidden relative z-10 shadow-2xl">
      <img src={src} alt={alt} className="scene-image w-full h-full object-cover" />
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
      style={{ position: isMobileScene ? 'relative' : 'absolute', top: 0, left: 0 }}
    >
      {children}
    </div>
  );
}
