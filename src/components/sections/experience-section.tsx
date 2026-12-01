import Image from "next/image";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-12 space-y-12">
      {/* <div>
        <SectionHeading
          title="Experience"
          subtitle="Roles and teams I have contributed to."
        />
        <div className="space-y-4">
          {experienceData.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>
                    {item.role} · {item.company}
                  </CardTitle>
                  <span className="text-xs text-zinc-500">
                    {item.startDate} — {item.endDate}
                  </span>
                </div>
                <CardDescription>{item.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
                <ul className="list-disc space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-1">
                  {item.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div> */}

      <div>
        <SectionHeading
          title="Education"
          subtitle="Academic journey and institutions I have attended."
        />

        <div className="relative mt-10">
          {/* Vertical timeline spine: left on mobile, centered on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-zinc-300 via-zinc-200 to-transparent md:left-1/2 md:-translate-x-1/2 dark:from-zinc-700 dark:via-zinc-800"
          />

          <div className="space-y-8 md:space-y-12">
            {educationData.map((edu, index) => {
              const isLeft = index % 2 === 0;
              const isCurrent =
                edu.endDate.toLowerCase() === "currently" ||
                edu.endDate.toLowerCase() === "present";

              return (
                <div
                  key={edu.id}
                  className="relative grid items-center md:grid-cols-2 md:gap-12"
                >
                  {/* Center / left timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-xs md:top-1/2 md:left-1/2 md:h-10 md:w-10 md:-translate-y-1/2 dark:border-zinc-700 dark:bg-zinc-950"
                  >
                    <LuGraduationCap
                      className={cn(
                        "h-4 w-4 md:h-5 md:w-5",
                        isCurrent
                          ? "text-emerald-600 dark:text-red-500"
                          : "text-zinc-600 dark:text-zinc-400"
                      )}
                    />
                  </div>

                  {/* Opposite-side date milestone (desktop zigzag balance) */}
                  <div
                    className={cn(
                      "hidden items-center md:flex",
                      isLeft
                        ? "md:col-start-2 md:justify-start md:pl-2"
                        : "md:col-start-1 md:row-start-1 md:justify-end md:pr-2"
                    )}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                      {isCurrent ? (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-red-500" />
                      ) : (
                        <FiCalendar className="h-3.5 w-3.5 text-zinc-400" />
                      )}
                      <span className="font-mono">
                        {edu.startDate} — {edu.endDate}
                      </span>
                    </div>
                  </div>

                  {/* Education card */}
                  <div
                    className={cn(
                      "pl-11 md:pl-0",
                      isLeft
                        ? "md:col-start-1 md:row-start-1 md:pr-2"
                        : "md:col-start-2 md:pl-2"
                    )}
                  >
                    <div className="group relative rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-950 dark:hover:border-zinc-700 dark:hover:shadow-black/30">
                      <div className="flex items-start gap-4">
                        {/* School logo slot */}
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-1.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
                          {edu.logo ? (
                            <Image
                              src={edu.logo}
                              alt={`${edu.institution} logo`}
                              width={48}
                              height={48}
                              className="h-full w-full rounded-lg object-contain"
                            />
                          ) : (
                            <LuGraduationCap
                              aria-hidden="true"
                              className="h-6 w-6 text-zinc-400 dark:text-zinc-500"
                            />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-base font-semibold tracking-tight text-zinc-900 sm:text-lg dark:text-zinc-100">
                              {edu.degree}
                            </h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                            {edu.institutionUrl ? (
                              <a
                                href={edu.institutionUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-zinc-800 transition-colors hover:underline dark:text-zinc-200"
                              >
                                {edu.institution}
                              </a>
                            ) : (
                              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                                {edu.institution}
                              </span>
                            )}
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <FiMapPin className="h-3.5 w-3.5 text-zinc-400" />
                              {edu.location}
                            </span>
                          </div>

                          {/* Period badge for mobile */}
                          <div className="pt-1 md:hidden">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                              {isCurrent ? (
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-red-500" />
                              ) : null}
                              {edu.startDate} — {edu.endDate}
                            </span>
                          </div>
                        </div>
                      </div>

                      {edu.description ? (
                        <p className="mt-4 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-900 dark:text-zinc-400">
                          {edu.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
