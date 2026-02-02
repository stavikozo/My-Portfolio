"use client";
import HeroNew from "./components/hero/HeroNew";
import React, {useEffect, useState} from "react";
import {useTheme} from "next-themes";


export default function Home() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const isDark = theme === "dark" || resolvedTheme === "dark";
    const [mounted, setMounted] = useState(false);

    useEffect(() =>
            setMounted(true),
        []); if (!mounted)
    {
        return
        null;
    }

    return (
      <main className="relative mt-20 ml-0 sm:ml-0 sm:mt-20 md:mt-20 md:ml-0 lg:mt-0 lg:ml-20 xl:mt-0 xl:ml-20">
          <div className="absolute inset-0 bg-[radial-gradient(at_20%_30%,#FF6B9D_0%,transparent_40%),radial-gradient(at_80%_70%,#00eaff_0%,transparent_60%)] opacity-30"></div>
          <div
              className={`
                ${
                  isDark ? "stars-bg" : "stars-bg-dark"
                }
            `}>
          </div>

          <section className="mt-24 lg:mt-0">
            <HeroNew />
          </section>
      </main>
  );
}
