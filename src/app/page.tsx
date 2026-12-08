import { CircuitTimeline } from "@/components/circuit/circuit-timeline";
import { Led } from "@/components/circuit/led";
import { SectionHeading } from "@/components/circuit/section-heading";
import { SkillChip } from "@/components/circuit/skill-chip";
import { Icons } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, MailIcon, NotebookIcon } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

export default async function Page() {
  const currentJob = DATA.work.find((job) => job.end === "Present");
  const posts = (await getBlogPosts())
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime()
    )
    .slice(0, 3);

  return (
    <main className="flex min-h-[100dvh] flex-col space-y-14">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="flex justify-between gap-4">
            <div className="flex flex-1 flex-col space-y-3">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <span className="font-mono text-xs text-trace">
                  {"// hello, world"}
                </span>
              </BlurFade>
              <div className="flex items-center gap-3">
                <BlurFadeText
                  delay={BLUR_FADE_DELAY}
                  className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                  yOffset={8}
                  text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
                />
                <BlurFade delay={BLUR_FADE_DELAY * 2}>
                  <Led mode="blink" className="size-3 sm:size-4" />
                </BlurFade>
              </div>
              <BlurFadeText
                className="max-w-[600px] text-muted-foreground md:text-xl"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              {currentJob && (
                <BlurFade delay={BLUR_FADE_DELAY * 3}>
                  <Link
                    href={currentJob.href || "#work"}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-trace/40 bg-card/80 px-3 py-1 font-mono text-xs transition-colors hover:border-trace"
                  >
                    <Led mode="pulse" className="size-2" />
                    <span className="hidden text-muted-foreground sm:inline">
                      currently
                    </span>
                    <span className="whitespace-nowrap">
                      {currentJob.title} @ {currentJob.company}
                    </span>
                  </Link>
                </BlurFade>
              )}
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <div className="relative rounded-full p-1.5 ring-2 ring-trace/60 ring-offset-4 ring-offset-background">
                <Avatar className="size-24 sm:size-28">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                  <AvatarFallback>{DATA.initials}</AvatarFallback>
                </Avatar>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded bg-background px-1 font-mono text-[10px] text-trace">
                  R1
                </span>
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="flex flex-wrap gap-2">
              <Link
                href={DATA.contact.social.email.url}
                className={cn(buttonVariants({ size: "sm" }), "gap-2")}
              >
                <MailIcon className="size-4" />
                Email me
              </Link>
              <Link
                href="/blog"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "gap-2 bg-card/80"
                )}
              >
                <NotebookIcon className="size-4" />
                Read the blog
              </Link>
              <Link
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "gap-2 bg-card/80"
                )}
              >
                <Icons.github className="size-4" />
                GitHub
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="about" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <SectionHeading index="01" title="About" />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      <section id="work" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <SectionHeading index="02" title="Work Experience" />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <CircuitTimeline
            entries={DATA.work.map((work) => ({
              key: work.company,
              title: work.company,
              subtitle: work.title,
              href: work.href,
              logoUrl: work.logoUrl,
              location: work.location,
              period: `${work.start} – ${work.end ?? "Present"}`,
              description: work.description,
              current: work.end === "Present",
            }))}
          />
        </BlurFade>
      </section>

      <section id="education" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 9} inView>
          <SectionHeading index="03" title="Education" />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 10} inView>
          <CircuitTimeline
            entries={DATA.education.map((education) => ({
              key: education.school,
              title: education.school,
              subtitle: education.degree,
              href: education.href,
              logoUrl: education.logoUrl,
              period: `${education.start} – ${education.end}`,
              current: Number(education.end) > new Date().getFullYear(),
            }))}
          />
        </BlurFade>
      </section>

      <section id="skills" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 11} inView>
          <SectionHeading index="04" title="Skills" />
        </BlurFade>
        <div className="grid gap-3">
          {DATA.skillGroups.map((group, id) => (
            <BlurFade
              key={group.designator}
              delay={BLUR_FADE_DELAY * 12 + id * 0.08}
              inView
            >
              <SkillChip
                designator={group.designator}
                label={group.label}
                items={group.items}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 13} inView>
          <SectionHeading index="05" title="Things I've Built" />
          <p className="mt-2 text-sm text-muted-foreground">
            Side projects across the stack, from ESP8266 rain alerts and
            therapy games to Go CLI tools and Figma plugins.
          </p>
        </BlurFade>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 14 + id * 0.05}
              inView
            >
              <ProjectCard
                href={project.href}
                title={project.title}
                description={project.description}
                tags={project.technologies}
                image={project.image}
                video={project.video}
                links={project.links}
                kind={project.kind}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section id="writing" className="space-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 15} inView>
            <SectionHeading index="06" title="Latest Writing" />
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 16} inView>
            <ul className="divide-y rounded-lg border bg-card/80">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-1 p-4 transition-colors hover:bg-accent/50 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <time className="shrink-0 font-mono text-[11px] tabular-nums text-trace">
                      {post.metadata.publishedAt}
                    </time>
                    <div className="min-w-0">
                      <div className="text-sm font-medium group-hover:text-trace">
                        {post.metadata.title}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {post.metadata.summary}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 17} inView>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-xs text-trace hover:underline"
            >
              all posts <ArrowRightIcon className="size-3" />
            </Link>
          </BlurFade>
        </section>
      )}

      <section id="contact" className="pb-16">
        <BlurFade delay={BLUR_FADE_DELAY * 18} inView>
          <div className="relative overflow-hidden rounded-xl border border-trace/40 bg-card/90 p-6 text-center sm:p-10">
            <div className="mb-3 flex items-center justify-center gap-2 font-mono text-xs text-trace">
              <Led mode="pulse" className="size-2" />
              {"// 07 · contact"}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Let&apos;s build something
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-sm text-muted-foreground sm:text-base">
              Want to talk about backend systems, IoT or a side project? Email
              is the fastest way to reach me.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link
                href={DATA.contact.social.email.url}
                className={cn(buttonVariants(), "gap-2")}
              >
                <MailIcon className="size-4" />
                {DATA.contact.email}
              </Link>
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
              >
                <Icons.linkedin className="size-4" />
                LinkedIn
              </Link>
              <Link
                href={DATA.contact.social.X.url}
                target="_blank"
                className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
              >
                <Icons.x className="size-4" />X
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
