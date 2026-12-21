import type { Experience } from "@constants/experience";
import { BadgeList } from "@components/ui/badge-list";

// Roles are stored as "Role - Company"; split them so the company gets its own line.
function splitRole(role: string) {
  const i = role.lastIndexOf(" - ");
  return i === -1 ? { title: role, company: "" } : { title: role.slice(0, i), company: role.slice(i + 3) };
}

export function ExperienceCard({ exp }: { exp: Experience }) {
  const { title, company } = splitRole(exp.role);

  return (
    <div className="group flex w-full select-none items-start gap-4 rounded-none border border-muted/80 bg-muted/50 px-6 py-4 hover:bg-accent md:gap-6">
      {exp.logo && (
        <img
          src={exp.logo}
          alt={company || exp.role}
          loading="lazy"
          decoding="async"
          className="mt-1 h-10 w-10 shrink-0 rounded-md object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 md:h-12 md:w-12"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
          <div className="min-w-0">
            <p className="text-base text-foreground md:text-lg">{title}</p>
            {company && <p className="text-sm text-muted-foreground">{company}</p>}
          </div>
          <p className="shrink-0 whitespace-nowrap text-sm text-muted-foreground">
            {exp.start} - {exp.end}
          </p>
        </div>
        <BadgeList items={exp.skills} max={4} />
      </div>
    </div>
  );
}

export function ExperienceList({ value }: { value: Experience[] }) {
  return (
    <div className="flex flex-col gap-4">
      {value.map((e) => (
        <ExperienceCard key={e.role} exp={e} />
      ))}
    </div>
  );
}
