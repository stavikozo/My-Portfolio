import { links } from "../data/personal";

type SocialProps = {
        className?: string;
        linkClassName?: string;
        links?: { href: string;
        icon: React.ReactNode }[];
};

export default function Social({
                                   className = "",
                                   linkClassName = "",
                                   links: externalLinks
                               }: SocialProps) {

    const finalLinks = externalLinks || links;

    return (
        <div className={className}>
            {finalLinks?.map((item, i) => {
                const isEmail = item.href.includes("@");

                return (
                    <a
                        key={i}
                        href={
                            isEmail ? `mailto:${item.href}` : item.href
                        }
                        className={linkClassName}
                    >
                        {item.icon}
                    </a>
                );
            })}
        </div>
    );
}
