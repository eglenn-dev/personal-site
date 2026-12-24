"use client";

import { SOCIALS } from "@/lib/socials";

function FooterContent({ year }: { year: string }) {
    return (
        <footer>
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-6 text-[15px] text-muted-foreground sm:px-8">
                <p>&copy; {year} Ethan Glenn</p>
                <ul className="-mx-2 flex">
                    {SOCIALS.map(({ name, href }) => (
                        <li key={name}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="block px-2 py-2.5 transition-colors hover:text-foreground"
                            >
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

export function Footer() {
    return <FooterContent year={String(new Date().getFullYear())} />;
}

export function FooterSkeleton() {
    // This renders as the Suspense fallback, which is prerendered outside the
    // boundary and so cannot read the clock. NEXT_PUBLIC_BUILD_YEAR is inlined
    // at build time (see next.config.ts) to keep the two in sync.
    return <FooterContent year={process.env.NEXT_PUBLIC_BUILD_YEAR ?? ""} />;
}
