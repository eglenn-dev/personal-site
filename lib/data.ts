import type {
    Project,
    Experience,
    ExperienceLogo,
    SelectedWork,
} from "./types";

export function getProjects(): Project[] {
    return [
        {
            name: "Ember Health AI Companion",
            description:
                "Full-stack AI chat app with custom tools to help cancer patients and their families through their care journey, built through DataThink.",
            technologies: [
                "TypeScript",
                "React",
                "TanStack Start",
                "PostgreSQL",
            ],
            link: "https://emberhealth.ai",
        },
        {
            name: "KeepHours",
            description:
                "Time tracking, invoicing, and expense management for contractors, developed at DataThink. Includes a PWA mode and an MCP server for agent access.",
            technologies: [
                "TypeScript",
                "React",
                "TanStack Start",
                "Prisma",
                "PostgreSQL",
            ],
            link: "https://keephours.com",
        },
        {
            name: "Legrande Health Web App",
            description:
                "Full-stack health services web application supporting practices and fulfillment centers, built through DataThink.",
            technologies: ["TypeScript", "React", "Python"],
            link: "https://legrandehealth.com",
        },
        {
            name: "Gospel Help",
            description:
                "Built an API that allows users to search over 137,000 indexed historical records using natural language queries, and built a very nice frontend to facilitate study and research.",
            technologies: [
                "Python",
                "Sentence Transformers",
                "FastAPI",
                "React",
            ],
            link: "https://gospel.help",
        },
        {
            name: "I-Hack Winner 2025",
            description:
                "My team placed first in the 'Human Progress' category at the BYU-Idaho 2025 hackathon. We created a full-stack mock interview platform called 'Olin'. ",
            technologies: [
                "Next.js",
                "TypeScript",
                "Tailwind",
                "MongoDB",
                "Google Gemini",
            ],
            article: "/blog/i-hack-25",
        },
        {
            name: "Resumly.pro",
            description:
                "A full stack web app that generates resumes based on a user provided job posting URL. Custom Python backend scrapes important data from the job posting, and Gemini API is used to generate a tailored resume.",
            technologies: [
                "Python",
                "TypeScript",
                "React",
                "MongoDB",
                "Docker",
            ],
            link: "https://resumly.pro/",
            article: "/blog/resumly",
        },
        {
            name: "I-Hack Winner 2024",
            description:
                "Placed first in the 'Integrity & Might' category at the BYU-Idaho 2024 hackathon. My team created a full-stack community watch platform with custom user authentication, post management, and AI integration.",
            technologies: ["React", "TypeScript", "Next.js", "Firebase"],
            article:
                "https://www.linkedin.com/posts/eglenn-dev_mlh-hackathon-byui-activity-7253968115519127552-uleA/?utm_source=share&utm_medium=member_desktop",
        },
        {
            name: "Git Rewind",
            description:
                "A web application that provides users with a summary of their GitHub activity over the past year, including contributions, daily streaks, and more.",
            technologies: [
                "React",
                "TypeScript",
                "Next.js",
                "GraphQL",
                "GitHub API",
            ],
            link: "https://git-rewind.com/",
            article: "/blog/git-rewind",
        },
    ];
}

const DATATHINK_LOGO: ExperienceLogo = {
    src: "/datathink_logo.svg",
    invertInDark: true,
};
const BYUI_LOGO: ExperienceLogo = { src: "/byui_logo.png" };
const EMBER_LOGO: ExperienceLogo = { src: "/ember-logo.png" };

