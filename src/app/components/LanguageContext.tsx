"use client";
import React, { createContext, useState, useContext } from "react";
import en from "./../language/en.json";
import de from "./../language/de.json";

// 1️⃣ Define the type of the context
type LanguageContextType = {
    language: string;
    toggleLanguage: () => void;
    langData: any;
};

// 2️⃣ Give the context this type (and allow null before provider loads)
const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState("de");

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "en" ? "de" : "en"));
    };

    const langData = language === "en" ? en : de;

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, langData }}>
            {children}
        </LanguageContext.Provider>
    );
};

// 3️⃣ Safe custom hook
export const useLanguage = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
    return ctx;
};
