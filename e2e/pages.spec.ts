import { allPosts, expect, publicPosts, test } from "./fixtures";

const pages = [
    { path: "/", title: "Ethan Glenn", heading: "Ethan Glenn" },
    {
        path: "/projects",
        title: "Projects | Ethan Glenn",
        heading: "My Projects",
    },
    {
        path: "/experience",
        title: "Experience | Ethan Glenn",
        heading: "Experience",
    },
    { path: "/blog", title: "Blog | Ethan Glenn", heading: "Blog" },
    { path: "/contact", title: "Contact | Ethan Glenn", heading: "Contact" },
    {
        path: "/.env",
        title: ".env | Ethan Glenn",
        heading: /You really think I would do that\?/,
    },
];

for (const { path, title, heading } of pages) {
    test(`${path} loads`, async ({ page }) => {
        const response = await page.goto(path);

        expect(response?.status()).toBe(200);
        await expect(page).toHaveTitle(title);
        await expect(
            page.getByRole("heading", { level: 1, name: heading }),
        ).toBeVisible();
    });
}

for (const { slug } of allPosts) {
    test(`/blog/${slug} loads`, async ({ page }) => {
        const response = await page.goto(`/blog/${slug}`);

        expect(response?.status()).toBe(200);
        await expect(
            page.getByRole("article").getByRole("heading", { level: 1 }),
        ).toBeVisible();
        await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
            "href",
            `https://ethanglenn.dev/blog/${slug}`,
        );
    });
}

test("the sitemap lists every public page and no hidden posts", async ({
    request,
}) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = Array.from(
        sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
        ([, url]) => new URL(url).pathname,
    );

    expect(paths).toEqual([
        ...pages.map(({ path }) => path).filter((path) => path !== "/.env"),
        ...publicPosts.map(({ slug }) => `/blog/${slug}`),
    ]);
});

test("unknown URLs show the 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(
        page.getByRole("heading", { name: /Page Not Found/ }),
    ).toBeVisible();
});

test("the navbar links to every main page", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("[data-site-nav]");

    for (const [label, path] of [
        ["Projects", "/projects"],
        ["Experience", "/experience"],
        ["Blog", "/blog"],
        ["Contact", "/contact"],
        ["Home", "/"],
    ]) {
        await nav.getByRole("link", { name: label }).click();
        await expect(page).toHaveURL(path);
    }
});

for (const { path, contentType } of [
    { path: "/robots.txt", contentType: "text/plain" },
    { path: "/llms.txt", contentType: "text/plain" },
    { path: "/manifest.webmanifest", contentType: "application/manifest+json" },
    { path: "/og?title=Hello", contentType: "image/png" },
]) {
    test(`${path} responds`, async ({ request }) => {
        const response = await request.get(path);

        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain(contentType);
        expect((await response.body()).length).toBeGreaterThan(0);
    });
}

for (const { path, destination } of [
    { path: "/home", destination: "/" },
    { path: "/book", destination: "/contact" }, // BOOKING_URL in the config
]) {
    test(`${path} redirects`, async ({ request }) => {
        const response = await request.get(path, { maxRedirects: 0 });

        expect(response.status()).toBe(307);
        expect(response.headers().location).toBe(destination);
    });
}
