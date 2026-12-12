"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PartyPopper, X } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

const STORAGE_KEY = "fun-mode";
const CLASS_NAME = "fun-mode";
const SECRET = "fun";
// Touch devices have no keyboard to type the secret, so tapping any element
// marked data-fun-trigger (the name on the home page) this many times in
// quick succession opens the prompt too.
const TRIGGER_SELECTOR = "[data-fun-trigger]";
const TAPS_NEEDED = 5;
const MAX_TAP_GAP_MS = 600;
// Extra taps right after the prompt opens land on the overlay; ignore them
// for a moment so overshooting doesn't instantly dismiss the prompt.
const OUTSIDE_TAP_GRACE_MS = 800;

/**
 * Runs in <head> before first paint so a returning visitor doesn't see a flash
 * of the normal theme before fun mode kicks in.
 */
export const funModeInitScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="1")document.documentElement.classList.add("${CLASS_NAME}")}catch(e){}`;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function getSnapshot() {
    return document.documentElement.classList.contains(CLASS_NAME);
}

function getServerSnapshot() {
    return false;
}

function setFunMode(enabled: boolean) {
    const root = document.documentElement;
    root.classList.toggle(CLASS_NAME, enabled);
    try {
        if (enabled) localStorage.setItem(STORAGE_KEY, "1");
        else localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Storage can be unavailable (private mode, blocked cookies). Fun mode
        // still works for this page view.
    }
    if (enabled) {
        root.classList.add("fun-mode-entering");
        window.setTimeout(
            () => root.classList.remove("fun-mode-entering"),
            900,
        );
    }
    listeners.forEach((listener) => listener());
}

function isTypingTarget(target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) return false;
    return (
        target.isContentEditable ||
        target.closest("input, textarea, select, [contenteditable]") !== null
    );
}

const tickerItems = [
    "Fun mode: on",
    "Ship it",
    "Squash bugs",
    "Zero errors (probably)",
    "Deploy on Friday",
    "Full-stack, full send",
    "Works on my machine",
    "100% vibes",
];

function PixelBug({ className }: { className?: string }) {
    // 11x8 pixel critter. "x" = body, "o" = eye.
    const rows = [
        "..x.....x..",
        "...x...x...",
        "..xxxxxxx..",
        ".xxoxxxoxx.",
        "xxxxxxxxxxx",
        "x.xxxxxxx.x",
        "x.x.....x.x",
        "...xx.xx...",
    ];
    return (
        <svg
            viewBox="0 0 11 8"
            className={className}
            shapeRendering="crispEdges"
            aria-hidden
        >
            {rows.flatMap((row, y) =>
                row.split("").map((cell, x) =>
                    cell === "." ? null : (
                        <rect
                            key={`${x}-${y}`}
                            x={x}
                            y={y}
                            width={1}
                            height={1}
                            fill={cell === "o" ? "#fff" : "currentColor"}
                        />
                    ),
                ),
            )}
        </svg>
    );
}

function Starburst({
    className,
    label,
}: {
    className?: string;
    label: string;
}) {
    const points = Array.from({ length: 24 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 24;
        const radius = i % 2 === 0 ? 48 : 38;
        return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`;
    }).join(" ");
    return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden>
            <polygon
                points={points}
                fill="currentColor"
                stroke="#000"
                strokeWidth={3}
                strokeLinejoin="round"
            />
            <text
                x="50"
                y="57"
                textAnchor="middle"
                fontSize="20"
                fill="#000"
                style={{ fontFamily: "var(--font-fun-display), Impact" }}
            >
                {label}
            </text>
        </svg>
    );
}

function Smiley({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden>
            <circle
                cx="50"
                cy="50"
                r="46"
                fill="currentColor"
                stroke="#000"
                strokeWidth={4}
            />
            <rect x="32" y="30" width="9" height="18" rx="4.5" fill="#000" />
            <rect x="59" y="30" width="9" height="18" rx="4.5" fill="#000" />
            <path
                d="M28 60 Q50 82 72 60"
                fill="none"
                stroke="#000"
                strokeWidth={6}
                strokeLinecap="round"
            />
        </svg>
    );
}

