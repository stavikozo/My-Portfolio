"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../LanguageContext";
import ButtonContact from "../Button";

export default function HeroSection() {
    const { langData } = useLanguage();

    return (
        <section className="relative w-full min-h-screen overflow-hidden text-foreground">

            {/* ---- Mobile / Tablet ---- */}
            <div className="lg:hidden absolute inset-0 p-2 overflow-y-auto">
                <img
                    className="hero-mobile object-contain w-full"
                    src="/images/hero_mobile_img.webp"
                    alt={ 'heroimg'}
                />

                <div className="mt-6 mb-6 text-center">
                    <ButtonContact
                        mode="email"
                        text={langData.buttons.contact}
                        className="inline-block bg-emerald-500/10 border border-emerald-400 text-emerald-300 mt-8 px-6 py-3 rounded-full"
                    />
                </div>
            </div>

            {/* ---- Desktop ---- */}
            <div className="hidden lg:flex absolute inset-0 items-center justify-center">
                <video
                    className="object-contain p-8 w-full h-auto max-w-6xl"
                    src="/images/heroVideo.webm"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster="/images/hero_desktop_poster.webp"
                />
                <motion.div
                    className="hidden lg:block absolute w-52 h-52 bg-emerald-600 rounded-full mix-blend-multiply blur-xl opacity-60"
                    animate={{ x: [0, 100, -80, 0], y: [0, -50, 40, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </section>
    );
}
