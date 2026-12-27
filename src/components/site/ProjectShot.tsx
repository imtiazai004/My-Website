import { WORK_SIZES, workSrcSet } from '../../lib/images';
import type { WorkProject } from '../../data/projects';

/** Column widths for the app grid, in the order of APP_PROJECTS. Every row adds up to 12. */
export const WORK_SPANS = ['wide', 'w7', 'w5', 'w5', 'w7', 'wide', 'w7', 'w5', 'w5', 'w7', 'w7', 'w5', 'w5', 'w7', 'w7', 'w5'];

/** The project's own screen, or its steps when there is no screen we can show. */
export default function ProjectShot({ project: p, eager = false }: { project: WorkProject; eager?: boolean }) {
  if (!p.image) {
    return p.steps ? <div className="shot dnc"><ol aria-label={`How ${p.title} works`}>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol></div> : null;
  }
  const phone = p.slug === 'fixr-ai';
  const img = <img src={p.image} srcSet={workSrcSet(p.image, p.imageWidth ?? 1100)} sizes={WORK_SIZES} alt={p.imageAlt} width={phone ? 620 : 1100} height={phone ? 1033 : 688} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  return (
    <div className={phone ? 'shot fx' : p.keepLeft ? 'shot left' : 'shot'} data-drift="">
      {p.links?.live ? <a href={p.links.live} aria-label={`Open ${p.title}`}>{img}</a> : img}
    </div>
  );
}
