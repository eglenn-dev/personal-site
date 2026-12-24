import type { Metadata } from "next";
import { DuckGame } from "@/components/duck-game";

export const metadata: Metadata = {
    title: "Not Found",
    description: "We couldn't find the page you're looking for",
    robots: {
        index: false,
        follow: false,
    },
};

export default function NotFound() {
    return (
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20">
            <h1 className="page-title">Page not found</h1>
            <p className="mt-5 mb-12 max-w-2xl text-xl text-muted-foreground">
                404. The page you are looking for does not exist. While
                you&apos;re here, help the duck dodge some broken links.
            </p>
            <DuckGame />
        </div>
    );
}
