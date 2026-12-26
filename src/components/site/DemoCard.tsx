import { Link } from 'react-router-dom';
import type { DemoApp } from '../../data/demos';

export default function DemoCard({ demo: d }: { demo: DemoApp }) {
  return (
    <article className="card" data-up>
      <a className="pic" href={`/demos/${d.slug}`} target="_blank" rel="noopener" aria-label={`Open the ${d.name} demo`}>
        <img src={`/demos/thumbs/${d.slug}.webp`} alt={`${d.name} demo screen`} width={640} height={400} loading="lazy" decoding="async" />
      </a>
      <h3>{d.name}</h3>
      <p className="prob">{d.problem}</p>
      <p>{d.description}</p>
      <div className="links">
        <a className="lnk" href={`/demos/${d.slug}`} target="_blank" rel="noopener">Open demo</a>
        {d.post && <Link className="lnk" to={`/blog/${d.post}`}>Read why</Link>}
      </div>
    </article>
  );
}
