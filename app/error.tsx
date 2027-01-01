"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error() {
    return (
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20">
            <h1 className="page-title">There was an error</h1>
            <p className="mt-5 text-xl text-muted-foreground">
                500. Sorry, something went wrong on our end.
            </p>
            <Image
                src="/duck.webp"
                alt=""
                width={140}
                height={140}
                className="pointer-events-none my-10 select-none"
            />
            <Button asChild>
                <Link href="/">Return to home</Link>
            </Button>
        </div>
    );
}
