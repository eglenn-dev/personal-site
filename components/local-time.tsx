"use client";
import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
    const interval = setInterval(onTick, 1000);
    return () => clearInterval(interval);
}

const getTime = () =>
    new Date().toLocaleTimeString("en-US", {
        timeZone: process.env.NEXT_PUBLIC_TIMEZONE,
        hour: "numeric",
        minute: "2-digit",
    });

export function LocalTime() {
    const time = useSyncExternalStore(subscribe, getTime, () => "--:-- --");
    return <time>{time}</time>;
}
