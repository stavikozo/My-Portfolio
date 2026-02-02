import { useLanguage } from "./LanguageContext";
import React from "react";
import {IconType} from "react-icons";
import {Icon} from "lucide-react";
import  { links } from '../data/personal';

type ButtonProps = {
    onClick?: (e) => void;
    onClose?: () => void;
    icon?: IconType;
    text?: string;
    className?: string;
    mode?: string;
};

export default function Button({
                                   onClick = () => {},
                                   onClose = () => {},
                                   icon: Icon,
                                   text = "",
                                   className = "",
                                   mode = "",
                               }: ButtonProps)
{

    const {language, toggleLanguage, langData} = useLanguage();
    let email = '';

    {links?.map((item, i) => {
         const isEmail = item.href.includes("@");
         if (isEmail) {
             email= item.href;
         }
    })}
    const handleClick = (e) => {
        if (onClick) onClick(e);
        switch (mode) {
            case "email":
                window.location.href = `mailto:${email}`;
                break;
            case "gallery":
                break;
            case "close":
                if (onClose) onClose();
                break;
            case "switch":
                toggleLanguage();
                break;
            case "details":
            break;

            default:
                console.warn("Unknown mode:", mode);
        }
    };

    return (
        <button
            onClick={handleClick}
            className={` ${className}`}
        >
            {Icon && <Icon  />}
            {text}
        </button>
    );
}