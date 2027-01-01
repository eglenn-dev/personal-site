import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

declare global {
    interface Window {
        captchaCalls: number;
        captchaScore?: number;
    }
}

interface Email {
    from: string;
    to: string;
    reply_to?: string;
    subject: string;
    html: string;
}

const OUTBOX = path.join(process.cwd(), "test-results", "outbox.jsonl");

/** Emails the server sent because of a submission from `address`. */
function emailsFor(address: string): Email[] {
    if (!fs.existsSync(OUTBOX)) return [];
    return fs
        .readFileSync(OUTBOX, "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line): Email => JSON.parse(line))
        .filter(({ to, reply_to }) => to === address || reply_to === address);
}

/** Unique per run, so parallel tests and retries never share emails. */
const uniqueAddress = () => `visitor-${crypto.randomUUID()}@example.com`;

const submitButton = (page: Page) =>
    page.getByRole("button", { name: "Send Message" });

async function openContactPage(page: Page) {
    await page.goto("/contact");
    // The captcha script is injected after hydration, so once it has run the
    // form is interactive too.
    await page.waitForFunction(() => window.grecaptcha);
}

async function fillForm(
    page: Page,
    { name = "Ada Lovelace", email = uniqueAddress(), message = "Hello!" } = {},
) {
    await page.getByLabel("Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Message").fill(message);
}

/** The captcha runs synchronously on submit, so no call means no submit. */
async function expectNotSubmitted(page: Page) {
    expect(await page.evaluate(() => window.captchaCalls)).toBe(0);
    await expect(submitButton(page)).toBeEnabled();
}

test.describe("validation", () => {
    test.beforeEach(({ page }) => openContactPage(page));

    for (const field of ["Name", "Email", "Message"]) {
        test(`${field} is required`, async ({ page }) => {
            await fillForm(page);
            await page.getByRole("checkbox").check();
            await page.getByLabel(field).clear();
            await submitButton(page).click();

            await expect(page.getByLabel(field)).toBeFocused();
            await expectNotSubmitted(page);
        });
    }

    test("the email address must be valid", async ({ page }) => {
        await fillForm(page, { email: "not-an-email" });
        await page.getByRole("checkbox").check();
        await submitButton(page).click();

        await expect(page.getByLabel("Email")).toBeFocused();
        await expectNotSubmitted(page);
    });

    test("the privacy policy must be accepted", async ({ page }) => {
        await fillForm(page);
        await submitButton(page).click();

        await expectNotSubmitted(page);
    });
});

test("the privacy policy can be read and accepted from its dialog", async ({
    page,
}) => {
    await openContactPage(page);
    const dialog = page.getByRole("dialog", { name: "Privacy Policy" });
    const openDialog = page.getByRole("button", { name: "Privacy Policy" });

    await openDialog.click();
    await dialog.getByRole("button", { name: "Close" }).first().click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("checkbox")).not.toBeChecked();

    await openDialog.click();
    await dialog.getByRole("button", { name: "Accept" }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("checkbox")).toBeChecked();
});

test("a submission emails the owner and the visitor", async ({ page }) => {
    const email = uniqueAddress();
    await openContactPage(page);
    await fillForm(page, {
        name: "Ada <script>alert(1)</script>Lovelace",
        email,
        message: "I have a project for you.",
    });
    await page.getByRole("checkbox").check();
    await submitButton(page).click();

    const success = page.getByRole("heading", { name: "Message sent" });
    await expect(success).toBeVisible();

    const emails = emailsFor(email);
    expect(emails).toHaveLength(2);
    const [toOwner, toVisitor] = emails;
    expect(toOwner).toMatchObject({
        to: "owner@example.com",
        reply_to: email,
        subject: "Contact from Ada Lovelace",
    });
    expect(toOwner.html).toContain("I have a project for you.");
    expect(toVisitor).toMatchObject({
        to: email,
        subject: "Thanks for reaching out!",
    });

    // The success message is remembered for the rest of the session.
    await page.reload();
    await expect(success).toBeVisible();
});

test("a submission that fails the captcha check sends nothing", async ({
    page,
}) => {
    const email = uniqueAddress();
    await page.addInitScript(() => {
        window.captchaScore = 0.1;
    });
    await openContactPage(page);
    await fillForm(page, { email });
    await page.getByRole("checkbox").check();
    await submitButton(page).click();

    await expect(page.getByText("An error occurred")).toBeVisible();
    expect(emailsFor(email)).toEqual([]);

    // The form comes back after a few seconds so the visitor can try again.
    await expect(submitButton(page)).toBeVisible({ timeout: 10_000 });
});

test("an error is shown when the captcha script is blocked", async ({
    page,
}) => {
    await page.route("https://www.google.com/recaptcha/api.js*", (route) =>
        route.abort(),
    );
    const blocked = page.waitForEvent("requestfailed", (request) =>
        request.url().includes("recaptcha"),
    );
    await page.goto("/contact");
    await blocked;
    await fillForm(page);
    await page.getByRole("checkbox").check();
    await submitButton(page).click();

    await expect(page.getByText("An error occurred")).toBeVisible();
});
