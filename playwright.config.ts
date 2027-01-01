import path from "node:path";
import { pathToFileURL } from "node:url";
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;
const mockServices = pathToFileURL(
    path.join(__dirname, "e2e", "mock-services.mjs"),
).href;

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI
        ? [["github"], ["html", { open: "never" }]]
        : "list",
    use: {
        baseURL,
        trace: "on-first-retry",
        screenshot: "only-on-failure",
    },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
    webServer: {
        command: `bun run build && bun run start --port ${PORT}`,
        url: baseURL,
        timeout: 300_000,
        // Always start our own server: an existing one wouldn't have the
        // mocks, so the contact tests could send real email.
        reuseExistingServer: false,
        // These take precedence over any values in a local .env file.
        env: {
            NODE_OPTIONS: `--import=${mockServices}`,
            RESEND_API_KEY: "re_e2e",
            RESEND_WEBHOOK_SECRET: "whsec_ZTJl",
            CAPTCHA_SECRET_KEY: "e2e-captcha-secret",
            NEXT_PUBLIC_CAPTCHA: "e2e-site-key",
            DOMAIN: "localhost",
            FROM_EMAIL: "from@example.com",
            OWNER_EMAIL: "owner@example.com",
            NO_REPLY_EMAIL: "no-reply@example.com",
            BOOKING_URL: "/contact",
            GITHUB_TOKEN: "e2e",
            OPEN_WEATHER_API_KEY: "e2e",
            WEATHER_LAT: "0",
            WEATHER_LONG: "0",
            NEXT_PUBLIC_TIMEZONE: "America/Denver",
        },
    },
});