export function getExperiences(): Experience[] {
    return [
        {
            role: "Full-Stack Engineer",
            company: "DataThink",
            logo: DATATHINK_LOGO,
            period: "Dec 2025 - Present",
            skills: [
                "React",
                "TypeScript",
                "Python",
                "FastAPI",
                "PostgreSQL",
                "Next.js",
                "TanStack Start",
                "GCP",
            ],
            responsibilities: [
                "Lead engineer on a high-volume order management platform processing 11,000 orders across 115 medical practices, covering custom per-practice storefronts, order and shipment fulfillment, and the FastAPI and Postgres services behind them.",
                "Designed and built an in-platform calling and texting system from scratch: a custom call routing algorithm, call transfers, HIPAA/PCI-compliant encrypted recordings, and analytics that practices use to manage patient relationships.",
                "Primary engineer on KeepHours, DataThink's contractor platform for time tracking, invoicing, and client reporting (TanStack Start, Postgres, GCP), giving leadership clear visibility into contractor performance.",
                "Turn loose requests from clients and leadership into scoped specs, then build, test, and deploy them, shipping to production several times a week with AI coding agents in a reviewed, tested workflow.",
            ],
        },
        {
            role: "Lead Software Engineer",
            company: "Ember (via DataThink)",
            logo: EMBER_LOGO,
            period: "Aug 2026 - Present",
            skills: ["TypeScript", "React", "PostgreSQL"],
            responsibilities: [
                "Set the technical direction and architecture for Ember, an AI conversation companion for people facing serious illness, and own its delivery.",
                "Leading the move from a third-party chatbot vendor to Ember's own companion platform, covering the chat experience, onboarding and the admin tools.",
                "Designed the knowledge base pipeline that turns clinical source documents into searchable context for the AI companions, with background processing that resumes after failures.",
                "Own sign-up, conversion tracking and ad attribution across the marketing site and the app.",
            ],
        },
        {
            role: "Software Engineer Intern",
            company: "DataThink",
            logo: DATATHINK_LOGO,
            period: "Aug 2025 - Dec 2025",
            skills: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
            responsibilities: [
                "Triaged incoming bug reports and support tickets, diagnosing issues and resolving or routing them to keep the platform running smoothly.",
                "Designed and implemented an extension to the inventory management system to support new tracking and fulfillment workflows.",
                "Validated changes with unit and end-to-end testing, deploying to production multiple times per week.",
            ],
        },
        {
            role: "Team Lead & Web Developer",
            company: "David O. McKay Library - BYU-Idaho",
            logo: BYUI_LOGO,
            period: "Jul 2024 - Aug 2025",
            skills: [
                "Team Leadership",
                "Project Management",
                "React",
                "Next.js",
                "TypeScript",
            ],
            responsibilities: [
                "Led a lab supporting over 1,200 students and faculty monthly, while overseeing a team of 10+ graphic designers and 3D printer technicians.",
                "Proposed, designed, implemented, and deployed a full-stack web app in React, Next.js, and TypeScript for managing 3D print requests from library patrons, replacing a dated excel spreadsheet.",
                "Developed and maintained library websites of 30+ pages, including a new search bar experience that improved user experience for over 154,000 users in 2024.",
            ],
        },
        {
            role: "Applied Calculus Teaching Assistant",
            company: "Department of Mathematics - BYU-Idaho",
            logo: BYUI_LOGO,
            period: "Apr 2024 - Apr 2025",
            skills: ["R", "RStudio", "Data Analysis", "Calculus", "Teaching"],
            responsibilities: [
                "Met with 6-10 students weekly to troubleshoot R code and help them implement calculus one concepts to data analysis projects.",
                "Worked with two instructors to offer grading support and tutoring to multiple sections of the course.",
            ],
        },
        {
            role: "Lab Technician & Front-End Developer",
            company: "David O. McKay Library - BYU-Idaho",
            logo: BYUI_LOGO,
            period: "Jun 2023 - Jul 2024",
            skills: [
                "Front-End Development",
                "3D Printing",
                "HTML",
                "CSS",
                "JavaScript",
            ],
            responsibilities: [
                "Suggested and implemented changes that reduced page load time by 0.6 seconds and reduced CSS by 78% by removing unused and duplicate styles in favor of utility classes.",
                "Collaborated with a team of three to remodel the University Library website frontend by transitioning from jQuery and Bootstrap to CSS and Vanilla JS.",
            ],
        },
    ];
}

// Shown on the home page. KeepHours has its own featured card there.
export function getSelectedWork(): SelectedWork[] {
    return [
        {
            name: "Medical order platform",
            role: "Lead engineer, DataThink",
            details: [
                {
                    label: "Problem",
                    text: "Each medical practice needs its own storefront, with order and shipment fulfillment running behind it.",
                },
                {
                    label: "Owned",
                    text: "The storefronts, fulfillment, and the services behind them, plus a HIPAA/PCI-compliant calling and texting system I designed and built from scratch.",
                },
                {
                    label: "Result",
                    text: "11,000 orders processed across 115 practices.",
                },
            ],
        },
        {
            name: "Ember",
            role: "Lead software engineer, via DataThink",
            details: [
                {
                    label: "Problem",
                    text: "People facing serious illness need a companion they can talk to, grounded in clinical sources.",
                },
                {
                    label: "Owned",
                    text: "Technical direction, architecture, and delivery, including the pipeline that turns clinical documents into searchable context and resumes after failures.",
                },
                {
                    label: "Now",
                    text: "Moving from a third-party chatbot vendor to Ember's own platform.",
                },
            ],
            link: "https://emberhealth.ai",
        },
    ];
}
