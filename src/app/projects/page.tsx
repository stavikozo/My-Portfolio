"use client";
import VerticalCarousel from "../components/verticalCarousel";
import React, {useEffect, useState} from "react";
import {useTheme} from "next-themes";

export default function ProjectsPage() {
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
        <main className="relative mt-20 ml-0 sm:ml-0 sm:mt-20 md:mt-20 md:ml-0 lg:mt-0 lg:ml-20 xl:ml-20">
            <div
                className={`
                ${
                    isDark ? "stars-bg" : "stars-bg-dark"
                }
            `}>
            </div>
            <section className="relative mt-24 lg:mt-0">
            <VerticalCarousel />
            </section>
        </main>
    );
}
