import { getContent } from "@/content";
import { flagshipProjects } from "@/lib/projects";
import { SectionHeader } from "../ui/primitives";
import { FlagshipCard, ProjectCard } from "../work/ProjectCard";

/** Selected work: the flagships as big cards, one per row, then the rest. Each opens /work/<slug>. */
export async function Work() {
  const { projects, work } = await getContent();
  const flagships = flagshipProjects(projects);
  const rest = projects.filter((p) => !flagships.includes(p));

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader id="work-title" badge={work.badge} badgeIcon="star" title={work.title} text={work.text} />
        <div className="work-grid">
          {flagships.map((p) => (
            <FlagshipCard key={p.slug} p={p} />
          ))}
          <div className="work-list">
            {rest.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
