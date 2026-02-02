import {
    FaBootstrap,
    FaCode,
    FaCss3Alt,
    FaDocker, FaFigma,
    FaGitAlt,
    FaHtml5,
    FaJs,
    FaPhp,
    FaReact, FaTypo3,
    FaWordpress

} from "react-icons/fa";
import {SiMysql, SiNextdotjs, SiTailwindcss, SiTypescript} from "react-icons/si";
export const itSkills = [

    {
        category: "Languages",
        skills: [
            { name: "HTML", icon: <FaHtml5 className="text-2xl"/> },
            { name: "JavaScript", icon: <FaJs className="text-2xl"/> },
            { name: "TypeScript", icon: <SiTypescript className="text-2xl"/> },
            { name: "PHP", icon: <FaPhp className="text-2xl" /> },
            { name: "MySQL", icon: <SiMysql className="text-2xl" /> },
        ],
    },
    {
        category: "Libraries/Frameworks",
        skills: [
            { name: "CSS / SCSS", icon: <FaCss3Alt className="text-2xl" /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss className="text-2xl" /> },
            { name: "Bootstrap", icon: <FaBootstrap className="text-2xl" /> },
            { name: "React", icon: <FaReact className="text-2xl"/> },
            { name: "Next.js", icon: <SiNextdotjs className="text-2xl"/> },
        ],
    },
    {
        category: 'Tools',
        skills: [
            { name: 'Docker', icon: <FaDocker className="text-2xl" /> },
            { name: 'Git', icon: <FaGitAlt className="text-2xl" /> },
            { name: 'Figma', icon: <FaFigma className="text-2xl" /> }
        ],
    },
    {
        category: 'CMS/LMS',
        skills: [
            { name: "Wordpress", icon: <FaWordpress className="text-2xl" /> },
            { name: "ILIAS LMS", icon: <FaCode className="text-2xl" /> },
        ],
    },
];


