import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { SOCIALS } from "@/lib/socials";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with me for new opportunities and collaborations",
    openGraph: {
        title: "Contact",
        description:
            "Get in touch with me for new opportunities and collaborations",
        url: "/contact",
        type: "website",
        images: [
            {
                url: "/og?title=Contact&description=Get+in+touch+with+me+for+new+opportunities+and+collaborations",
                width: 1200,
                height: 630,
                alt: "Contact | Ethan Glenn",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact | Ethan Glenn",
        description:
            "Get in touch with me for new opportunities and collaborations",
        images: [
            "/og?title=Contact&description=Get+in+touch+with+me+for+new+opportunities+and+collaborations",
        ],
    },
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
                <h1 className="page-title">Contact</h1>
                <p className="mt-5 max-w-sm text-xl text-muted-foreground">
                    Get in touch for new opportunities and collaborations.
                </p>
                <SocialLinks />
            </div>
            <div className="lg:col-span-7">
                <ContactForm />
            </div>
        </div>
    );
}

function SocialLinks() {
    return (
        <ul className="mt-10 max-w-sm border-t">
            {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name} className="border-b">
                    <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 py-4 text-lg font-medium"
                    >
                        <Icon width={22} height={22} />
                        {name}
                        <ArrowUpRight
                            aria-hidden
                            className="ml-auto size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                </li>
            ))}
        </ul>
    );
}
