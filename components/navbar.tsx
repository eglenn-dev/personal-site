"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { OPEN_COMMAND_PALETTE } from "@/components/command-palette";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { revealTheme } from "@/lib/reveal-theme";
import { cn } from "@/lib/utils";

const pages = [
    { href: "/projects", label: "Projects" },
    { href: "/experience", label: "Experience" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
];

/** Where the dot sits for this link. The active one becomes the dot's anchor. */
function DotSpot({ active, className }: { active: boolean; className: string }) {
    return (
        <span
            aria-hidden
            className={cn(
                "nav-spot absolute size-2 rounded-full",
                active && "bg-brand",
                className,
            )}
            style={active ? { anchorName: "--nav-active" } : undefined}
        />
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const activePage = pages.find(
        ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    );

    return (
        <nav
            data-site-nav
            aria-label="Main"
            className="sticky top-0 z-50 border-b bg-background"
        >
            <div className="relative mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-8">
                <Link
                    href="/"
                    aria-label="Home"
                    aria-current={pathname === "/" ? "page" : undefined}
                    className="relative mr-3 flex h-full w-8 shrink-0 items-center sm:mr-8"
                >
                    <svg
                        viewBox="88 106 239 300"
                        className="h-6 fill-current"
                        aria-hidden
                    >
                        <path d="M326.49 406L88.31 406L88.31 106L325.13 106L325.13 164.63L161.95 164.63L161.95 228.27L303.31 228.27L303.31 281.45L161.95 281.45L161.95 346.91L326.49 346.91Z" />
                    </svg>
                    <DotSpot active={!activePage} className="top-9 left-[22px]" />
                </Link>
                {pages.map(({ href, label }) => {
                    const active = href === activePage?.href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className="relative flex h-full items-center px-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-foreground sm:px-4 sm:text-[15px]"
                        >
                            {label}
                            <DotSpot
                                active={active}
                                className="bottom-2.5 left-[calc(50%-4px)]"
                            />
                        </Link>
                    );
                })}
                <SearchButton />
                <ThemeButton />
                <span
                    aria-hidden
                    className="nav-dot pointer-events-none size-2 rounded-full bg-brand"
                />
            </div>
        </nav>
    );
}

function SearchButton() {
    return (
        <Button
            variant="ghost"
            className="ml-auto hidden text-muted-foreground sm:inline-flex"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE))}
        >
            <Search />
            <span className="hidden md:inline">Search</span>
            <Kbd className="hidden md:inline-flex">⌘K</Kbd>
        </Button>
    );
}

function ThemeButton() {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="-mr-2 ml-auto text-muted-foreground sm:ml-1"
            onClick={(event) =>
                revealTheme(
                    () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
                    event.currentTarget,
                )
            }
        >
            <Sun className="size-5 dark:hidden" />
            <Moon className="hidden size-5 dark:block" />
        </Button>
    );
}
