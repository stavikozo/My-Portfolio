import {FaBootstrap, FaCss3Alt, FaHtml5, FaJs, FaPhp, FaReact} from "react-icons/fa";

export default function getProjects(langData) {
    return [
        {   id: 1,
            imgSrc: '/images/projectsImg/notebook/note-logo.svg',
            title: 'Notebook',
            category: 'Web App',
            skills: [
                { name: "React", icon: <FaReact />  },
                { name: "Bootstrap", icon: <FaBootstrap /> },
                { name: "PHP", icon: <FaPhp /> },

            ],
            description: langData.notebook.description,
            images: [
                { src: '/images/projectsImg/notebook/add_note.webp', alt: 'Photo 1' },
                { src: '/images/projectsImg/notebook/edit_note.webp', alt: 'Photo 2' },
                { src: '/images/projectsImg/notebook/note.webp', alt: 'Photo 3' },
                { src: '/images/projectsImg/notebook/table-purchase.webp', alt: 'Photo 4' },
            ],
            videos: [],
        },
        {
            id: 2,
            imgSrc: '/images/projectsImg/vertical_menu/menu-logo.svg',
            title: 'Vertical Menu',
            category: 'WordPress',
            skills: [
                { name: "PHP", icon: <FaPhp /> },
                { name: "JavaScript", icon: <FaJs /> },
                { name: "HTML", icon: <FaHtml5 /> },
                { name: "CSS / SCSS", icon: <FaCss3Alt /> },
            ],
            description: langData.menu.description,
            images: [
                { src: '/images/projectsImg/vertical_menu/menu-logo.svg', alt: 'logo' },
                { src: '/images/projectsImg/vertical_menu/menu_mock.webp', alt: 'navBar' },
                { src: '/images/projectsImg/vertical_menu/menu_inhalt.webp', alt: 'menu inhalt' },
            ],
            videos: [],
        },
        {
            id: 3,
            imgSrc: '/images/projectsImg/carousel/s-logo.svg',
            title: 'Card Swiper',
            category: 'WordPress',
            skills: [
                { name: "PHP", icon: <FaPhp /> },
                { name: "JavaScript", icon: <FaJs /> },
                { name: "HTML", icon: <FaHtml5 /> },
                { name: "CSS / SCSS", icon: <FaCss3Alt /> },
            ],
            description: langData.cardSwiper.description,
            images: [
                {src: '/images/projectsImg/card_swiper/swiper_menu.jpg', alt: 'swiper_menu'},
                {src: '/images/projectsImg/card_swiper/swiper.jpg', alt: 'swiper-inhalt'},
            ],
            videos: [
                { src: '/videos/swiper-video.mp4', alt: 'swiper-video' },
            ],
        },
        {
            id: 5,
            imgSrc: '/images/projectsImg/ilias/ilias.jpeg',
            title: 'ILIAS Filter',
            category: 'Plugin',
            skills: [
                { name: "PHP", icon: <FaPhp /> },
                { name: "JavaScript", icon: <FaJs /> },
                { name: "HTML", icon: <FaHtml5 /> },
                { name: "CSS / SCSS", icon: <FaCss3Alt /> },
            ],
            description: langData.ilias.description,
            images: [
                { src: '/images/projectsImg/ilias/ilias_plugin.webp', alt: 'Photo 1' },
            ],
            videos: [],
        },
        /*{
            id: 4,
            imgSrc: '/images/projectsImg/tetris/tetris.svg',
            title: 'Tetris',
            category: 'Web App',
            skills: [
                { name: "JavaScript", icon: <FaJs className="text-2xl"/> },
                { name: "HTML", icon: <FaHtml5 className="text-2xl"/> },
                { name: "CSS / SCSS", icon: <FaCss3Alt className="text-2xl" /> },
            ],
            description: langData.tetris.description,
            images: [
                { src: '/images/projectsImg/tetris/tetris.webp', alt: 'Photo 1' },
            ],
            videos: [],
        },*/

    ];
}