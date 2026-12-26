import type { WorkProject } from '../../data/projects';

/** The project's own screen. DNC is a private government system, so its steps are shown instead of a screenshot. */
export default function ProjectShot({ project: p, eager = false }: { project: WorkProject; eager?: boolean }) {
  if (p.slug === 'district-nerve-center') {
    return (
      <div className="shot dnc">
        <ol aria-label="How a case moves through the system">
          <li>Emergency reported once</li>
          <li>Right officer alerted on WhatsApp</li>
          <li>No reply in time? It escalates</li>
          <li>Case closed and timed</li>
        </ol>
      </div>
    );
  }
  if (!p.image) return null;
  const phone = p.slug === 'fixr-ai';
  const img = <img src={p.image} alt={p.imageAlt} width={phone ? 620 : 1100} height={phone ? 1033 : 688} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  return (
    <div className={phone ? 'shot fx' : 'shot'} data-drift="">
      {p.links?.live ? <a href={p.links.live} aria-label={`Open ${p.title}`}>{img}</a> : img}
    </div>
  );
}
