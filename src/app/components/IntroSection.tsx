"use client";
import Card from "./Card";
import Social from "./Social";
import ButtonContact from "./Button";
import React, {useState} from "react";
import { motion } from "framer-motion";
import {useLanguage} from "./LanguageContext";
import {FaCode} from "react-icons/fa";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
export default function Intro(){
    const { langData } = useLanguage();
    const [open, setOpen] = useState(false);

    return(
        <>
            <div className="mt-6 flex items-center justify-center font-mono font-[var(--font-code)] text-4xl font-semibold text-[var(--text-primary)]">{langData.about.title}</div>
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>

                <motion.div
                    animate={{ rotateY: open ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    className="relative w-full h-full mt-4 max-w-2xl [perspective:1200px] [transform-style:preserve-3d]" >

                    {/* FRONT */}
                    <div className="relative flex flex-col items-center justify-center
                        sm:inline-flex md:flex-col md:flex-row md:items-start md:my-24
                        rounded-xl bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-300 [transform-style:preserve-3d]">

                        <p className="flex-1 w-full h-full p-6">{langData.about.intro}</p>
                        <Social
                            linkClassName="w-[40px] h-[40px] m-[10px]
                            flex items-center justify-center inline-flex md:flex md:flex-col
                            rounded-xl transition-all bg-[var(--bg-card)] border border-[var(--border)]
                            text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:border-[var(--primary)]
                            hover:text-[var(--primary)] hover:-translate-y-[3px] hover:shadow-[0_5px_15px_rgba(192,132,252,0.2)]
                        ">
                        </Social>
                    </div>

                    {/* BACK */}
                    <div className="p-4 absolute inset-0 rotate-y-180 backface-hidden bg-[#282c34] border border-[var(--border)] rounded-xl">

                        <SyntaxHighlighter
                            language="javascript"
                            style={atomOneDark}
className={"syntax-highlighter rounded-xl overflow-hidden"}
                        >
                            {`
                                const developer = {
                                  name: 'Stavroula Kozompoli',
                                  hobbies: ['Videospielen', 'Erstellen digitaler Kunst', 'Coding'],
                                  passion: ['Kaffee', 'Reisen', 'Leckeres Essen'],
                                  skills: ['kreativ', 'Teamgeist', 'neugierig', 'lernbereit']
                                };
                            `}
                        </SyntaxHighlighter>
                    </div>
                    <div className={"mb-2"}>
                        <button onClick={() => setOpen(!open)}
                                className="mx-auto w-[48px] h-[48px] bottom-0 -translate-x-1/2
                                   flex items-center justify-center rounded-xl border border-emerald-400
                                   bg-emerald-500/10 hover:bg-emerald-500/20 transition-all
                               "
                        >
                            <FaCode className={` w-6 h-6 text-[var(--text-primary)] transition-transform ${open ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                </motion.div>

            <div className="mt-16 h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 mb-10 z-50">
                <ButtonContact
                    mode="email"
                    text={langData.buttons.contact}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold
                        no-underline transition-all border-2 border-transparent cursor-pointer text-base text-white bg-[image:var(--gradient-1)]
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
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>
        </>
    )
}