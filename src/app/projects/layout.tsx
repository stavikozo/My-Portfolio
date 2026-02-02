import React from "react";
import { ReactNode } from "react";

interface ProjectsLayoutProps {
    children: ReactNode;
}

export default function ProjectsLayout({ children }: ProjectsLayoutProps) {
    return (
        <div className="antialiased font-sans">
            {children}
        </div>
    );
}
