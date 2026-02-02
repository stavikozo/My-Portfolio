"use client";

import React, {useEffect, useState} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination, EffectCoverflow, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import Gallery from "./Gallery";
import getProjects from "../data/ProjectCard";
import {useLanguage} from "./LanguageContext";
import Skill from "./Skill";
import Button from "./Button";
import Card from "./Card";


export default function VerticalCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [openGalleryId, setOpenGalleryId] = useState<number | null>(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const [expanded, setExpanded] = useState(null);
    const { langData } = useLanguage();
    const cards = getProjects(langData);


    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setIsMobile(width < 767);
            setIsTablet(width >= 768 && width < 1280);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (

        <div className="w-full h-screen overflow-hidden">

            {!isMobile && !isTablet && (
                <Swiper
                    modules={[Mousewheel, Pagination, EffectCoverflow, Autoplay]}
                    direction="vertical"
                    slidesPerView={2}
                    centeredSlides
                    loop
                    spaceBetween={140}
                    speed={800}
                    effect="coverflow"
                    coverflowEffect={{
                        rotate: 25,
                        stretch: 0,
                        depth: 200,
                        modifier: 1,
                        slideShadows: false,
                    }}
                    mousewheel={{
                        forceToAxis: true,
                        releaseOnEdges: true,
                        thresholdDelta: 60,
                        sensitivity: 0.8,
                    }}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    pagination={{ clickable: true }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className="w-[80%] h-full [perspective:1280px]"
                >
                    {cards.map((card, idx) => {
                        const isActive = idx === activeIndex;

                        return (
                            <SwiperSlide key={idx}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                >
                                    <div className={`relative flex items-center p-12 mb-2 mt-2 justify-center w-[100%] 
                                            ${isActive ? "" : " blur-sm"} 
                                    `}
                                    >
                                        <div className="absolute top-0 left-4 -ml-2 z-20 rounded-full overflow-hidden border-2 border-[var(--text-primary)] shadow-lg">
                                            <img src={card.imgSrc} alt={card.title} width={120} height={120} className="object-cover"/>
                                        </div>

                                        <Card
                                            className="relative w-[100%] p-14 mb-8
                                                rounded-xl bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)]
                                                transition-all duration-300 [transform-style:preserve-3d]
                                                before:absolute before:inset-0 before:rounded-2xl before:bg-purple-500/20 before:blur-xl before:-z-10
                                            "
                                            heading1={card.title}
                                            classNameH1="text-4xl font-bold font-mono font-[var(--font-code)] text-center text-var(--text-primary)]"
                                            text={card.description}
                                            classNameText="p-4 justify-center text-var(--text-primary) text-base leading-relaxed"
                                        >
                                            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>
                                            {/* Skills */}
                                            <div className="absolute top-4 right-4 flex flex-col gap-2 max-h-[80%] overflow-y-auto pr-1">
                                                {card.skills?.map((skill, id) => (
                                                    <Skill
                                                        key={id}
                                                        icon={skill.icon}
                                                        className="w-[40px] h-[40px] bg-[var(--bg)] text-[var(--text-primary)] flex items-center justify-center text-2xl rounded-xl hover:scale-105 transition-transform duration-200"
                                                    />
                                                ))}
                                            </div>

                                            {/* Gallery Button */}
                                            {card.images?.length > 0 && (
                                                <Button
                                                    onClick={() => setOpenGalleryId(card.id)}
                                                    className="absolute bottom-2 right-24 justify-center p-4 py-4 rounded-xl font-semibold
                                                        no-underline transition-all border-2 border-transparent cursor-pointer text-base
                                                        text-white bg-[image:var(--gradient-1)]
                                                        hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(192,132,252,0.3)]
                                                    "
                                                    text={langData.buttons.gallery}
                                                    mode="gallery"
                                                />
                                            )}
                                        </Card>
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            )}


            <div className="h-screen overflow-y-auto">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className="relative mx-8 my-8 flex justify-center"
                    >

                        <img
                            src={card.imgSrc}
                            alt={card.title}
                            className="absolute top-0 left-0 -ml-4 -mt-4
                                sm:left-0 md:left-2 md:-ml-8 lg:left-6
                                w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] md:w-[110px] md:h-[110px]
                                object-cover rounded-full z-20"
                        />

                        <Card
                            className={`p-4 sm:p-6 md:p-6
                                relative rounded-xl shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden   
                                z-[1] rounded-xl bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] [transform-style:preserve-3d] transition-[box-shadow] duration-200 ease-linear w-[100%]                    
                                ${expanded === card.id ? "max-h-[2000px]" : "max-h-[160px]"}
                            `}
                            heading1={card.title }
                            classNameH1={ expanded === card.id ? "mt-12 text-2xl sm:text-4xl md:text-5xl font-bold font-serif text-center" : "m-10 text-xl sm:text-4xl md:text-5xl font-bold font-serif text-center" }

                            text={expanded === card.id ? card.description : ""}
                            classNameText={ expanded === card.id ? "mb-12 p-2 text-base leading-relaxed " : "hidden" }>

                            {(expanded === card.id) && (
                                <div className="py-2 mt-8 w-full flex flex-row items-center justify-center gap-2">
                                    {card.skills?.map((skill, id) => (
                                        <Skill
                                            key={id}
                                            icon={skill.icon}
                                            className="w-[40px] h-[40px] flex items-center justify-center bg-[#272624]
                                                text-[#f6f4f5] text-2xl rounded-xl hover:scale-105 transition-transform duration-200"
                                        />
                                    ))}
                                </div>
                            )}

                            <div className="static">
                                {/*open gallery*/}
                                {(card.images?.length > 0 || card.videos?.length > 0 && expanded === card.id) && (
                                    <Button
                                        mode="gallery"
                                        onClick={() => setOpenGalleryId(card.id)}
                                        text={langData.buttons.gallery}
                                        className="absolute bottom-2 left-2 p-2 text-sm bg-emerald-500/10 border border-emerald-400 rounded-xl font-medium hover:bg-emerald-500/20 transition-all"
                                    />
                                )}

                                {/* Show more button */}
                                {card.description.length > 150 && (
                                    <Button
                                        mode="details"
                                        className="absolute bottom-2 right-2 text-sm p-2 bg-emerald-500/10 border border-emerald-400 rounded-xl font-medium hover:bg-emerald-500/20 transition-all"
                                        aria-expanded={expanded === card.id}
                                        onClick={() =>
                                            setExpanded(expanded === card.id ? null : card.id)
                                        }
                                        text={expanded === card.id ? langData.buttons.details.text_1 : langData.buttons.details.text_2}
                                    >
                                    </Button>
                                )}
                            </div>
                        </Card>
                    </div>
                ))}
            </div>


            {openGalleryId != null && (() => {
                const card = cards.find(c => c.id === openGalleryId);
                return (
                    <Gallery
                        images={card?.images || []}
                        videos={card?.videos || []}
                        isOpen={true}
                        onClose={() => setOpenGalleryId(null)}
                    />
                );
            })()}
        </div>
    );
}
