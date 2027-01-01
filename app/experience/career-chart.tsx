import { cacheLife } from "next/cache";
import type { Experience } from "@/lib/types";
import { cn } from "@/lib/utils";
import { roleId } from "./role";

const toMonthCount = (month: string) => {
    const [year, monthOfYear] = month.split("-").map(Number);
    return year * 12 + monthOfYear - 1;
};

/** Every role on one time axis, so the overlapping ones read as overlapping. */
export async function CareerChart({
    experiences,
}: {
    experiences: Experience[];
}) {
    "use cache";
    cacheLife("days");

    const today = new Date();
    const axisEnd = today.getFullYear() * 12 + today.getMonth() + 1;
    const axisStart = Math.min(
        ...experiences.map(({ start }) => toMonthCount(start)),
    );
    const toPercent = (month: number) =>
        ((month - axisStart) / (axisEnd - axisStart)) * 100;

    const firstYear = Math.ceil(axisStart / 12);
    const years = Array.from(
        { length: Math.floor((axisEnd - 1) / 12) - firstYear + 1 },
        (_, index) => firstYear + index,
    );

    return (
        <nav
            aria-label="Jump to a role"
            data-career-chart
            className="relative pt-8 lg:pl-72"
        >
            <div aria-hidden className="absolute inset-y-0 right-0 left-0 lg:left-72">
                {years.map((year) => (
                    <span
                        key={year}
                        className="absolute inset-y-0 border-l pl-2 text-[15px] leading-none text-muted-foreground tabular-nums"
                        style={{ left: `${toPercent(year * 12)}%` }}
                    >
                        {year}
                    </span>
                ))}
            </div>
            <ol>
                {experiences.map((experience, index) => {
                    const start = toPercent(toMonthCount(experience.start));
                    const end = experience.end
                        ? toPercent(toMonthCount(experience.end) + 1)
                        : 100;
                    return (
                        <li key={experience.start}>
                            <a
                                href={`#${roleId(experience)}`}
                                className="group relative block py-2 lg:py-2.5"
                            >
                                <span className="relative mb-1.5 inline-block bg-background pr-2 text-[15px] font-medium decoration-brand decoration-2 underline-offset-4 group-hover:underline lg:absolute lg:top-1/2 lg:right-full lg:mb-0 lg:w-72 lg:-translate-y-1/2 lg:pr-6">
                                    {experience.role}
                                </span>
                                <span
                                    aria-hidden
                                    className={cn(
                                        "bar-grow block h-5 rounded-full lg:h-7",
                                        experience.end
                                            ? "bg-foreground"
                                            : "bg-brand",
                                    )}
                                    style={{
                                        marginLeft: `${start}%`,
                                        width: `${end - start}%`,
                                        animationDelay: `${(experiences.length - index) * 70}ms`,
                                    }}
                                />
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
