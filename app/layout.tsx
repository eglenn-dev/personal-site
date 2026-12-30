import type { Metadata } from "next";
import {
    Bowlby_One,
    Bricolage_Grotesque,
    IBM_Plex_Mono,
    Inter,
    JetBrains_Mono,
    Rubik,
} from "next/font/google";
import "./globals.css";
import "./fun-mode.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar, { MobileTabBar } from "@/components/navbar";
import { Footer, FooterSkeleton } from "@/components/footer";
import { CommandPaletteProvider } from "@/components/command-palette-provider";
import { FunMode, funModeInitScript } from "@/components/fun-mode";
import GoogleAnalytics from "@/components/analytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PersonJsonLd, WebSiteJsonLd } from "@/components/json-ld";
import {
    SITE_URL,
    SITE_NAME,
    SITE_DESCRIPTION,
    TWITTER_HANDLE,
} from "@/lib/site-config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({
    subsets: ["latin"],
    variable: "--font-bricolage",
});
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
});

// Fun mode fonts (see components/fun-mode.tsx). Not preloaded: browsers only
// download them once fun mode actually uses them.
const funSans = Rubik({
    subsets: ["latin"],
    variable: "--font-fun-sans",
    preload: false,
});
const funDisplay = Bowlby_One({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-fun-display",
    preload: false,
});
const funMono = IBM_Plex_Mono({
    weight: ["400", "500", "600"],
    subsets: ["latin"],
    variable: "--font-fun-mono",
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_NAME,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: [
        "Ethan Glenn",
        "Full Stack Engineer",
        "Software Engineer",
        "Web Developer",
        "TypeScript",
        "React",
        "Python",
        "Next.js",
        "Portfolio",
    ],
    authors: [{ name: "Ethan Glenn", url: SITE_URL }],
    creator: "Ethan Glenn",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
        images: [
            {
                url: "/og",
                width: 1200,
                height: 630,
                alt: SITE_NAME,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
        creator: TWITTER_HANDLE,
        images: ["/og"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: SITE_URL,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
            <head>
                <PersonJsonLd />
                <WebSiteJsonLd />
                <script
                    dangerouslySetInnerHTML={{ __html: funModeInitScript }}
                />
            </head>
            <body
                className={`${inter.variable} ${bricolage.variable} ${jetbrainsMono.variable} ${funSans.variable} ${funDisplay.variable} ${funMono.variable} font-sans`}
            >
                <NuqsAdapter>
                    <TooltipProvider delayDuration={400}>
                        <ThemeProvider
                            attribute="class"
                            defaultTheme="system"
                            enableSystem
                            disableTransitionOnChange
                        >
                            <div className="flex flex-col min-h-screen pb-(--tab-bar-height)">
                                <Navbar />
                                <MobileTabBar />
                                <FunMode />
                                <CommandPaletteProvider />
                                <main className="grow">{children}</main>
                                <Suspense fallback={<FooterSkeleton />}>
                                    <Footer />
                                </Suspense>
                            </div>
                        </ThemeProvider>
                        {process.env.NODE_ENV === "production" && (
                            <>
                                <GoogleAnalytics />
                                <Analytics />
                            </>
                        )}
                        <SpeedInsights />
                        <Toaster
                            richColors
                            position="bottom-left"
                            offset={{
                                bottom: "calc(var(--tab-bar-height) + 24px)",
                            }}
                            mobileOffset={{
                                bottom: "calc(var(--tab-bar-height) + 16px)",
                            }}
                        />
                    </TooltipProvider>
                </NuqsAdapter>
            </body>
        </html>
    );
}
