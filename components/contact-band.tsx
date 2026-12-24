import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactBand() {
    return (
        <section
            data-contact-band
            className="bg-brand text-[#111] selection:bg-[#111] selection:text-white"
        >
            <Link
                href="/contact"
                className="group mx-auto flex max-w-7xl items-end justify-between gap-8 px-4 py-14 outline-offset-[-8px] focus-visible:outline-[#111] sm:px-8 sm:py-20"
            >
                <h2 className="max-w-3xl text-3xl leading-[1.08] sm:text-5xl">
                    Get in touch for new opportunities and collaborations
                </h2>
                <ArrowRight
                    aria-hidden
                    className="size-10 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-3 sm:size-16"
                />
            </Link>
        </section>
    );
}
