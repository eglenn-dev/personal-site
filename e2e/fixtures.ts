import fs from "node:fs";
import path from "node:path";
import { test as base, expect } from "@playwright/test";

const POSTS_DIR = path.join(process.cwd(), "posts");

/**
 * Every post, in listing order. Parsed from the source because Playwright
 * can't import the .mdx files that blog-list.ts pulls in.
 */
export const allPosts = Array.from(
    fs
        .readFileSync(path.join(POSTS_DIR, "blog-list.ts"), "utf8")
        .matchAll(/slug: "([^"]+)",[\s\S]*?hidden: (true|false)/g),
    ([, slug, hidden]) => ({
        slug,
        hidden: hidden === "true",
        source: fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf8"),
    }),
);

export const publicPosts = allPosts.filter(({ hidden }) => !hidden);

const RECAPTCHA_STUB = `
    window.captchaCalls = 0;
    window.grecaptcha = {
        ready: (callback) => callback(),
        execute: async (siteKey, { action }) => {
            window.captchaCalls++;
            return (window.captchaScore ?? 0.9) + ":" + action;
        },
    };
`;

/**
 * A page that can't reach third parties, and that fails the test if anything
 * throws in the browser or a same-origin asset or data request fails.
 */
export const test = base.extend({
    page: async ({ page, baseURL }, provide) => {
        const problems: string[] = [];

        page.on("pageerror", (error) =>
            problems.push(`Uncaught error: ${error.message}`),
        );
        page.on("response", (response) => {
            // Tests assert on page statuses themselves.
            if (response.request().isNavigationRequest()) return;
            if (response.status() >= 400) {
                problems.push(`${response.status()} ${response.url()}`);
            }
        });

        await page.route(
            (url) =>
                url.origin !== baseURL || url.pathname.startsWith("/_vercel/"),
            (route) => route.abort(),
        );
        await page.route("https://www.google.com/recaptcha/api.js*", (route) =>
            route.fulfill({
                contentType: "text/javascript",
                body: RECAPTCHA_STUB,
            }),
        );

        await provide(page);

        expect(problems).toEqual([]);
    },
});

export { expect };
