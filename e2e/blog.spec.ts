import type { Page } from "@playwright/test";
import { allPosts, expect, publicPosts, test } from "./fixtures";

const postLinks = (page: Page) =>
    page.getByRole("link").filter({ has: page.getByRole("article") });
const searchBox = (page: Page) => page.getByPlaceholder("Search posts...");

/** The first post whose source matches, so tests survive posts changing. */
function findPost(pattern: RegExp) {
    const post = allPosts.find(({ source }) => pattern.test(source));
    if (!post) throw new Error(`No post matches ${pattern}`);
    return post;
}

test.describe("listing", () => {
    test("lists public posts and leaves out hidden ones", async ({
        page,
    }) => {
        await page.goto("/blog");
        await expect(postLinks(page)).toHaveCount(publicPosts.length);

        const hrefs = await postLinks(page).evaluateAll((links) =>
            links.map((link) => link.getAttribute("href")),
        );
        expect(hrefs).toEqual(publicPosts.map(({ slug }) => `/blog/${slug}`));
    });

    test("opens a post and goes back", async ({ page }) => {
        await page.goto("/blog");
        const link = postLinks(page).first();
        const href = await link.getAttribute("href");
        await link.click();

        await expect(page).toHaveURL(href!);
        await expect(
            page.getByRole("article").getByRole("heading", { level: 1 }),
        ).toBeVisible();

        await page.getByRole("link", { name: "Back" }).click();
        await expect(page).toHaveURL("/blog");
        await expect(postLinks(page).first()).toBeVisible();
    });

    test("the home page links to the latest post", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("link", { name: "Latest Article" }).click();

        await expect(page).toHaveURL(`/blog/${publicPosts[0].slug}`);
    });
});

test.describe("search", () => {
    test("filters posts, ignoring case, and keeps the term in the URL", async ({
        page,
    }) => {
        await page.goto("/blog");
        await expect(postLinks(page)).toHaveCount(publicPosts.length);
        const title = await postLinks(page)
            .last()
            .getByRole("heading")
            .innerText();

        await searchBox(page).fill(title.toUpperCase());
        await expect(postLinks(page)).not.toHaveCount(publicPosts.length);
        await expect(
            page.getByRole("heading", { name: title, exact: true }),
        ).toBeVisible();
        await expect
            .poll(() => new URL(page.url()).searchParams.get("search"))
            .toBe(title.toUpperCase());

        // A shared link restores the same results.
        const results = await postLinks(page).count();
        await page.reload();
        await expect(searchBox(page)).toHaveValue(title.toUpperCase());
        await expect(postLinks(page)).toHaveCount(results);
    });

    test("can be reset when nothing matches", async ({ page }) => {
        await page.goto("/blog");
        await expect(postLinks(page)).toHaveCount(publicPosts.length);

        await searchBox(page).fill("no post will ever match this");
        await expect(page.getByText("No posts found.")).toBeVisible();

        await page.getByRole("button", { name: "View All Posts" }).click();
        await expect(postLinks(page)).toHaveCount(publicPosts.length);
        await expect(searchBox(page)).toHaveValue("");
        await expect(page).toHaveURL("/blog");
    });

    test("is focused with Ctrl+F and left with Escape", async ({ page }) => {
        await page.goto("/blog");
        // Retried because the shortcut only exists after hydration.
        await expect(async () => {
            await page.keyboard.press("Control+f");
            await expect(searchBox(page)).toBeFocused({ timeout: 500 });
        }).toPass();

        await page.keyboard.press("Escape");
        await expect(searchBox(page)).not.toBeFocused();
    });
});

test.describe("post", () => {
    test("unknown posts show the 404 page", async ({ page }) => {
        const response = await page.goto("/blog/does-not-exist");

        expect(response?.status()).toBe(404);
        await expect(
            page.getByRole("heading", { name: /Page Not Found/ }),
        ).toBeVisible();
    });

    test("the table of contents jumps to a section", async ({ page }) => {
        const { slug } = findPost(/^## [\s\S]*^## /m);
        await page.goto(`/blog/${slug}`);
        const link = page
            .getByRole("navigation", { name: "Table of contents" })
            .getByRole("link")
            .last();
        const name = await link.innerText();
        await link.click();

        await expect(page).toHaveURL(/#.+/);
        await expect(
            page.getByRole("article").getByRole("heading", { name }),
        ).toBeInViewport();
    });

    test("the table of contents is collapsible on small screens", async ({
        page,
    }) => {
        const { slug } = findPost(/^## [\s\S]*^## /m);
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`/blog/${slug}`);
        const contents = page.getByRole("article").locator("details");

        await expect(contents.getByRole("link").first()).toBeHidden();
        await contents.getByText("On this page").click();
        await expect(contents.getByRole("link").first()).toBeVisible();
    });

    test("every table of contents link has a matching heading", async ({
        page,
    }) => {
        for (const { slug } of allPosts) {
            await page.goto(`/blog/${slug}`);
            const broken = await page
                .getByRole("navigation", { name: "Table of contents" })
                .getByRole("link")
                .evaluateAll((links) =>
                    links
                        .map((link) => link.getAttribute("href")!.slice(1))
                        .filter((id) => !document.getElementById(id)),
                );
            expect(broken, slug).toEqual([]);
        }
    });

    test.describe("copying", () => {
        test.use({ permissions: ["clipboard-read", "clipboard-write"] });

        const readClipboard = (page: Page) =>
            page.evaluate(() => navigator.clipboard.readText());

        test("copies the post URL", async ({ page }) => {
            await page.goto(`/blog/${allPosts[0].slug}`);
            await page.getByRole("button", { name: "Copy URL" }).click();

            await expect(page.getByRole("tooltip")).toHaveText(
                "Copied URL to clipboard!",
            );
            expect(await readClipboard(page)).toBe(page.url());
        });

        test("copies a code block", async ({ page }) => {
            const { slug } = findPost(/^```/m);
            await page.goto(`/blog/${slug}`);
            const code = page.locator("article pre").first();
            await code.hover();
            await page.getByRole("button", { name: "Copy code" }).first().click();

            await expect(page.getByRole("tooltip")).toHaveText("Copied!");
            expect(await readClipboard(page)).toBe(await code.textContent());
        });
    });
});
