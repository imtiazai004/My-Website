// Tiny, dependency-free Markdown → HTML converter for blog content.
// Supports: headings, bold, italic, inline code, fenced code blocks, links,
// images, blockquotes, unordered/ordered lists, horizontal rules, paragraphs.
// Content is author-controlled (admin only); raw HTML is escaped first.

// Whitelisted interactive demo embeds: :::demo <name>::: renders a same-origin iframe.
const DEMO_NAMES = new Set([
  'khatabook', 'foodbot', 'tikfulfill', 'supportai',
  'salonbook', 'codconfirm', 'invoicechaser', 'leadcrm',
  'bizbot', 'clinictoken', 'proposalgen', 'profitlens',
  'shopconsole', 'expiryguard',
  'rentguard', 'viewbook', 'feechaser', 'classflow', 'jobtrack',
  'hallbook', 'scriptrefill', 'hirepipe', 'carcare', 'leasemind',
  'clawdesk', 'shopagent', 'voicefront', 'profilebot', 'dotdesk',
  'shopshield', 'memocare', 'flowdesk', 'winback', 'reviewdesk',
  'showonce', 'approvaldesk', 'aftercall', 'agentcheckout', 'adpilot', 'sourcepilot', 'textpilot', 'giftpilot', 'shopsense', 'marketpilot', 'marketcrew', 'designdesk', 'callagent', 'fallbackdesk', 'shopyear', 'costperjob', 'agentfleet', 'planrace',
]);

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function inline(text: string): string {
  return text
    // images first: ![alt](url)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />')
    // links: [text](url)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    // bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // italic (single * or _)
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/(^|[^_])_([^_]+)_/g, '$1<em>$2</em>')
    // inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export function renderMarkdown(md: string): string {
  if (!md) return '';
  const src = escapeHtml(md.replace(/\r\n/g, '\n'));
  const lines = src.split('\n');
  const out: string[] = [];
  let i = 0;

  const flushList = (items: string[], ordered: boolean) => {
    if (!items.length) return;
    const tag = ordered ? 'ol' : 'ul';
    out.push(`<${tag}>${items.map(it => `<li>${inline(it)}</li>`).join('')}</${tag}>`);
  };

  while (i < lines.length) {
    const line = lines[i];

    // interactive demo embed: :::demo <name>::: (iPhone 17 Pro Max mockup)
    // or :::demo <name> desktop::: (MacBook Pro mockup)
    const dm = line.match(/^:::\s*demo\s+([a-z0-9-]+)(?:\s+(desktop))?\s*:::\s*$/);
    if (dm && DEMO_NAMES.has(dm[1])) {
      const dn = dm[1];
      if (dm[2]) {
        out.push(`<div class="demo-embed"><div class="device-mac"><div class="mac-scale"><div class="mac-screen"><div class="mac-notch"></div><div class="mac-display"><iframe src="/demos/${dn}?embed=desktop" title="${dn} interactive demo" loading="lazy" scrolling="no"></iframe></div></div><div class="mac-base"></div></div></div><p class="demo-embed-cap">Interactive demo — try it right here</p></div>`);
      } else {
        out.push(`<div class="demo-embed"><div class="device-iphone"><div class="iphone-scale"><div class="iphone-frame"><div class="iphone-island"></div><div class="iphone-btn btn-action"></div><div class="iphone-btn btn-volup"></div><div class="iphone-btn btn-voldn"></div><div class="iphone-btn btn-power"></div><div class="iphone-btn btn-camera"></div><div class="iphone-screen"><iframe src="/demos/${dn}?embed=phone" title="${dn} interactive demo" loading="lazy" scrolling="no"></iframe></div></div></div></div><p class="demo-embed-cap">Interactive demo — try it right here</p></div>`);
      }
      i++; continue;
    }

    // fenced code block
    if (/^```/.test(line)) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++; // skip closing fence
      out.push(`<pre><code>${buf.join('\n')}</code></pre>`);
      continue;
    }

    // horizontal rule
    if (/^(\s*([-*_])\s*){3,}$/.test(line)) { out.push('<hr />'); i++; continue; }

    // heading
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const lvl = h[1].length; out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`); i++; continue; }

    // blockquote (one or more consecutive > lines)
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`);
      continue;
    }

    // unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      flushList(items, false);
      continue;
    }

    // ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      flushList(items, true);
      continue;
    }

    // blank line
    if (/^\s*$/.test(line)) { i++; continue; }

    // paragraph: gather consecutive non-blank, non-special lines
    const para: string[] = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^```/.test(lines[i]) &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) { para.push(lines[i]); i++; }
    const pHtml = `<p>${inline(para.join('<br />'))}</p>`;
    // In-post CTA: a fully-italic paragraph containing "DM me" becomes a CTA
    // card with a direct Contact Us link. Applies to published posts too,
    // since rendering happens client-side from the stored markdown.
    const cta = pHtml.match(/^<p><em>([\s\S]*DM me[\s\S]*)<\/em><\/p>$/);
    if (cta) {
      out.push(
        `<div class="post-cta"><p class="post-cta-text">${cta[1]}</p>` +
        `<a class="post-cta-btn" href="/#contact">Contact Us &rarr;</a></div>`
      );
    } else {
      out.push(pHtml);
    }
  }

  return out.join('\n');
}

// Rough reading time from raw markdown (200 wpm).
export function readingTime(md: string): number {
  const words = (md || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
