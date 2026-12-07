import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { type SkillGroup, skillGroups } from "@/data/skills";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

const tiles: Record<Exclude<SkillGroup["size"], "aside">, { box: string; list: string }> = {
  feature: { box: "bg-soft md:col-span-2 lg:col-span-5", list: "grid gap-2 min-[360px]:grid-cols-2" },
  narrow: { box: "bg-paper lg:col-span-3", list: "grid gap-2" },
  medium: { box: "bg-paper lg:col-span-4", list: "grid gap-2" },
  full: { box: "bg-paper md:col-span-2 lg:col-span-12", list: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4" },
};

const labelOf = (skill: SkillGroup["skills"][number], locale: Locale) =>
  typeof skill === "string" ? { key: skill, label: skill } : { key: skill.en, label: skill[locale] };

export function Skills({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section bg-white">
      <div className="shell">
        <SectionHeading id="skills" index="04" eyebrow={t.skills.eyebrow} title={t.skills.title} />
        <div data-stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group) => {
            if (group.size === "aside") return null;
            const tile = tiles[group.size];
            return (
              <div key={group.id} className={`rounded-3xl p-5 sm:p-6 ${tile.box}`}>
                <h3 className="mb-4 text-xl font-semibold rtl:leading-normal">{group.title[locale]}</h3>
                <ul className={tile.list}>
                  {group.skills.map((skill) => {
                    const { key, label } = labelOf(skill, locale);
                    return (
                      <li key={key} className="skill">
                        <TechIcon name={key} className="size-5 text-accent-deep" />
                        {/* bdi keeps Latin names like React.js intact inside RTL text. */}
                        <bdi>{label}</bdi>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {skillGroups
          .filter((group) => group.size === "aside")
          .map((group) => (
            <div key={group.id} data-reveal className="mt-8 flex flex-col gap-4 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
              <h3 className="text-xl font-semibold">{group.title[locale]}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const { key, label } = labelOf(skill, locale);
                  return (
                    <li key={key} className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 px-4 py-2">
                      <TechIcon name={key} className="size-4 text-accent" />
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
      </div>
    </section>
  );
}
