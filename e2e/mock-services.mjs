// Preloaded into the Next.js server (see NODE_OPTIONS in playwright.config.ts)
// so the real server code runs, but never reaches a third-party API.
import fs from "node:fs";
import path from "node:path";

const OUTBOX = path.join(process.cwd(), "test-results", "outbox.jsonl");
const realFetch = globalThis.fetch;

function verifyCaptcha(body) {
    const params = new URLSearchParams(body);
    // Tokens come from the grecaptcha stub in fixtures.ts: "<score>:<action>".
    const [score, action] = (params.get("response") ?? "").split(":");
    return {
        success: params.get("secret") === process.env.CAPTCHA_SECRET_KEY,
        hostname: "localhost",
        score: Number(score),
        action,
    };
}

function sendEmail(body) {
    fs.mkdirSync(path.dirname(OUTBOX), { recursive: true });
    fs.appendFileSync(OUTBOX, `${JSON.stringify(JSON.parse(body))}\n`);
    return { id: "e2e-email" };
}

const mocks = {
    "www.google.com/recaptcha/api/siteverify": verifyCaptcha,
    "api.resend.com/emails": sendEmail,
    "api.github.com/graphql": () => ({
        data: {
            user: {
                contributionsCollection: {
                    contributionCalendar: { totalContributions: 0, weeks: [] },
                },
                repositories: { nodes: [] },
            },
        },
    }),
    "api.openweathermap.org/data/2.5/weather": () => ({
        name: "Testville",
        main: { temp: 70 },
        weather: [{ main: "Clear", description: "clear sky" }],
        sys: { sunrise: 0, sunset: 0 },
    }),
};

globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const { host, pathname } = new URL(request.url);
    const mock = mocks[host + pathname];
    if (mock) return Response.json(mock(await request.text()));
    return realFetch(input, init);
};
