import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/data";
import { techIcons } from "@/lib/icons";
import type { Project } from "@/lib/types";

export const metadata: Metadata = {
    title: "Projects",
    description: "List of projects I've worked on and contributed to",
    openGraph: {
        title: "Projects",
        description: "List of projects I've worked on and contributed to",
        url: "/projects",
        type: "website",
        images: [
            {
                url: "/og?title=Projects&description=List+of+projects+I've+worked+on+and+contributed+to",
                width: 1200,
                height: 630,
                alt: "Projects | Ethan Glenn",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Projects | Ethan Glenn",
        description: "List of projects I've worked on and contributed to",
        images: [
            "/og?title=Projects&description=List+of+projects+I've+worked+on+and+contributed+to",
        ],
    },
    alternates: {
        canonical: "/projects",
    },
};

export default function ProjectsPage() {
    return (
        <>
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
                <h1 className="page-title mb-12 sm:mb-16">My projects</h1>
                {getProjects().map((project, index) => (
                    <ProjectRow
                        key={project.name}
                        project={project}
                        eagerImage={index === 0}
                    />
                ))}
            </div>
            <ContactBand />
        </>
    );
}

/** Projects without a screenshot put their details where it would have been. */
function ProjectRow({
    project,
    eagerImage,
}: {
    project: Project;
    eagerImage: boolean;
}) {
    const { name, screenshot } = project;

    return (
        <section className="grid gap-x-16 gap-y-8 border-t py-10 sm:py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
                <h2 className="text-3xl leading-[1.08] sm:text-4xl">{name}</h2>
                {screenshot && <ProjectDetails project={project} />}
            </div>
            <div className="lg:col-span-7">
                {screenshot ? (
                    <div className="slide-up overflow-hidden rounded-xl border">
                        <Image
                            src={screenshot}
                            alt={`${name} home page`}
                            width={1920}
                            height={1200}
                            loading={eagerImage ? "eager" : "lazy"}
                            sizes="(min-width: 80rem) 680px, (min-width: 64rem) 55vw, 100vw"
                            className="aspect-16/10 w-full object-cover object-left-top"
                        />
                    </div>
                ) : (
                    <ProjectDetails project={project} />
                )}
            </div>
        </section>
    );
}

function ProjectDetails({ project }: { project: Project }) {
    return (
        <div className="not-first:mt-5">
            <p className="max-w-[60ch] text-[17px] leading-relaxed text-pretty">
                {project.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-muted-foreground">
                {project.technologies.map((tech) => {
                    const Icon = techIcons[tech];
                    return (
                        <li key={tech} className="flex items-center gap-2">
                            <Icon width={18} height={18} />
                            {tech}
                        </li>
                    );
                })}
            </ul>
            <ProjectLinks project={project} />
        </div>
    );
}

function ProjectLinks({
    project: { name, link, article },
}: {
    project: Project;
}) {
    const articleIsExternal = article?.startsWith("http");

    return (
        <div className="mt-8 flex flex-wrap gap-3">
            {link && (
                <Button asChild>
                    <a href={link} target="_blank" rel="noreferrer">
                        Visit site
                        <span className="sr-only">for {name}</span>
                        <ArrowUpRight />
                    </a>
                </Button>
            )}
            {article && (
                <Button asChild variant="outline">
                    <Link
                        href={article}
                        target={articleIsExternal ? "_blank" : undefined}
                    >
                        Read more
                        <span className="sr-only">about {name}</span>
                        {articleIsExternal ? <ArrowUpRight /> : <ArrowRight />}
                    </Link>
                </Button>
            )}
        </div>
    );
}
