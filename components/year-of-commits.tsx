"use client";

import { useState, type PointerEvent } from "react";
import type { CombinedStats, ContributionWeekday } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const WEEKS_PER_HALF = 26;
const CELL = 10;
const MAX_RADIUS = 4.6;

const emptyWeeks: ContributionWeekday[][] = Array.from(
    { length: WEEKS_PER_HALF * 2 },
    () => [],
);

function groupByWeek(days: ContributionWeekday[]) {
    const weeks: ContributionWeekday[][] = [[]];
    for (const day of days) {
        if (day.weekday === 0 && weeks.at(-1)!.length > 0) weeks.push([]);
        weeks.at(-1)!.push(day);
    }
    return weeks.slice(-WEEKS_PER_HALF * 2);
}

/** Count at which a dot reaches full size, so one huge day can't shrink the rest. */
function getFullSizeCount(days: ContributionWeekday[]) {
    const counts = days
        .map((day) => day.contributionCount)
        .filter((count) => count > 0)
        .sort((a, b) => a - b);
    return counts[Math.floor(counts.length * 0.95)] ?? 1;
}

interface HalfYearProps {
    weeks: ContributionWeekday[][];
    firstWeek: number;
    fullSizeCount: number;
    onHover?: (day: ContributionWeekday | undefined) => void;
}

function HalfYear({ weeks, firstWeek, fullSizeCount, onHover }: HalfYearProps) {
    const handlePointer = (event: PointerEvent<SVGSVGElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        const week = Math.floor(
            ((event.clientX - box.left) / box.width) * WEEKS_PER_HALF,
        );
        const weekday = Math.floor(((event.clientY - box.top) / box.height) * 7);
        onHover?.(weeks[week]?.find((day) => day.weekday === weekday));
    };

    return (
        <svg
            viewBox={`0 0 ${WEEKS_PER_HALF * CELL} ${7 * CELL}`}
            className="block w-full"
            aria-hidden
            onPointerMove={handlePointer}
            onPointerDown={handlePointer}
            onPointerLeave={() => onHover?.(undefined)}
        >
            {Array.from({ length: WEEKS_PER_HALF * 7 }, (_, index) => (
                <circle
                    key={index}
                    cx={(Math.floor(index / 7) + 0.5) * CELL}
                    cy={((index % 7) + 0.5) * CELL}
                    r={0.9}
                    className="fill-input/60"
                />
            ))}
            {weeks.flatMap((week, column) =>
                week
                    .filter((day) => day.contributionCount > 0)
                    .map((day) => (
                        <circle
                            key={day.date}
                            cx={(column + 0.5) * CELL}
                            cy={(day.weekday + 0.5) * CELL}
                            r={
                                MAX_RADIUS *
                                Math.sqrt(
                                    Math.min(
                                        1,
                                        day.contributionCount / fullSizeCount,
                                    ),
                                )
                            }
                            className="dot-grow fill-brand"
                            style={{
                                animationDelay: `${900 + (firstWeek + column) * 16 + day.weekday * 12}ms`,
                            }}
                        />
                    )),
            )}
        </svg>
    );
}

export function YearOfCommits({ stats }: { stats: CombinedStats }) {
    const [hoveredDay, setHoveredDay] = useState<ContributionWeekday>();
    const weeks = groupByWeek(stats.contributionHistory);
    const fullSizeCount = getFullSizeCount(stats.contributionHistory);
    const total = `${stats.yearContributions.toLocaleString("en-US")} contributions on GitHub in the last year`;

    return (
        <figure>
            <div className="lg:flex">
                {[0, WEEKS_PER_HALF].map((firstWeek) => (
                    <HalfYear
                        key={firstWeek}
                        weeks={weeks.slice(firstWeek, firstWeek + WEEKS_PER_HALF)}
                        firstWeek={firstWeek}
                        fullSizeCount={fullSizeCount}
                        onHover={setHoveredDay}
                    />
                ))}
            </div>
            <figcaption className="mt-4 text-[15px] text-muted-foreground tabular-nums">
                {hoveredDay
                    ? `${hoveredDay.contributionCount} ${hoveredDay.contributionCount === 1 ? "contribution" : "contributions"} on ${formatDate(hoveredDay.date)}`
                    : stats.topLanguage
                      ? `${total}, mostly ${stats.topLanguage}`
                      : total}
            </figcaption>
        </figure>
    );
}

export function YearOfCommitsSkeleton() {
    return (
        <div aria-hidden>
            <div className="lg:flex">
                {[0, WEEKS_PER_HALF].map((firstWeek) => (
                    <HalfYear
                        key={firstWeek}
                        weeks={emptyWeeks}
                        firstWeek={firstWeek}
                        fullSizeCount={1}
                    />
                ))}
            </div>
            <p className="mt-4 text-[15px]">&nbsp;</p>
        </div>
    );
}
