import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToBlueprints } from '../services/dataService';
import type { Blueprint } from '../types';
import { usePageSeo } from '../lib/seo';
import { formatPostDate } from '../lib/dates';
import { BUSINESS } from '../config/business';
import PageHero from './site/PageHero';

export default function BlueprintLibrary() {
  const [blueprints, setBlueprints] = useState<Blueprint[] | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  usePageSeo({
    title: `Free Build Blueprints for Coding Agents | ${BUSINESS.brandName}`,
    description: 'Free step-by-step blueprints for building websites, tools and AI apps with coding agents. Read them online or download them.',
    canonical: `${BUSINESS.websiteUrl}/blueprint-library`,
  });

  useEffect(() => subscribeToBlueprints(setBlueprints), []);

  const all = blueprints ?? [];
  const categories = ['All', ...new Set(all.map((b) => b.category).filter(Boolean))];
  const q = search.trim().toLowerCase();
  const shown = all.filter((b) =>
    (category === 'All' || b.category === category) &&
    (!q || [b.title, b.description, ...(b.tags ?? [])].some((t) => t.toLowerCase().includes(q))));

  return (
    <main id="main" className="hp">
      <PageHero title="Blueprints you can hand to a coding agent" lead="Free step-by-step plans for websites, tools and AI apps. Give one to your coding agent, or follow it yourself. Every blueprint is free to download.">
        <div className="row">
          <input className="search" type="search" aria-label="Search blueprints" placeholder="Search blueprints" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </PageHero>
      {categories.length > 2 && (
        <div className="lite" style={{ padding: '22px var(--g)' }}>
          <div className="in chips" role="group" aria-label="Category">
            {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
        </div>
      )}
      <section className="band" aria-label="Blueprints">
        <div className="in">
          {!shown.length && <p role="status">{!blueprints ? 'Loading blueprints' : all.length ? 'Nothing matches that search. Try a shorter word.' : 'No blueprints yet. Please check back soon.'}</p>}
          <div className="rows">
            {shown.map((b) => (
              <Link key={b.id} to={`/blueprint-library/${b.id}`}>
                <div><h2 className="sec-h" style={{ margin: 0, fontSize: 'clamp(21px,2vw,28px)' }}>{b.title}</h2><p style={{ marginTop: 8 }}>{[b.category, formatPostDate(b.createdAt)].filter(Boolean).join(', ')}</p></div>
                <p>{b.description}</p>
                <span className="go">Read blueprint</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
