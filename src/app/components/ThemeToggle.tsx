"use client";

import { useTheme } from "next-themes";
import {FaMoon, FaSun} from "react-icons/fa";
import {useEffect, useState} from "react";

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();

    const [mounted, setMounted] = useState(false);

    useEffect(() =>
        setMounted(true),
        []);

    if (!mounted) {
        return (
            <div className="w-10 h-10 rounded-full border border-[var(--border)]" />
        );
    }
    const isDark = theme === "dark" || resolvedTheme === "dark";
    return (
        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="p-2 rounded-full border border-[var(--border)]
                bg-[var(--bg-card)]/40
                backdrop-blur-md transition-all duration-300
                hover:bg-[var(--bg-hover)] hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]
                hover:scale-110
              "
        >
            {isDark ? <FaSun /> : <FaMoon />}
        </button>
    );
}
