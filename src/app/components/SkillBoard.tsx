"use client";
import {itSkills} from "../data/skills";
import Skill from "./Skill";
import React from "react";

export default function Board() {
    return (
        <div className="mt-16 rounded-xl flex justify-center transition-transform duration-300 hover:scale-[1.02]">

            <div className="p-8 rounded-xl max-w-4xl mx-auto">
                <h1 className="mb-2 flex justify-center text-4xl font-mono font-[var(--font-code)] font-semibold text-[var(--text-primary)]">IT-Skills</h1>
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--text-primary)] to-transparent opacity-40"></div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 ">
                    {itSkills.map((category) => (
                        <div key={category.category}>
                            <h2 className="flex justify-center sm:text-left text-xl font-semibold mb-3 text-var(--text-primary)">{category.category}</h2>
                            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                                {category.skills.map((item) => (
                                    <Skill
                                        key={item.name}
                                        text={item.name}
                                        icon={item.icon}
                                        className={'flex items-center gap-2 border border-border rounded-xl px-3 py-1 bg-[var(--bg)] text-[var(--text-primary)] hover:scale-105 transition-transform duration-200'}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}