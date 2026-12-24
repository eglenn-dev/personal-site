import type { MDXComponents } from "mdx/types";
import Image, { ImageProps } from "next/image";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import { headingId } from "@/lib/utils";

function getTextContent(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") {
        return String(node);
    }
    if (Array.isArray(node)) {
        return node.map(getTextContent).join("");
    }
    if (isValidElement<{ children?: ReactNode }>(node)) {
        return getTextContent(node.props.children);
    }
    return "";
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: ({ children }) => (
            <h1
                className="mt-8 mb-8 text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-[3.5rem]"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h1>
        ),
        h2: ({ children }) => (
            <h2
                className="mt-14 mb-4 text-3xl leading-tight"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h2>
        ),
        h3: ({ children }) => (
            <h3
                className="mt-10 mb-3 text-2xl leading-tight"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h3>
        ),
        h4: ({ children }) => (
            <h4
                className="mt-4 mb-2 text-xl font-semibold leading-7"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h4>
        ),
        h5: ({ children }) => (
            <h5
                className="mt-3 mb-2 text-lg font-semibold leading-6"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h5>
        ),
        h6: ({ children }) => (
            <h6
                className="mt-2 mb-2 text-base font-semibold leading-6"
                id={headingId(getTextContent(children))}
            >
                {children}
            </h6>
        ),
        p: ({ children }) => (
            <p className="my-5 text-[17px] leading-[1.7]">{children}</p>
        ),
        ul: ({ children }) => (
            <ul className="my-5 list-disc space-y-2 pl-6 marker:text-brand [&_ul]:my-2">{children}</ul>
        ),
        ol: ({ children }) => (
            <ol className="my-5 list-decimal space-y-2 pl-6">{children}</ol>
        ),
        li: ({ children }) => (
            <li className="text-[17px] leading-[1.7]">{children}</li>
        ),
        a: ({ children, href }) => {
            if (
                href &&
                (href.startsWith("http") ||
                    href.startsWith("https") ||
                    href.startsWith("mailto") ||
                    href.startsWith("www"))
            ) {
                return (
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium underline decoration-brand decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-4"
                    >
                        {children}
                    </a>
                );
            } else if (href?.startsWith("/") || href?.startsWith("#")) {
                return (
                    <Link
                        href={href}
                        className="font-medium underline decoration-brand decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-4"
                        target={href.includes("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                    >
                        {children}
                    </Link>
                );
            } else {
                return <span></span>;
            }
        },
        img: (props) => (
            <Image
                sizes="100vw"
                className="my-8 h-auto w-full rounded-xl border"
                {...(props as ImageProps)}
                alt={props.alt || "Image"}
            />
        ),
        hr: () => (
            <hr className="my-12 border-t" />
        ),
        pre: (props) => <CodeBlock {...props} />,
        code: ({ children }) => (
            <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.85em] wrap-break-word">
                {children}
            </code>
        ),
        blockquote: ({ children }) => (
            <blockquote className="my-8 rounded-xl bg-muted px-6 py-1">
                {children}
            </blockquote>
        ),
        ...components,
    };
}
