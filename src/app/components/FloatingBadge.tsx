import React from "react";
import {IconType} from "react-icons";

type FloatingBadgeProps = {
    title: string;
    items: string;
    variant: number;
    icon: IconType;
};

export default function FloatingBadge({title, items, icon, variant}: FloatingBadgeProps) {

    return (
        <div className={`floating-badge badge-${variant}`}>
            <div className="badge-content">
                {icon && <span className="badge-title">{icon} {title}</span>}
                <span className="badge-libs">{items}</span>
            </div>
        </div>
    );
}
