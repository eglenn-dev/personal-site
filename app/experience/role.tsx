import Image from "next/image";
import type { Experience } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const formatMonth = (month: string) =>
    formatDate(`${month}-01`, { day: undefined });

export const roleId = ({ start }: Experience) => `role-${start}`;

export function Role({ experience }: { experience: Experience }) {
    const { role, company, logo, start, end, skills, responsibilities } =
        experience;

    return (
        <section
            id={roleId(experience)}
            className="grid gap-x-16 gap-y-6 pb-16 last:pb-0 sm:pb-20 lg:grid-cols-12"
        >
            <div className="lg:col-span-5">
                <Image
                    src={logo.src}
                    alt=""
                    width={48}
                    height={48}
                    className={cn(
                        "mb-4 size-10 rounded-sm",
                        logo.invertInDark && "dark:invert",
                    )}
                />
                <h2 className="text-2xl leading-tight sm:text-[1.75rem]">
                    {role}
                </h2>
                <p className="mt-2 text-[17px]">{company}</p>
                <p className="mt-1 text-[15px] text-muted-foreground">
                    {formatMonth(start)} - {end ? formatMonth(end) : "Present"}
                </p>
            </div>
            <div className="max-w-[65ch] lg:col-span-7">
                <ul className="space-y-4 text-[17px] leading-relaxed">
                    {responsibilities?.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                    ))}
                </ul>
                <p className="mt-5 text-[15px] text-muted-foreground">
                    {skills.join(", ")}
                </p>
            </div>
        </section>
    );
}
