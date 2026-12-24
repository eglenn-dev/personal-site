"use client";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";

export function AuthorCard() {
    return (
        <div className="flex w-fit items-center gap-3 font-medium">
            <Avatar size="lg">
                <AvatarImage src="https://github.com/eglenn-dev.png" alt="" />
                <AvatarFallback>EG</AvatarFallback>
            </Avatar>
            Ethan Glenn
        </div>
    );
}
