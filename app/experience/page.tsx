import type { Metadata } from "next";
import { ContactBand } from "@/components/contact-band";
import { getExperiences } from "@/lib/data";
import { CareerChart } from "./career-chart";
import { Role } from "./role";

export const metadata: Metadata = {
    title: "Experience",
    description: "My work experience as a software engineer and developer",
    openGraph: {
        title: "Experience",
        description: "My work experience as a software engineer and developer",
        url: "/experience",
        type: "website",
        images: [
            {
                url: "/og?title=Experience&description=My+work+experience+as+a+software+engineer+and+developer",
                width: 1200,
                height: 630,
                alt: "Experience | Ethan Glenn",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Experience | Ethan Glenn",
        description: "My work experience as a software engineer and developer",
        images: [
            "/og?title=Experience&description=My+work+experience+as+a+software+engineer+and+developer",
        ],
    },
    alternates: {
        canonical: "/experience",
    },
};

export default function ExperiencePage() {
    const experiences = getExperiences();

    return (
        <>
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
                <h1 className="page-title">Experience</h1>
                <p className="mt-5 mb-14 text-xl text-muted-foreground">
                    My professional journey as a software engineer and developer.
                </p>
                <CareerChart experiences={experiences} />
                <div className="relative mt-20 pl-8 sm:mt-28 sm:pl-12">
                    <Rail />
                    {experiences.map((experience) => (
                        <Role key={experience.start} experience={experience} />
                    ))}
                </div>
            </div>
            <ContactBand />
        </>
    );
}

/** The dot sticks mid-screen, so scrolling carries it down the line. */
function Rail() {
    return (
        <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-4 overflow-y-clip before:absolute before:inset-y-0 before:left-[7px] before:w-0.5 before:bg-border"
        >
            <div className="sticky top-[40vh] size-4 rounded-full bg-brand before:absolute before:bottom-1/2 before:left-[7px] before:h-[500vh] before:w-0.5 before:bg-brand" />
        </div>
    );
}
