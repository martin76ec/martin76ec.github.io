import type { Experience } from "@constants/experience";
import { DotList, ListRow, Tile } from "./terminal-list";

// Roles are stored as "Role - Company"; split them so the company gets its own line.
function splitRole(role: string) {
  const i = role.lastIndexOf(" - ");
  return i === -1 ? { title: role, company: "" } : { title: role.slice(0, i), company: role.slice(i + 3) };
}

export function ExperienceRow({ exp }: { exp: Experience }) {
  const { title, company } = splitRole(exp.role);
  const dates = `${exp.start} – ${exp.end}`;

  return (
    <ListRow tile={<Tile src={exp.logo} alt={company || exp.role} />} aside={dates}>
      <p className="text-base font-bold text-foreground md:text-lg">{title}</p>
      {company && (
        <p className="text-sm text-muted-foreground">
          {company}
          <span className="sm:hidden"> · {dates}</span>
        </p>
      )}
      {exp.summary && <p className="text-sm text-foreground/80">{exp.summary}</p>}
      <DotList items={exp.skills} />
    </ListRow>
  );
}

export function ExperienceList({ value }: { value: Experience[] }) {
  return (
    <div className="flex flex-col">
      {value.map((e) => (
        <ExperienceRow key={e.role} exp={e} />
      ))}
    </div>
  );
}
