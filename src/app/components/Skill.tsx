"use client";

type SkillProps = {
    icon?: React.ReactNode;
    text?: string;
    className?: string;
};
export default function Skill({ icon , text = '', className = "" }: SkillProps) {

    return (

        <span className={` ${className}`} >
            {icon}
            {text}
        </span>

    );
}