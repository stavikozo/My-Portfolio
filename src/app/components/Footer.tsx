import Social from "./Social";
import React from "react";

export default function Footer() {
    return (

        <footer className="ml-0 sm:ml-0 md:ml-0 lg:ml-20 xl:ml-20 z-50 p-2 bg-var(--bg-card)
          max-w-8xl mx-auto flex flex-col items-center justify-between md:flex-row
        ">
                <p className="text-sm text-[var(--text-secondary)]">
                    © 2026 Stavroula Kozompoli Portfolio • Built with passion
                </p>
                <Social
                    linkClassName="w-[35px] h-[35px] m-[5px] flex items-center justify-center inline-flex z-100
                        rounded-xl transition-all bg-[var(--bg-card)] border border-[var(--border)]
                        text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:border-[var(--primary)]
                        hover:text-[var(--primary)] hover:-translate-y-[3px] hover:shadow-[0_5px_15px_rgba(192,132,252,0.2)]
                    "
                />
        </footer>
    )
}
