"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const floatTweens = useRef<gsap.core.Tween[]>([]);
  const scaleTweens = useRef<gsap.core.Tween[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    const isTouch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    setIsTouchDevice(isTouch);
  }, []);

  const startFloating = useCallback(() => {
    floatTweens.current.forEach((t) => t.kill());
    scaleTweens.current.forEach((t) => t.kill());
    floatTweens.current = [];
    scaleTweens.current = [];

    const orbs = [orb1Ref.current, orb2Ref.current, orb3Ref.current];
    const floatRanges = [40, 50, 30];
    const durations = [8, 12, 10];
    const scaleAmounts = [0.05, 0.08, 0.03];
    const scaleDurations = [3, 4, 3.5];

    orbs.forEach((orb, index) => {
      if (!orb) return;
      const tween = gsap.to(orb, {
        x: gsap.utils.random(-floatRanges[index], floatRanges[index]),
        y: gsap.utils.random(-floatRanges[index], floatRanges[index]),
        duration: durations[index],
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        overwrite: "auto",
      });
      floatTweens.current.push(tween);
      const scaleTween = gsap.to(orb, {
        scale: 1 + scaleAmounts[index],
        duration: scaleDurations[index],
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        overwrite: "auto",
      });
      scaleTweens.current.push(scaleTween);
    });
  }, []);

  const killFloating = useCallback(() => {
    floatTweens.current.forEach((t) => t.kill());
    scaleTweens.current.forEach((t) => t.kill());
    floatTweens.current = [];
    scaleTweens.current = [];
  }, []);

  const moveOrbsTo = useCallback(
    (x: number, y: number) => {
      const orbs = [
        { ref: orb1Ref, width: 288, height: 288, offsetX: -30, offsetY: -20 },
        { ref: orb2Ref, width: 384, height: 384, offsetX: 40, offsetY: 30 },
        { ref: orb3Ref, width: 320, height: 320, offsetX: -10, offsetY: 50 },
      ];

      orbs.forEach(({ ref, width, height, offsetX, offsetY }) => {
        const orb = ref.current;
        if (!orb) return;

        const targetLeft = x - width / 2 + offsetX;
        const targetTop = y - height / 2 + offsetY;

        gsap.to(orb, {
          left: targetLeft,
          top: targetTop,
          duration: 15,
          ease: "expo.out",
          overwrite: "auto",
        });
      });
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      moveOrbsTo(x, y);
    },
    [moveOrbsTo]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0, rotationX: -15 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        subtitleRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          delay: 0.3,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isTouchDevice) {
      startFloating();
    } else {
      killFloating();
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (!isTouchDevice) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      floatTweens.current.forEach((t) => t.kill());
      scaleTweens.current.forEach((t) => t.kill());
    };
  }, [isTouchDevice, startFloating, killFloating, handleMouseMove]);

  return (
    <div
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center "
    >
      <div
        ref={orb1Ref}
        className="absolute top-1/4 left-1/4 w-72  h-72 rounded-full bg-emerald-400/20 dark:bg-emerald-500/10 blur-3xl"
        style={{ transform: "translate(0, 0)" }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-amber-400/20 dark:bg-amber-500/10 blur-3xl"
        style={{ transform: "translate(0, 0)" }}
      />
      <div
        ref={orb3Ref}
        className="absolute top-1/2 left-2/3 w-80 h-80 rounded-full bg-sky-400/20 dark:bg-sky-500/10 blur-3xl"
        style={{ transform: "translate(0, 0)" }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => {
          const size = Math.random() * 4 + 2 ;
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const duration = Math.random() * 15 + 10;
          return (
            <div
              key={i}
              className="absolute rounded-full bg-gray-400/30 dark:bg-gray-500/20"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                top: `${top}%`,
                animation: `floatParticle ${duration}s infinite alternate`,
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 text-center px-6 md:px-12">
        <h1
          ref={titleRef}
          className="text-[42px] md:text-7xl lg:text-8xl font-extrabold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #1e293b, #334155, #0f172a)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          ماركة جزائرية بلمسة إسلامية
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-600 dark:text-gray-300 mt-6 tracking-wide"
        >
          — هوية • رسالة • ثبات —
        </p>

        <div ref={ctaRef} className="mt-12 flex gap-4 justify-center">
          <Link href="#products">

            
          <Button className="p-6" >
            تصفح المنتجات
          </Button>
          </Link>
          <Link href={"https://www.instagram.com/ghareeb.brand1/"} target="_blank">

          <Button variant={"outline"} className="p-6">
            تواصل معنا
          </Button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes floatParticle {
          0% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100px) translateX(30px);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}