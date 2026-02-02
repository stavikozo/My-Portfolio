"use client";
import { useLanguage } from "../LanguageContext";
import Social from "../Social";
import ButtonContact from "../Button";
import  ParticleImage3D from "./../ParticleName";
import React, {useEffect, useState} from "react";
import FloatingBadge from "./../FloatingBadge";
import { floatingBadges } from "../../data/badges";
import { useTheme } from "next-themes";
import Card from "../Card";

export default function HeroNew() {
    const { langData } = useLanguage();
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
        <>
           {/* <div className={"absolute top-0 right-35"}> <ParticleImage3D imageUrl="logo_k.png" /></div>*/}
            <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center gap-4 lg:flex-row min-h-screen
            ">
                <div className="hero-content max-w-6xl mt-4 z-50">
                    <div className="relative m-2 p-2">
                        <img
                            src="/images/comic.png"
                            alt="avatar"
                            className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40
                                md:-mt-10 md:-mr-10 lg:-mt-12 lg:-mr-12 sm:w-40 sm:h-40 md:w-40 md:h-40 lg:w-50 lg:h-50
                                object-cover object-[center_30%] scale-90 rounded-full border-4 border-[var(--primary)]
                                shadow-[0_0_30px_rgba(255,107,157,0.3),_0_0_60px_rgba(255,107,157,0.1)] will-change-transform
                            "
                        />

                        <div className="pt-24">
                           <h1
                               className={`text-4xl font-mono font-[var(--font-code)] bg-clip-text text-transparent  
                                   ${
                                       isDark ? "bg-[image:var(--gradient-2)]" : "bg-[image:var(--gradient-7-dark)]" 
                                   }
                               `}
                           >
                                {langData.heroIntro.greeting1}
                            </h1>

                            <div className="typewriter-container ">
                                <h1
                                    className={`tracking-tighter font-mono font-[var(--font-code)] line bg-clip-text text-transparent
                                        ${
                                             isDark ? "bg-[image:var(--gradient-2)]" : "bg-[image:var(--gradient-7-dark)]" 
                                            
                                        }
                                    `}
                                >
                                    {langData.heroIntro.greeting}
                                </h1>
                            </div>

                            <h3  className={`mt-6 text-2xl font-mono font-[var(--font-code)] 
                                    ${
                                         isDark ? "text-[var(--cyan)] " : " text-var(--color-regal-blue)]"
                                    }
                                 `}
                            >
                                {langData.heroIntro.tag}
                            </h3>

                            <p className="mt-6 font-[var(--font-primary)] text-[1rem] text-[var(--text-secondary)] leading-[1.8] tracking-[0.06em]">
                                {langData.heroIntro.intro}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-6 mb-10">
                        <ButtonContact
                            mode="email"
                            text={langData.buttons.contact}
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold
                                no-underline transition-all border-2 border-transparent cursor-pointer text-base
                                text-white bg-[image:var(--gradient-1)]
                                hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(192,132,252,0.3)]
                            "
                        />
                        <a
                            href="/projects"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold
                                no-underline transition-all border-2 cursor-pointer text-base
                                text-[var(--primary)] border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white
                                hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(192,132,252,0.3)]
                            "
                        >
                            <span>{langData.buttons.viewProject}</span>
                        </a>
                    </div>
                    <div className={"flex justify-center lg:justify-start"}>
                        <Social
                            linkClassName="w-[50px] h-[50px] mb-8
                                inline-flex items-center justify-center m-2
                                rounded-xl transition-all bg-[var(--bg-card)] border border-[var(--border)]
                                text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:border-[var(--primary)]
                                hover:text-[var(--primary)] hover:-translate-y-[3px] hover:shadow-[0_5px_15px_rgba(192,132,252,0.2)]
                            "
                        />
                    </div>
                </div>
                <div className="m-20">
                    {floatingBadges.map((badge, index) => (
                        <FloatingBadge
                            icon={badge.icon}
                            key={badge.title}
                            title={badge.title}
                            items={badge.items}
                            variant={index + 1}
                         />
                    ))}
                </div>
            </div>
        </>
    );
}
