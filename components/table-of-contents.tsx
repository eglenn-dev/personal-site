"use client";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { PostHeading } from "@/lib/post-headings";
import { cn } from "@/lib/utils";

function HeadingLinks({
    headings,
    activeId,
}: {
    headings: PostHeading[];
    activeId?: string;
}) {
    return (
        <ul className="text-[15px] leading-snug">
            {headings.map((heading) => {
                const active = heading.id === activeId;
                return (
                    <li key={heading.id}>
                        <a
                            href={`#${heading.id}`}
                            className={cn(
                                "relative block py-1.5 pl-5 text-muted-foreground transition-colors hover:text-foreground",
                                "before:absolute before:top-[0.8em] before:left-0 before:size-2 before:scale-0 before:rounded-full before:bg-brand before:transition-transform before:duration-300",
                                heading.level === 3 && "pl-9",
                                active &&
                                    "font-medium text-foreground before:scale-100",
                            )}
                        >
                            {heading.text}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

export function TableOfContents({ headings }: { headings: PostHeading[] }) {
    const [activeId, setActiveId] = useState<string>();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntry = entries.find(
                    (entry) => entry.isIntersecting,
                );
                if (visibleEntry) setActiveId(visibleEntry.target.id);
            },
            { rootMargin: "-80px 0px -70% 0px" },
        );

        for (const heading of headings) {
            const element = document.getElementById(heading.id);
            if (element) observer.observe(element);
        }

        return () => observer.disconnect();
    }, [headings]);

    return (
        <nav aria-label="Table of contents" className="sticky top-24">
            <p className="mb-2 pl-5 text-[15px] font-semibold">
                On this page
            </p>
            <div className="max-h-[calc(100vh-10rem)] overflow-y-auto">
                <HeadingLinks headings={headings} activeId={activeId} />
            </div>
        </nav>
    );
}

export function MobileTableOfContents({
    headings,
}: {
    headings: PostHeading[];
}) {
    return (
        <details className="group mt-4 border-y py-3 xl:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-1 py-1 text-[15px] font-semibold select-none [&::-webkit-details-marker]:hidden">
                <ChevronRight className="size-4 transition-transform group-open:rotate-90" />
                On this page
            </summary>
            <div className="mt-1">
                <HeadingLinks headings={headings} />
            </div>
        </details>
    );
}
