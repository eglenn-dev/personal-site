"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import type { Slug } from "@/posts/blog-list";

const getYear = (date: string) => date.slice(0, 4);

export default function BlogPage({ posts }: { posts: Slug[] }) {
    const searchInputRef = useRef<HTMLInputElement>(null);
    const [searchTerm, setSearchTerm] = useQueryState("search", {
        defaultValue: "",
        clearOnDefault: true,
    });

    const matchingPosts = posts.filter(({ title, description, slug }) =>
        `${title}\n${description}\n${slug}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
    );
    const years = [...new Set(matchingPosts.map(({ date }) => getYear(date)))];

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                (event.ctrlKey && event.key === "f") ||
                (event.metaKey && event.key === "f")
            ) {
                event.preventDefault();
                searchInputRef.current?.focus();
            }
            if (event.key === "Escape") {
                searchInputRef.current?.blur();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 sm:mb-20">
                <div>
                    <h1 className="page-title">Blog</h1>
                    <p className="mt-5 max-w-xl text-xl text-muted-foreground">
                        Insights, lessons, and discoveries from my projects and
                        interests.
                    </p>
                </div>
                <div className="relative w-full sm:w-80">
                    <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        aria-label="Search posts"
                        placeholder="Search posts"
                        value={searchTerm}
                        ref={searchInputRef}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        className="pl-12"
                    />
                </div>
            </div>
            {years.map((year) => (
                <section
                    key={year}
                    className="grid gap-x-16 border-t pt-6 pb-14 last:pb-0 lg:grid-cols-12"
                >
                    <h2 className="mb-2 text-4xl leading-none font-extrabold tabular-nums lg:sticky lg:top-24 lg:col-span-3 lg:self-start lg:text-5xl">
                        {year}
                    </h2>
                    <ul className="divide-y lg:col-span-9 lg:-mt-6">
                        {matchingPosts
                            .filter(({ date }) => getYear(date) === year)
                            .map((post) => (
                                <PostLink key={post.slug} post={post} />
                            ))}
                    </ul>
                </section>
            ))}
            {matchingPosts.length === 0 && (
                <div className="border-t pt-10">
                    <p className="text-xl">No posts found.</p>
                    <Button
                        className="mt-6"
                        variant="outline"
                        onClick={() => setSearchTerm("")}
                    >
                        View all posts
                    </Button>
                </div>
            )}
        </div>
    );
}

function PostLink({ post }: { post: Slug }) {
    return (
        <li>
            <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-x-10 gap-y-1 py-6 sm:grid-cols-[1fr_auto]"
            >
                <h3 className="text-xl leading-snug sm:text-2xl">
                    <span className="inline-block transition-transform duration-300 motion-safe:group-hover:translate-x-5">
                        <span
                            aria-hidden
                            className="absolute top-[0.45em] -left-5 size-2.5 scale-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-100 motion-reduce:hidden"
                        />
                        {post.title}
                    </span>
                </h3>
                <time
                    dateTime={post.date}
                    className="text-[15px] text-muted-foreground sm:pt-1.5"
                >
                    {formatDate(post.date, { year: undefined })}
                </time>
                <p className="max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">
                    {post.description}
                </p>
            </Link>
        </li>
    );
}
