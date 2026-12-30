"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { navItems } from "@/lib/nav-items";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
    return pathname.split("/")[1] === href.split("/")[1];
}

export default function Navbar() {
    const pathname = usePathname();
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <header
            data-site-nav
            className="z-50 border-b sm:sticky sm:top-0 bg-background/90 backdrop-blur-md supports-backdrop-filter:bg-background/75"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14">
                    <Link
                        href="/"
                        data-site-logo
                        aria-label="Ethan Glenn, home"
                        className="-ml-2 inline-flex size-10 items-center justify-center rounded-md font-display text-2xl font-extrabold tracking-tight text-primary sm:hidden"
                    >
                        E<span className="text-brand">.</span>
                    </Link>
                    <nav
                        aria-label="Main"
                        className="hidden items-center gap-1 sm:flex"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={
                                    isActive(pathname, item.href)
                                        ? "page"
                                        : undefined
                                }
                                className={cn(
                                    "inline-flex items-center rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors duration-150",
                                    isActive(pathname, item.href)
                                        ? "bg-muted text-primary"
                                        : "text-muted-foreground hover:bg-muted/60 hover:text-primary",
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="flex items-center gap-1">
                        <Button
                            variant="outline"
                            size="sm"
                            aria-label="Open command palette"
                            className="hidden sm:flex items-center gap-2 w-48 justify-start bg-muted/40 font-medium text-muted-foreground hover:text-foreground"
                            onClick={() => {
                                window.dispatchEvent(
                                    new KeyboardEvent("keydown", {
                                        key: "k",
                                        metaKey: true,
                                        bubbles: true,
                                    }),
                                );
                            }}
                        >
                            <Search className="h-4 w-4" />
                            <span className="text-sm">Search</span>
                            <Kbd className="ml-auto">⌘K</Kbd>
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Toggle theme"
                            className="-mr-2 size-10 text-muted-foreground hover:text-primary sm:mr-0 sm:size-9"
                            onClick={() =>
                                setTheme(
                                    resolvedTheme === "dark" ? "light" : "dark",
                                )
                            }
                        >
                            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                            <span className="sr-only">Toggle theme</span>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}

/**
 * Phone navigation: a tab bar docked to the bottom edge, within thumb reach.
 * Anything else pinned to the bottom of the screen should offset itself by
 * --tab-bar-height (see globals.css), which is 0 from the sm breakpoint up.
 */
export function MobileTabBar() {
    const pathname = usePathname();

    return (
        <nav
            data-site-tabs
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-40 h-(--tab-bar-height) border-t bg-background/90 backdrop-blur-md supports-backdrop-filter:bg-background/80 sm:hidden"
        >
            <ul className="grid h-full grid-cols-5">
                {navItems.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "group flex h-full touch-manipulation flex-col items-center justify-center gap-0.5 text-[11px] font-semibold outline-none transition-colors duration-150",
                                    active
                                        ? "text-primary"
                                        : "text-muted-foreground active:text-primary",
                                )}
                            >
                                <span
                                    data-tab-icon
                                    className={cn(
                                        "flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150 group-focus-visible:ring-2 group-focus-visible:ring-ring",
                                        active && "bg-muted",
                                    )}
                                >
                                    <item.icon
                                        className="size-5"
                                        strokeWidth={active ? 2.25 : 1.75}
                                        aria-hidden
                                    />
                                </span>
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
