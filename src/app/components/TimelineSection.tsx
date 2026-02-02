import {useLanguage} from "./LanguageContext";
import {motion} from "framer-motion";
import Card from "./Card";
import React from "react";

export default function Timeline() {
    const {langData} = useLanguage();
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mb-16 ">
            {langData.work.map((item, idx) => (
                <div key={idx} className="mt-24">
                    <div className="text-4xl font-mono font-[var(--font-code)] text-center font-semibold text-[var(--text-primary)]">{item.title}</div>
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>

                    <Card
                        className={"relative mt-4 p-4 sm:p-8 sm:max-h-none mx-auto rounded-xl bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-105 [transform-style:preserve-3d] transition-transform duration-300 hover:scale-[1.02] overflow-y-auto max-h-[80vh]  space-y-4"}
                        headingH3={item.company}
                        classNameH3="text-2xl font-medium text-foreground"
                        text={item.intro}
                        classNameText="mt-2 text-base text-(--text-primary)"
                        task={item.tasks}
                        classNameLi={"text-sm text-foreground-dark"}
                        classNameList={"list-disc ml-2 p-4"}
                        date={item.date}
                        classNameInfo="text-xs">
                    </Card>
                </div>
            ))}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>
        </motion.div>
    )
}