function Bolt({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 100" className={className} aria-hidden>
            <path
                d="M40 2 L6 56 H30 L22 98 L58 40 H34 Z"
                fill="currentColor"
                stroke="#000"
                strokeWidth={4}
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Squiggle({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 120 40" className={className} aria-hidden>
            <path
                d="M4 20 Q19 2 34 20 T64 20 T94 20 T124 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={8}
                strokeLinecap="round"
            />
        </svg>
    );
}

function Ticker() {
    const items = [...tickerItems, ...tickerItems];
    return (
        <div className="fun-ticker" aria-hidden>
            <div className="fun-ticker__strip fun-ticker__strip--back">
                <div className="fun-ticker__track fun-ticker__track--reverse">
                    {items.map((item, i) => (
                        <span key={i} className="fun-ticker__item">
                            {item}
                            <span className="fun-ticker__star">✦</span>
                        </span>
                    ))}
                </div>
            </div>
            <div className="fun-ticker__strip fun-ticker__strip--front">
                <div className="fun-ticker__track">
                    {items.map((item, i) => (
                        <span key={i} className="fun-ticker__item">
                            {item}
                            <PixelBug className="fun-ticker__bug" />
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Stickers() {
    return (
        <div className="fun-stickers" aria-hidden>
            <Starburst
                label="FUN!"
                className="fun-sticker fun-sticker--burst"
            />
            <PixelBug className="fun-sticker fun-sticker--bug" />
            <Smiley className="fun-sticker fun-sticker--smiley" />
            <Bolt className="fun-sticker fun-sticker--bolt" />
            <Squiggle className="fun-sticker fun-sticker--squiggle" />
            <PixelBug className="fun-sticker fun-sticker--bug-2" />
        </div>
    );
}

export function FunMode() {
    const active = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot,
    );
    const [promptOpen, setPromptOpen] = useState(false);
    const promptOpenedAt = useRef(0);

    useEffect(() => {
        // Don't stack on top of another open dialog (e.g. the command palette).
        const dialogOpen = () =>
            document.querySelector('[role="dialog"]') !== null;

        let buffer = "";
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            if (event.repeat || event.key.length !== 1) return;
            if (isTypingTarget(event.target)) {
                buffer = "";
                return;
            }
            if (dialogOpen()) return;

            buffer = (buffer + event.key.toLowerCase()).slice(-SECRET.length);
            if (buffer === SECRET) {
                buffer = "";
                setPromptOpen(true);
            }
        };

        let taps = 0;
        let lastTapAt = 0;
        const isTrigger = (target: EventTarget | null) =>
            target instanceof Element &&
            target.closest(TRIGGER_SELECTOR) !== null;

        const handleClick = (event: MouseEvent) => {
            if (!isTrigger(event.target)) return;
            const now = performance.now();
            taps = now - lastTapAt <= MAX_TAP_GAP_MS ? taps + 1 : 1;
            lastTapAt = now;
            if (taps >= TAPS_NEEDED && !dialogOpen()) {
                taps = 0;
                promptOpenedAt.current = now;
                setPromptOpen(true);
            }
        };

        // Rapid clicks would otherwise select the name's text with a mouse.
        const handleMouseDown = (event: MouseEvent) => {
            if (event.detail > 1 && isTrigger(event.target)) {
                event.preventDefault();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        document.addEventListener("click", handleClick);
        document.addEventListener("mousedown", handleMouseDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("click", handleClick);
            document.removeEventListener("mousedown", handleMouseDown);
        };
    }, []);

    const confirm = () => {
        setFunMode(!active);
        setPromptOpen(false);
    };

    return (
        <>
            {active && (
                <>
                    <Ticker />
                    <Stickers />
                    <button
                        type="button"
                        className="fun-exit"
                        onClick={() => setFunMode(false)}
                    >
                        Exit fun mode
                        <X className="size-4" strokeWidth={3} />
                    </button>
                </>
            )}
            <Dialog open={promptOpen} onOpenChange={setPromptOpen}>
                <DialogContent
                    className="fun-invite"
                    showCloseButton={false}
                    onPointerDownOutside={(event) => {
                        const sinceOpen =
                            performance.now() - promptOpenedAt.current;
                        if (sinceOpen < OUTSIDE_TAP_GRACE_MS) {
                            event.preventDefault();
                        }
                    }}
                >
                    <Starburst
                        label={active ? "BYE?" : "FUN?"}
                        className="fun-invite__burst"
                    />
                    <PixelBug className="fun-invite__bug" />
                    <DialogHeader>
                        <p className="fun-invite__eyebrow">
                            <PartyPopper className="size-4" />
                            You found a secret
                        </p>
                        <DialogTitle className="fun-invite__title">
                            {active
                                ? "Leaving fun mode?"
                                : "Enter fun mode?"}
                        </DialogTitle>
                        <DialogDescription className="fun-invite__copy">
                            {active
                                ? "The site will go back to its usual calm self. You can always come back the same way you got here."
                                : "Fun mode gives every page on the site a loud, chunky, sticker-covered makeover. You can turn it off anytime."}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="fun-invite__actions">
                        <button
                            type="button"
                            className="fun-invite__button fun-invite__button--ghost"
                            onClick={() => setPromptOpen(false)}
                        >
                            {active ? "Keep the fun" : "Nah, keep it chill"}
                        </button>
                        <button
                            type="button"
                            className="fun-invite__button fun-invite__button--primary"
                            onClick={confirm}
                            autoFocus
                        >
                            {active ? "Turn it off" : "Heck yes, let's go"}
                        </button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
