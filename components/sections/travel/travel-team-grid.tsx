import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { groupLeadershipTeam } from "@/content/shared/group-team-data";

export function TravelTeamGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {groupLeadershipTeam.map((member) => (
        <article
          key={member.id}
          className="overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-5 shadow-[var(--shadow-card)]"
        >
          <EditorialMediaFrame
            image={member.photo}
            alt={member.photoAlt}
            placeholderLabel={member.name}
            aspect="4/5"
            objectPosition="top"
            sizes="(max-width: 767px) 100vw, 33vw"
          />
          <span className="mt-4 block font-mono text-[11px] tracking-[0.14em] text-gold-text uppercase">
            {member.role}
          </span>
          <h3 className="mt-1 font-serif text-xl font-semibold text-primary">
            {member.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {member.travelBio}
          </p>
        </article>
      ))}
    </div>
  );
}
