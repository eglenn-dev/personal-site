import { cacheLife } from "next/cache";
import { LocalTime } from "@/components/local-time";
import { YearOfCommits, YearOfCommitsSkeleton } from "@/components/year-of-commits";
import { getCombinedGitHubStats } from "@/lib/github-stats";
import { getWeather } from "@/lib/weather";

export async function HomeStats() {
    "use cache";
    cacheLife("minutes");
    const [githubStats, weather] = await Promise.all([
        getCombinedGitHubStats("eglenn-dev"),
        getWeather(),
    ]);

    return (
        <div className="relative">
            {githubStats && <YearOfCommits stats={githubStats} />}
            <p className="mt-1 text-[15px] text-muted-foreground tabular-nums lg:absolute lg:right-0 lg:bottom-0">
                <LocalTime />
                {weather &&
                    `, ${weather.temperature}°F and ${weather.description} in ${weather.place}`}
            </p>
        </div>
    );
}

export function HomeStatsSkeleton() {
    return (
        <div>
            <YearOfCommitsSkeleton />
            <p className="mt-1 text-[15px] lg:hidden">&nbsp;</p>
        </div>
    );
}
