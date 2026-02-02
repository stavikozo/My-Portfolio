"use client";
import {useEffect, useState} from "react";
import {useTheme} from "next-themes";

export default function Logo() {
    const { theme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false)
    const isDark = theme === "dark" || resolvedTheme === "dark";
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        setMounted(true)
        const handleResize = () => {
            const width = window.innerWidth;
            setIsMobile(width < 640);
            setIsTablet(width >= 640 && width < 1024);
            setIsDesktop(width >= 1024);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const size = isMobile ? 50 : isTablet ? 60 : 90;
    if (!mounted) {
        return <div  />;
    }

    return (
        <>

        <img
            src={isDark  ? "/logo_grey.png" : "/logo_dark_grey.png"}
            alt="Logo"
            width={size} height={size}
            className={""}
        />

        </>
    );
}