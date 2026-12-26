import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getBlueprint } from '../services/dataService';
import type { Blueprint } from '../types';
import { formatPostDate } from '../lib/dates';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';

const PARENT = { to: '/blueprint-library', label: 'Blueprints' };

const mdComponents = {
  // The page title is the only h1.
  h1: ({ children }) => <h2>{children}</h2>,
  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
};

function buildHtmlTemplate(blueprint: Blueprint, forPrint = false): string {
  const printScript = forPrint
    ? `window.addEventListener('load', function() { setTimeout(function() { window.print(); }, 400); });`
    : '';
  const printCss = forPrint ? `
    @media print {
      .meta { display: none; }
      pre, blockquote, table { page-break-inside: avoid; }
      h2, h3, h4 { page-break-after: avoid; }
      a { color: inherit; text-decoration: none; }
    }
    @page { margin: 2cm 2.5cm; }` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${blueprint.title}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/github-markdown-css@5/github-markdown-light.min.css" />
  <style>
    body { background: #fff; padding: 2rem 1rem; }
    .markdown-body { box-sizing: border-box; max-width: 860px; margin: 0 auto; padding: 40px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    .meta { font-size: 12px; color: #666; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #e5e7eb; }
    @media (max-width: 640px) { .markdown-body { padding: 20px 16px; } }
    ${printCss}
  </style>
</head>
<body>
  <article class="markdown-body">
    <div class="meta">Blueprint Library &mdash; aisofttechsolution.com &mdash; ${blueprint.category}</div>
    <div id="content"></div>
  </article>
  <script src="https://cdn.jsdelivr.net/npm/marked@9/marked.min.js"></script>
  <script>
    document.getElementById('content').innerHTML = marked.parse(${JSON.stringify(blueprint.content)});
    ${printScript}
  </script>
</body>
</html>`;
}

export default function BlueprintDetail() {
  const { id } = useParams<{ id: string }>();
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getBlueprint(id).then(bp => {
      setBlueprint(bp);
      setLoading(false);
    });
  }, [id]);

  usePageSeo({
    title: blueprint ? `${blueprint.title} | Soft Tech Solution` : 'Blueprint | Soft Tech Solution',
    description: blueprint?.description,
    canonical: id ? `https://aisofttechsolution.com/blueprint-library/${id}` : undefined,
    type: 'article',
    noindex: !loading && !blueprint,
  });

  const handleDownload = () => {
    if (!blueprint) return;
    const html = buildHtmlTemplate(blueprint);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = blueprint.fileName || `${blueprint.title}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleOpenInTab = () => {
    if (!blueprint) return;
    const html = buildHtmlTemplate(blueprint);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const handleDownloadPDF = () => {
    if (!blueprint) return;
    const html = buildHtmlTemplate(blueprint, true);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };

  if (loading) return <main id="main" className="hp"><PageHero title="Loading the blueprint" lead="One moment." parent={PARENT} /></main>;
  if (!blueprint) {
    return (
      <main id="main" className="hp">
        <PageHero title="Blueprint not found" lead="It may have been moved or removed." parent={PARENT}>
          <div className="row"><Link className="btn" to="/blueprint-library">See all blueprints</Link></div>
        </PageHero>
      </main>
    );
  }

  return (
    <main id="main" className="hp post-page">
      <PageHero title={blueprint.title} lead={blueprint.description} parent={PARENT}>
        <div className="facts-row">
          <span>{blueprint.category}</span>
          <span>{formatPostDate(blueprint.createdAt)}</span>
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={handleDownload}>Download as HTML</button>
          <button type="button" className="btn alt" onClick={handleDownloadPDF}>Save as PDF</button>
          <button type="button" className="btn alt" onClick={handleOpenInTab}>Full screen</button>
        </div>
      </PageHero>
      <div className="band">
        <article className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>{blueprint.content}</ReactMarkdown></article>
      </div>
    </main>
  );
}
