import type { Metadata } from "next";
import { getAllSlugs, getPost } from "@/posts/blog-list";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { CopyUrlButton } from "@/components/copy-url-button";
import { TextHighlightButton } from "@/components/text-highlight-button";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/json-ld";
import {
    TableOfContents,
    MobileTableOfContents,
} from "@/components/table-of-contents";
import { getPostHeadings } from "@/lib/post-headings";
import { SITE_URL, SITE_NAME, TWITTER_HANDLE } from "@/lib/site-config";

export default async function Page({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const post = getPost(slug);
    if (!post) {
        notFound();
    }
    const headings = getPostHeadings(slug);
    const showTableOfContents = headings.length > 1;

    return (
        <>
            <BlogPostingJsonLd
                title={post.title}
                description={post.description}
                date={post.date}
                updated={post.updated}
                slug={post.slug}
            />
            <BreadcrumbJsonLd
                items={[
                    { name: "Home", url: SITE_URL },
                    { name: "Blog", url: `${SITE_URL}/blog` },
                    {
                        name: post.title,
                        url: `${SITE_URL}/blog/${post.slug}`,
                    },
                ]}
            />
            <div className="mx-auto grid max-w-7xl gap-x-16 px-4 pt-6 pb-20 sm:px-8 sm:pb-28 xl:grid-cols-[minmax(0,44rem)_1fr]">
                <article className="mx-auto w-full max-w-176 min-w-0">
                    <div className="flex items-center justify-between">
                        <Link
                            href="/blog"
                            className="group -ml-1 flex items-center gap-1 py-3 text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <ChevronLeft className="size-5 transition-transform group-hover:-translate-x-0.5" />
                            All posts
                        </Link>
                        <CopyUrlButton />
                    </div>
                    {showTableOfContents && (
                        <MobileTableOfContents headings={headings} />
                    )}
                    <post.Component />
                    <TextHighlightButton />
                </article>
                {showTableOfContents && (
                    <aside className="hidden pt-24 xl:block">
                        <TableOfContents headings={headings} />
                    </aside>
                )}
            </div>
        </>
    );
}

export function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({
        slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;

    const post = getPost(slug);

    if (!post) {
        return {
            title: "Blog",
            description: "Ethan Glenn's blog",
        };
    }

    const postUrl = `/blog/${post.slug}`;
    const ogImageUrl = `/og?title=${encodeURIComponent(post.title)}&description=${encodeURIComponent(post.description)}`;

    return {
        title: post.title,
        description: post.description,
        authors: [{ name: SITE_NAME, url: SITE_URL }],
        openGraph: {
            type: "article",
            title: post.title,
            description: post.description,
            url: postUrl,
            siteName: SITE_NAME,
            publishedTime: post.date,
            modifiedTime: post.updated ?? post.date,
            authors: [SITE_NAME],
            images: [
                {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            creator: TWITTER_HANDLE,
            images: [ogImageUrl],
        },
        alternates: {
            canonical: postUrl,
        },
    };
}
