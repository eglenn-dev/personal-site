import { flushSync } from "react-dom";

/** Runs a theme change as a circle opening out of the given element. */
export function revealTheme(applyTheme: () => void, origin?: Element) {
    if (!document.startViewTransition) {
        applyTheme();
        return;
    }

    if (origin) {
        const { left, top, width, height } = origin.getBoundingClientRect();
        const { style } = document.documentElement;
        style.setProperty("--reveal-x", `${left + width / 2}px`);
        style.setProperty("--reveal-y", `${top + height / 2}px`);
    }

    document.startViewTransition(() => flushSync(applyTheme));
}
