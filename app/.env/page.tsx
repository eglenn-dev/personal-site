import type { Metadata } from "next";

export const metadata: Metadata = {
    title: ".env",
    description: "You really think I would do that?",
    robots: {
        index: false,
        follow: false,
    },
};

const FAKE_ENV = `# Top secret. Please don't tell anyone.
DATABASE_PASSWORD=hunter2
API_KEY=nice-try
AWS_SECRET_ACCESS_KEY=lol-no
ADMIN_PASSWORD=password123
WORTH_A_SHOT=true`;

export default function EnvPage() {
    return (
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20">
            <h1 className="page-title max-w-5xl">
                You really think I would do that?
            </h1>
            <p className="mt-5 max-w-2xl text-xl text-muted-foreground">
                Bold move, though. Respect. Here are all my secrets. Spend them
                wisely.
            </p>
            <pre className="mt-12 w-full max-w-xl overflow-x-auto rounded-xl bg-muted p-6 font-mono text-sm leading-relaxed">
                <code>{FAKE_ENV}</code>
            </pre>
        </div>
    );
}
