// Writes a Markdown copy of every page snapshot: public/prerendered/x.html -> x.md.
// middleware.ts serves it, at the page's own address, to AI agents that ask for
// "Accept: text/markdown". Runs before every build, so it cannot fall behind the HTML.
//
// The copy must say exactly what the page says. A page told differently to a bot than to a
// visitor is cloaking, so the build fails if a single word differs.
import fs from 'fs';
import path from 'path';
import domino from '@mixmark-io/domino';
import TurndownService from 'turndown';

const DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../public/prerendered');
const SITE = 'https://aisofttechsolution.com';

// Not page text: decoration that screen readers skip too, and controls that need a browser.
const SKIP = 'script, style, template, svg, iframe, form, [aria-hidden="true"], img:not([alt]), img[alt=""]';

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });

const oneLine = (s) => s.replace(/\s+/g, ' ').trim();

// A link that wraps a whole card: Markdown links cannot span several lines.
turndown.addRule('link', {
  filter: (node) => node.nodeName === 'A' && !!node.getAttribute('href'),
  replacement: (content, node) => {
    const text = oneLine(content.replace(/^#+\s+/gm, ''));
    if (!text) return '';
    const link = `[${text}](${new URL(node.getAttribute('href'), SITE).href})`;
    return /\n/.test(content.trim()) ? `\n\n${link}\n\n` : link;
  },
});
turndown.addRule('term', { filter: 'dt', replacement: (content) => `\n\n**${oneLine(content).replace(/\*\*/g, '')}**\n\n` });
turndown.addRule('question', { filter: 'summary', replacement: (content) => `\n\n**${oneLine(content).replace(/\*\*/g, '')}**\n\n` });
turndown.addRule('button', { filter: 'button', replacement: (content) => ` ${oneLine(content)} ` });
turndown.addRule('cell', { filter: ['th', 'td'], replacement: (content) => ` ${oneLine(content).replace(/\|/g, '\\|')} |` });
turndown.addRule('row', {
  filter: 'tr',
  replacement: (content, node) => {
    const first = node.closest('table').querySelector('tr') === node;
    return `\n|${content}${first ? `\n|${' --- |'.repeat(node.children.length)}` : ''}`;
  },
});
turndown.addRule('rows', { filter: ['thead', 'tbody', 'tfoot'], replacement: (content) => content });
turndown.addRule('table', { filter: 'table', replacement: (content) => `\n\n${content.trim()}\n\n` });

const letters = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');
const withoutAddresses = (md) => md.replace(/\]\((?:https?:|mailto:|tel:)[^)\s]*\)/g, ']').replace(/^(\d+)\.\s/gm, '');

const failed = [];
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.html'));
for (const file of files) {
  const doc = domino.createDocument(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const main = doc.querySelector('main');
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (!main || !canonical) {
    failed.push(`${file}: no <main> or no canonical address`);
    continue;
  }
  // The email and WhatsApp numbers sit below <main>. Legal pages have no such section.
  const contact = doc.querySelector('#contact');
  if (contact && !main.contains(contact)) main.appendChild(contact);
  for (const el of Array.from(main.querySelectorAll(SKIP))) el.remove();
  // Neighbours that CSS keeps apart ("Ghana Braids" and "from £50") need a space of their own.
  for (const el of Array.from(main.querySelectorAll('span, a, button, strong, b, small, em, time'))) {
    if (el.nextSibling?.nodeType === 1) el.after(doc.createTextNode(' '));
    if (el.nodeName === 'SPAN' && el.previousSibling?.nodeType === 3 && /[\p{L}\p{N}]$/u.test(el.previousSibling.data)) {
      el.before(doc.createTextNode(' '));
    }
  }
  for (const img of Array.from(main.querySelectorAll('img'))) img.setAttribute('src', new URL(img.getAttribute('src'), SITE).href);
  const body = turndown.turndown(main).replace(/\n{3,}/g, '\n\n');

  // Pictures and list numbers are not in the page's text, so they are left out on both sides.
  const written = letters(withoutAddresses(body.replace(/!\[[^\]]*\]\([^)]*\)/g, '')));
  if (written !== letters(main.textContent)) failed.push(`${file}: the Markdown text differs from the page`);
  if (!/^# /m.test(body)) failed.push(`${file}: no main heading`);

  const description = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const head = `---\ntitle: ${JSON.stringify(doc.title)}\ndescription: ${JSON.stringify(description)}\nurl: ${canonical}\n---\n\n`;
  fs.writeFileSync(path.join(DIR, file.replace(/\.html$/, '.md')), `${head}${body}\n`);
}

if (failed.length) {
  console.error(`generate-markdown: FAILED\n  ${failed.join('\n  ')}`);
  process.exit(1);
}
console.log(`generate-markdown: OK, ${files.length} pages, each with the same text as its HTML`);
