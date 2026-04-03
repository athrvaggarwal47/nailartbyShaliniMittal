"use client";

import { introStorageKey } from "@/lib/config";
import { Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";

export function IntroOverlay() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const showIntro = useEffectEvent(() => {
    setVisible(true);
  });

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const alreadyPlayed = window.sessionStorage.getItem(introStorageKey);

    if (alreadyPlayed) {
      return;
    }

    showIntro();
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(introStorageKey, "true");
      setVisible(false);
    }, 5800);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!visible) {
    return null;
  }

  return (
    <div className="ambient-grid fixed inset-0 z-50 flex items-center justify-center bg-[#170d1d]/72 p-6 backdrop-blur-xl">
      <button
        type="button"
        onClick={() => {
          window.sessionStorage.setItem(introStorageKey, "true");
          setVisible(false);
        }}
        className="absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 text-xs tracking-[0.3em] text-white uppercase"
      >
        Skip
      </button>
      <div className="intro-ring glass-panel-strong relative flex w-full max-w-2xl flex-col items-center gap-5 rounded-[40px] border border-white/15 px-8 py-14 text-center text-white">
        <div className="hero-orb absolute -left-8 top-10 h-28 w-28 rounded-full bg-pink-300/45" />
        <div className="hero-orb absolute -bottom-6 right-8 h-36 w-36 rounded-full bg-violet-300/35" />
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/12">
          <Sparkles size={26} />
        </div>
        <p className="script-font text-6xl leading-none text-white">Lustre Press</p>
        <p className="headline max-w-xl text-3xl md:text-5xl">
          Soft-glam press-ons, ready to make every look feel polished.
        </p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full origin-left animate-[pulseRing_5.8s_linear] rounded-full bg-gradient-to-r from-pink-300 via-violet-200 to-orange-200" />
        </div>
      </div>
    </div>
  );
}
