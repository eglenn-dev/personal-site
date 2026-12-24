import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { HomeStats, HomeStatsSkeleton } from "@/components/home-stats";
import { Button } from "@/components/ui/button";
import { getTechStack } from "@/lib/data";
import { SOCIALS } from "@/lib/socials";
import { formatDate } from "@/lib/utils";
import { getPublicPosts } from "@/posts/blog-list";

export default function Home() {
    return (
        <>
            <Hero />
            <FeaturedProject />
            <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-20 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
                <LatestPosts />
                <TechStack />
            </div>
            <ContactBand />
        </>
    );
}

function Hero() {
    return (
        <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-20">
            <Name />
            <div className="mt-8 mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 lg:mb-16">
                <p className="max-w-2xl text-xl leading-snug text-pretty sm:text-[1.75rem]">
                    Full-Stack Engineer at{" "}
                    <a
                        href="https://datathink.dev"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold whitespace-nowrap underline decoration-brand decoration-2 underline-offset-[0.2em] transition-[text-decoration-thickness] hover:decoration-4"
                    >
                        <Image
                            src="/datathink_logo.svg"
                            alt=""
                            width={24}
                            height={24}
                            className="mr-1.5 inline size-[0.85em] align-[-0.06em] dark:invert"
                        />
                        DataThink
                    </a>
                    , specializing in TypeScript, React, and Python.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <Button asChild className="group">
                        <Link href="/projects">
                            My projects
                            <ArrowRight className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                    <ul className="flex text-muted-foreground">
                        {SOCIALS.map(({ name, href, Icon }) => (
                            <li key={name}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={name}
                                    className="grid size-11 place-items-center transition-colors hover:text-foreground"
                                >
                                    <Icon width={24} height={24} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <Suspense fallback={<HomeStatsSkeleton />}>
                <HomeStats />
            </Suspense>
        </section>
    );
}

/** Sized in container units so the name always spans the column exactly. */
function Name() {
    return (
        <div className="@container">
            <h1
                data-fun-trigger
                aria-label="Ethan Glenn"
                className="hero-name font-extrabold tracking-[-0.045em]"
            >
                {["Ethan", "Glenn"].map((word, index) => (
                    <span
                        key={word}
                        className="mr-[0.2em] inline-block [clip-path:inset(0_-0.1em)] last-of-type:mr-0"
                    >
                        <span
                            className="word-rise inline-block"
                            style={{ animationDelay: `${index * 90}ms` }}
                        >
                            {word}
                        </span>
                    </span>
                ))}
                <i
                    aria-hidden
                    className="dot-drop ml-[0.07em] inline-block size-[0.17em] rounded-full bg-brand"
                />
            </h1>
        </div>
    );
}

const migrationResults = [
    {
        metric: "Cold starts (approximate)",
        bars: [
            { label: "Next.js", seconds: 1.5 },
            { label: "TanStack Start", seconds: 0.6 },
        ],
    },
    {
        metric: "Deploy builds",
        bars: [
            { label: "Next.js", seconds: 239 },
            { label: "TanStack Start", seconds: 161 },
            { label: "TanStack Start and pnpm", seconds: 95 },
        ],
    },
];

function FeaturedProject() {
    return (
        <section id="featured-project" className="bg-[#1b2636] text-white">
            <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
                <div>
                    <h2>
                        <Image
                            src="/keephours-email-logo.png"
                            alt="KeepHours"
                            width={503}
                            height={96}
                            className="h-12 w-auto brightness-0 invert"
                        />
                    </h2>
                    <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/85">
                        Time tracking, invoicing, and expenses for contractors,
                        built at DataThink. It&apos;s a PWA and has an MCP
                        server, so AI agents can log time directly. We recently
                        moved it from Next.js to TanStack Start.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button
                            asChild
                            className="bg-[#6cc257] text-[#0d1520] hover:bg-white"
                        >
                            <a
                                href="https://keephours.com"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Visit KeepHours
                                <ArrowUpRight />
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="border-white/60 hover:bg-white hover:text-[#0d1520]"
                        >
                            <Link href="/blog/keephours-tanstack-start">
                                Read the migration story
                            </Link>
                        </Button>
                    </div>
                </div>
                <div className="flex flex-col justify-between gap-10">
                    {migrationResults.map((result) => (
                        <MigrationResult key={result.metric} {...result} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function MigrationResult({ metric, bars }: (typeof migrationResults)[number]) {
    const longest = Math.max(...bars.map(({ seconds }) => seconds));

    return (
        <div>
            <h3 className="mb-3 text-lg">{metric}</h3>
            <dl className="grid gap-3">
                {bars.map(({ label, seconds }, index) => (
                    <div key={label}>
                        <div className="mb-1 flex justify-between text-[15px] tabular-nums">
                            <dt className="text-white/75">{label}</dt>
                            <dd className="font-semibold">{seconds}s</dd>
                        </div>
                        <div
                            aria-hidden
                            className={`bar-grow-on-scroll h-3 rounded-full ${index === 0 ? "bg-white/30" : "bg-[#6cc257]"}`}
                            style={{ width: `${(seconds / longest) * 100}%` }}
                        />
                    </div>
                ))}
            </dl>
        </div>
    );
}

function LatestPosts() {
    return (
        <section>
            <h2 className="text-3xl">Latest writing</h2>
            <ul className="mt-6 border-t">
                {getPublicPosts()
                    .slice(0, 3)
                    .map((post) => (
                        <li key={post.slug} className="border-b">
                            <Link
                                href={`/blog/${post.slug}`}
                                className="group block py-5"
                            >
                                <h3 className="text-lg leading-snug decoration-brand decoration-2 underline-offset-4 group-hover:underline">
                                    {post.title}
                                </h3>
                                <time
                                    dateTime={post.date}
                                    className="mt-1 block text-[15px] text-muted-foreground"
                                >
                                    {formatDate(post.date)}
                                </time>
                            </Link>
                        </li>
                    ))}
            </ul>
            <Button asChild variant="outline" className="mt-8">
                <Link href="/blog">All posts</Link>
            </Button>
        </section>
    );
}

function TechStack() {
    return (
        <section id="tech-stack">
            <h2 className="text-3xl">Tech stack</h2>
            <ul className="mt-6 grid grid-cols-2 border-t sm:grid-cols-3">
                {getTechStack().map(({ name, icon: Icon }) => (
                    <li
                        key={name}
                        data-tech={name}
                        className="flex items-center gap-3 border-b py-5 text-lg font-medium"
                    >
                        <Icon width={28} height={28} />
                        {name}
                    </li>
                ))}
            </ul>
        </section>
    );
}
