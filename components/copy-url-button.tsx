"use client";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Link as LinkIcon, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function CopyUrlButton() {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (isCopied) {
            const timer = setTimeout(() => {
                setIsCopied(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [isCopied]);

    const onClickCopy = () => {
        if (typeof window !== "undefined") {
            navigator.clipboard.writeText(window.location.href);
            setIsCopied(true);
        }
    };

    return (
        <Tooltip open={isCopied}>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="-mr-3 text-muted-foreground"
                    onClick={onClickCopy}
                >
                    <span className="sr-only">Copy URL</span>
                    {isCopied ? (
                        <Check className="size-5" />
                    ) : (
                        <LinkIcon className="size-5" />
                    )}
                </Button>
            </TooltipTrigger>
            <TooltipContent>Copied URL to clipboard!</TooltipContent>
        </Tooltip>
    );
}
