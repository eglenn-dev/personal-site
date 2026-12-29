import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/lib/types";

interface TimelineEntryProps {
    experience: Experience;
    isLast: boolean;
}

export function TimelineEntry({ experience, isLast }: TimelineEntryProps) {
    return (
        <div className="grid grid-cols-[1fr] md:grid-cols-[160px_1fr] gap-x-8">
            <div className="hidden md:block pt-1 text-right">
                <span className="text-sm text-muted-foreground">
                    {experience.period}
                </span>
            </div>

            <div className={`relative pl-8 ${isLast ? "" : "pb-10"}`}>
                {!isLast && (
                    <div className="absolute left-[7px] top-3 bottom-0 w-px bg-border" />
                )}

                <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-brand bg-background shadow-[0_0_0_4px_var(--background)]" />

                <p className="md:hidden text-sm text-muted-foreground mb-1">
                    {experience.period}
                </p>

                <div className="flex items-center gap-3">
                    <Image
                        src={experience.logo.src}
                        alt=""
                        width={32}
                        height={32}
                        className={`size-8 shrink-0 rounded-sm ${experience.logo.invertInDark ? "dark:invert" : ""}`}
                    />
                    <div>
                        <h3 className="text-xl font-bold tracking-tight">
                            {experience.role}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            {experience.company}
                        </p>
                    </div>
                </div>

                {experience.summary && (
                    <p className="mt-3 text-sm italic text-muted-foreground leading-relaxed">
                        {experience.summary}
                    </p>
                )}

                <div className="flex flex-wrap gap-1.5 mt-3">
                    {experience.skills.map((skill) => (
                        <Badge
                            key={skill}
                            variant="outline"
                            className="font-mono text-[11px] font-medium text-muted-foreground bg-muted/50"
                        >
                            {skill}
                        </Badge>
                    ))}
                </div>

                {experience.responsibilities &&
                    experience.responsibilities.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                            {experience.responsibilities.map(
                                (responsibility, index) => (
                                    <li
                                        key={index}
                                        className="text-sm text-muted-foreground leading-relaxed"
                                    >
                                        {responsibility}
                                    </li>
                                ),
                            )}
                        </ul>
                    )}
            </div>
        </div>
    );
}
