"use client";
import  ParticleImage3D from "../components/ParticleName";
import React from "react";
import Intro from "../components/IntroSection";
import Timeline from "../components/TimelineSection";
import Board from "../components/SkillBoard";

export default function About() {

    return (
        <main className="relative mt-20 ml-0 sm:ml-0 sm:mt-20 md:mt-20 md:ml-0 lg:mt-0 lg:ml-20 xl:ml-20 ">
            <div className="absolute inset-0 bg-[radial-gradient(at_20%_30%,#FF6B9D_0%,transparent_40%),radial-gradient(at_80%_70%,#00eaff_0%,transparent_60%)] opacity-30"></div>
            <div className="stars-bg"></div>
            <section className="relative flex flex-col justify-center items-center
                        mt-24 px-6 md:px-20 lg:mt-0 text-foreground">
                <Intro />
                <Board/>
                <Timeline/>
            </section>
        </main>
    );

}
