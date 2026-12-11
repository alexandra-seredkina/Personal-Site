import { getTranslations } from "next-intl/server";
import { projects } from "@/config/profile";
import { ArrowUpRightIcon } from "../icons/ui-icons";
import { Reveal } from "../motion/reveal";
import { Character } from "../ui/character";
import { Container } from "../ui/container";
import { ProjectGallery } from "../ui/project-gallery";
import { SectionHeader } from "../ui/section-header";
import { Tag } from "../ui/tag";

type ProjectEntry = (typeof projects)[number];
type ScreenKey = {
  [P in ProjectEntry as P["id"]]: `items.${P["id"]}.screens.${P["screens"][number]["id"]}`;
}[ProjectEntry["id"]];

export async function Projects() {
  const t = await getTranslations("Projects");

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-10 sm:py-14">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <SectionHeader id="projects" eyebrow={t("eyebrow")} title={t("title")} />
          <Character
            pose="laptop"
            alt={t("laptopAlt")}
            sizes="7rem"
            className="mb-6 hidden h-auto w-28 sm:block"
          />
        </div>
        <ul className="space-y-6">
          {projects.map((project) => {
            const title = t(`items.${project.id}.title`);
            const screens = project.screens.map((screen) => {
              const key = `items.${project.id}.screens.${screen.id}` as ScreenKey;
              return {
                ...screen,
                label: t(`${key}.label`),
                alt: t(`${key}.alt`),
              };
            });

            return (
              <Reveal
                as="li"
                key={project.id}
                className="group card relative overflow-hidden p-5 sm:p-7 transition hover:border-accent/40"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 size-48 rounded-full bg-accent/0 blur-3xl transition duration-500 group-hover:bg-accent/25"
                />
                <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8">
                  <ProjectGallery
                    screens={screens}
                    groupLabel={`${title} — ${t("screensLabel")}`}
                  />

                  <div className="min-w-0 flex flex-col">
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">{title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">
                      {t(`items.${project.id}.body`)}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                    {project.links.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                          >
                            {t(link.id)}
                            <ArrowUpRightIcon className="size-4" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
