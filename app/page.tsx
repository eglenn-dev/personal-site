import {
    GithubIcon,
    LinkedInIcon,
    ReactIcon,
    TypeScriptIcon,
    TanstackIcon,
    PostgresIcon,
    XIcon,
} from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { getSelectedWork } from "@/lib/data";
import { getLatestPost } from "@/posts/blog-list";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Fragment, Suspense } from "react";
import { HomeStats, HomeStatsSkeleton } from "@/components/home-stats";
import Link from "next/link";
import Image from "next/image";

function SectionHeading({ children }: { children: React.ReactNode }) {
    return (
        <h2 className="mb-6 flex items-center gap-3 text-xl font-bold tracking-tight">
            {children}
            <span aria-hidden className="h-px grow bg-border" />
        </h2>
    );
}

export default async function Home() {
    const selectedWork = getSelectedWork();
    const latestPost = getLatestPost();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 mb-16">
                <div id="main" className="flex flex-col gap-5">
                    <h1
                        data-fun-trigger
                        className="text-5xl sm:text-6xl font-extrabold leading-[1.02] tracking-[-0.03em]"
                    >
                        Ethan Glenn
                        <span
                            aria-hidden
                            className="ml-[0.06em] inline-block size-[0.16em] rounded-full bg-brand"
                        />
                    </h1>
                    <p className="text-lg text-muted-foreground flex flex-row items-center gap-1.5">
                        Full-Stack Engineer at{" "}
                        <a
                            href="https://datathink.dev"
                            target="_blank"
                            className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
                        >
                            <Image
                                src="/datathink_logo.svg"
                                alt="DataThink Logo"
                                width={16}
                                height={16}
                                className="size-4 dark:invert"
                            />
                            DataThink
                        </a>
                    </p>
                    <p className="max-w-xl text-lg leading-relaxed text-pretty">
                        I lead engineering on healthcare software: an order
                        platform serving 115 medical practices, and Ember, an AI
                        companion for people facing serious illness.
                    </p>
                    <div className="flex flex-row gap-3 mt-1">
                        <Link href="/projects">
                            <Button className="group">
                                <span>My Projects</span>
                                <ArrowRight
                                    className="ml-1 transition-transform group-hover:translate-x-1"
                                    size={16}
                                />
                            </Button>
                        </Link>
                        <Link href={`/blog/${latestPost.slug}`}>
                            <Button variant="outline" className="group">
                                <span>Latest Article</span>
                                <ArrowRight
                                    className="ml-1 transition-transform group-hover:translate-x-1"
                                    size={16}
                                />
                            </Button>
                        </Link>
                    </div>
                    <div className="flex flex-row gap-4 mb-4 text-muted-foreground [&>a]:transition-colors [&>a:hover]:text-primary">
                        <a
                            href="https://github.com/eglenn-dev"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub Profile"
                        >
                            <GithubIcon height={30} width={30} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/eglenn-dev/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn Profile"
                        >
                            <LinkedInIcon height={30} width={30} />
                        </a>
                        <a
                            href="https://x.com/eglenn_dev"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="X Profile"
                            className="mt-0.5"
                        >
                            <XIcon height={30} width={30} />
                        </a>
                    </div>
                </div>
                <div id="featured-project">
                    <SectionHeading>Featured</SectionHeading>
                    <div className="relative overflow-hidden rounded-2xl border border-[#53a640]/40 bg-linear-to-br from-[#53a640]/40 via-[#53a640]/15 to-[#1e293b]/25 p-5 shadow-sm dark:border-[#53a640]/25 dark:from-[#53a640]/40 dark:via-[#1e293b]/70 dark:to-[#1e293b]">
                        <div className="flex flex-row items-center justify-between mb-2">
                            <h3>
                                <Image
                                    src="/keephours-email-logo.png"
                                    alt="KeepHours"
                                    width={126}
                                    height={24}
                                    className="h-6 w-auto dark:brightness-0 dark:invert"
                                />
                            </h3>
                            <div className="flex flex-row gap-2">
                                <TypeScriptIcon width={20} height={20} />
                                <ReactIcon width={20} height={20} />
                                <TanstackIcon width={20} height={20} />
                                <PostgresIcon width={20} height={20} />
                            </div>
                        </div>
                        <p className="text-base leading-relaxed text-zinc-800 dark:text-foreground mt-3 mb-4">
                            DataThink&apos;s time tracking, invoicing, and
                            expenses app for contractors, where I&apos;m the
                            primary engineer. It has an MCP server, so AI agents
                            can log time directly, and our recent move from
                            Next.js to TanStack Start brought cold starts down
                            to about 0.6s.
                        </p>
                        <div className="flex flex-row flex-wrap gap-2">
                            <a
                                href="https://keephours.com"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Button
                                    variant="outline"
                                    className="group bg-background/70 dark:bg-background/40"
                                >
                                    <span>Visit KeepHours</span>
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Button>
                            </a>
                            <Link href="/blog/keephours-tanstack-start">
                                <Button
                                    variant="outline"
                                    className="group bg-background/70 dark:bg-background/40"
                                >
                                    <span>Read the migration story</span>
                                    <ChevronRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-16 mb-12">
                <div id="selected-work">
                    <SectionHeading>Selected Work</SectionHeading>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {selectedWork.map((work) => (
                            <Card key={work.name}>
                                <CardHeader>
                                    <CardTitle>
                                        <h3 className="text-lg font-bold">
                                            {work.name}
                                        </h3>
                                    </CardTitle>
                                    <CardDescription>
                                        {work.role}
                                    </CardDescription>
                                    {work.link && (
                                        <CardAction>
                                            <a
                                                href={work.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                                            >
                                                Visit
                                                <span className="sr-only">
                                                    {work.name}
                                                </span>
                                                <ArrowUpRight size={16} />
                                            </a>
                                        </CardAction>
                                    )}
                                </CardHeader>
                                <CardContent>
                                    <dl className="grid gap-x-4 gap-y-1 leading-relaxed sm:grid-cols-[4.5rem_1fr] sm:gap-y-2.5">
                                        {work.details.map((detail) => (
                                            <Fragment key={detail.label}>
                                                <dt className="font-semibold">
                                                    {detail.label}
                                                </dt>
                                                <dd className="mb-2 text-muted-foreground sm:mb-0">
                                                    {detail.text}
                                                </dd>
                                            </Fragment>
                                        ))}
                                    </dl>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <Link
                        href="/experience"
                        className="group mt-5 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                    >
                        More in my experience
                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </div>
                <div id="stats">
                    <SectionHeading>Stats</SectionHeading>
                    <div className="flex w-fit max-w-full flex-col">
                        <Suspense fallback={<HomeStatsSkeleton />}>
                            <HomeStats />
                        </Suspense>
                    </div>
                </div>
            </div>
        </div>
    );
}
