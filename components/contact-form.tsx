"use client";
import { useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { sendContactEmail } from "@/app/actions";
import Link from "next/link";

interface ReCaptchaV3 {
    ready: (cb: () => void) => void;
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
}

declare global {
    interface Window {
        grecaptcha?: ReCaptchaV3;
    }
}

const SUCCESS_KEY = "contactFormSuccess";
const subscribeToNothing = () => () => {};

async function getCaptchaToken() {
    const siteKey = process.env.NEXT_PUBLIC_CAPTCHA;
    const captcha = window.grecaptcha;
    // Script not loaded yet (very fast submit) or misconfigured key.
    if (!captcha || !siteKey) throw new Error("reCAPTCHA is not available");

    await new Promise<void>((resolve) => captcha.ready(resolve));
    const token = await captcha.execute(siteKey, { action: "contact" });
    if (!token) throw new Error("reCAPTCHA returned no token");
    return token;
}

export default function ContactForm() {
    const [status, setStatus] = useState<
        "idle" | "sending" | "sent" | "failed"
    >("idle");
    const [acceptTerms, setAcceptTerms] = useState(false);
    const sentEarlier = useSyncExternalStore(
        subscribeToNothing,
        () => sessionStorage.getItem(SUCCESS_KEY) === "true",
        () => false,
    );

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const field = (name: string) => formData.get(name)?.toString() ?? "";
        setStatus("sending");

        try {
            const sent = await sendContactEmail(
                field("name"),
                field("email"),
                field("message"),
                await getCaptchaToken(),
            );
            if (!sent) throw new Error("The message was not accepted");
            sessionStorage.setItem(SUCCESS_KEY, "true");
            setStatus("sent");
        } catch (error) {
            console.error("Failed to send contact message:", error);
            setStatus("failed");
        }
    }

    if (status === "sent" || (status === "idle" && sentEarlier)) {
        return <MessageSent />;
    }

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <Script
                src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_CAPTCHA}`}
                strategy="afterInteractive"
            />
            <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" id="name">
                    <Input id="name" name="name" autoComplete="name" required />
                </Field>
                <Field label="Email" id="email">
                    <Input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                    />
                </Field>
            </div>
            <Field label="Message" id="message">
                <Textarea
                    id="message"
                    name="message"
                    className="min-h-48"
                    required
                />
            </Field>
            <div className="flex items-center gap-3">
                <Checkbox
                    id="privacy"
                    name="privacy"
                    aria-label="I agree to the Privacy Policy"
                    required
                    checked={acceptTerms}
                    onCheckedChange={(checked) =>
                        setAcceptTerms(checked === true)
                    }
                />
                <span>
                    I agree to the{" "}
                    <PrivacyPolicy onAccept={() => setAcceptTerms(true)} />
                </span>
            </div>
            <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
            </Button>
            {status === "failed" && (
                <p role="alert" className="font-medium text-destructive">
                    An error occurred while sending your message. Please try
                    again later.
                </p>
            )}
            <p className="text-sm text-muted-foreground">
                This site is protected by reCAPTCHA and the Google{" "}
                <a
                    href="https://policies.google.com/privacy"
                    className="underline underline-offset-2"
                >
                    Privacy Policy
                </a>{" "}
                and{" "}
                <a
                    href="https://policies.google.com/terms"
                    className="underline underline-offset-2"
                >
                    Terms of Service
                </a>{" "}
                apply.
            </p>
        </form>
    );
}

function Field({
    label,
    id,
    children,
}: {
    label: string;
    id: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="block font-semibold">
                {label}
            </label>
            {children}
        </div>
    );
}

function MessageSent() {
    return (
        <div>
            <h2 className="flex items-baseline gap-3 text-3xl">
                <span
                    aria-hidden
                    className="dot-grow size-4 rounded-full bg-brand"
                />
                Message sent
            </h2>
            <p className="mt-4 mb-8 text-lg text-muted-foreground">
                Thanks for reaching out. I&apos;ll get back to you as soon as
                possible.
            </p>
            <div className="flex gap-3">
                <Button asChild>
                    <Link href="/blog">View blog</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/projects">View projects</Link>
                </Button>
            </div>
        </div>
    );
}

function PrivacyPolicy({ onAccept }: { onAccept: () => void }) {
    return (
        <Dialog>
            <DialogTrigger className="cursor-pointer font-medium underline decoration-brand decoration-2 underline-offset-4">
                Privacy Policy
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Privacy Policy</DialogTitle>
                    <DialogDescription>
                        By submitting this form, you agree to the following:
                    </DialogDescription>
                </DialogHeader>
                <ul className="list-disc space-y-3 pl-5 text-base">
                    <li>
                        You will receive a response via email to the provided
                        email address.
                    </li>
                    <li>
                        Your information will be kept confidential and used
                        solely for the purpose of responding to your inquiry.
                    </li>
                    <li>
                        Your email will only be saved in server logs, and my
                        personal email inbox for the purpose of responding to
                        your inquiry.
                    </li>
                </ul>
                <div className="flex gap-3">
                    <DialogClose asChild>
                        <Button onClick={onAccept}>Accept</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button variant="outline">Close</Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
}
