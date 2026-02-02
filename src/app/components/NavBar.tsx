"use client";
import React from "react";
import Link from "next/link";
import { Home, Code, SquareStar } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import ButtonLang from "./Button";
import { FaLanguage } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "next-themes";
import Logo from "./Logo";

export default function Navbar() {
    const pathname = usePathname();
    const icons = { Home, Code, SquareStar };
    const { langData, language } = useLanguage();

    return (
        <nav className="fixed top-0 z-50 w-full h-16
            pt-4 mt-4
            flex items-center
            lg:mt-0 lg:pt-0 lg:rounded-none
            lg:left-0 lg:w-20 lg:h-full lg:flex-col lg:pt-4
            xl:left-0 xl:w-20 xl:h-full xl:flex-col xl:pt-4
            bg-white/10 rounded-full border border-[var(--border)]
            [transform-style:preserve-3d]
          ">

            <ul className="w-full h-16 px-2 mb-4 flex justify-center items-center
            xl:flex-col xl:justify-start xl:gap-8
            lg:flex-col lg:justify-start lg:gap-8
            ">

                <li className="w-full h-full flex items-center justify-center">
                    <Link href="/">
                        <Logo/>
                    </Link>
                </li>

                {langData.nav.map(({ label, href, icon }) => {
                    const Icon = icons[icon];
                    const active = pathname === href;

                    return (
                        <li key={label} className="relative group w-full h-16 rounded-full
                                md:h-16 md:rounded-none lg:w-20 lg:h-20 lg:rounded-none">
                            <Link href={href}
                               className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-300
                                 lg:h-20 
                                   ${
                                   active
                                       ? "bg-[image:var(--gradient-1)] text-[var(--text-primary)] rounded-full lg:rounded-none xl:rounded-none"
                                       : "text-[var(--text-secondary)] hover:bg-[image:var(--gradient-1)] hover:text-[var(--text-primary)] rounded-full lg:rounded-none"
                                   }
                               `}
                            >
                                <Icon className="w-6 h-6" />
                                <span
                                    className="absolute left-full w-30 h-20 px-4 hidden items-center xl:flex
                                      bg-[image:var(--gradient-6)]
                                      text-[var(--text-primary)] font-bold font-mono font-[var(--font-code)]
                                      uppercase opacity-0 whitespace-nowrap transition-all duration-200 -translate-x-4
                                      group-hover:translate-x-0 group-hover:opacity-100
                                    "
                                >
                                    {label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
                {/*<ButtonLang
                    mode="switch"
                    icon={FaLanguage}
                    text={language}
                    className={`h-20 px-4 xl:flex items-center bg-accent border border-primary rounded-lg text-secondary font-bold uppercase`}>
                </ButtonLang>*/}
                <li className="relative flex items-center justify-center p-4"><ThemeToggle /></li>
            </ul>
        </nav>
    );
}
