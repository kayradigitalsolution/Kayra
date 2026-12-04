import { Fragment, type ReactNode } from "react";

/**
 * Small, dependency-free Markdown renderer for blog content.
 * Builds React elements directly (no innerHTML), so content cannot inject
 * scripts. Supports: ## / ### headings, paragraphs, - and 1. lists, > quotes,
 * ![alt](url) images, **bold**, *italic*, `code` and [links](url).
 */
const SAFE_URL = /^(https?:\/\/|\/(?!\/)|mailto:|tel:|#)/i;

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[2]) out.push(<strong key={key}>{inline(m[2], key)}</strong>);
    else if (m[4]) out.push(<em key={key}>{inline(m[4], key)}</em>);
    else if (m[6]) out.push(<code key={key} className="rounded bg-navy/5 px-1.5 py-0.5 text-[0.9em]">{m[6]}</code>);
    else if (m[8]) {
      const href = m[9];
      if (SAFE_URL.test(href)) {
        const external = /^https?:\/\//i.test(href);
        out.push(
          <a key={key} href={href} className="font-semibold text-red underline underline-offset-4" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {m[8]}
          </a>,
        );
      } else out.push(m[8]);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, className = "prose-kayra" }: { source: string; className?: string }) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) {
      i++;
      continue;
    }
    const key = `b${k++}`;

    const heading = /^(#{2,4})\s+(.*)$/.exec(t);
    if (heading) {
      const level = heading[1].length;
      const Tag = (level === 2 ? "h2" : level === 3 ? "h3" : "h4") as "h2";
      blocks.push(<Tag key={key}>{inline(heading[2], key)}</Tag>);
      i++;
      continue;
    }

    const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(t);
    if (img && SAFE_URL.test(img[2])) {
      blocks.push(
        <figure key={key}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img[2]} alt={img[1]} loading="lazy" className="w-full rounded-2xl" />
          {img[1] && <figcaption className="mt-2 text-center text-sm text-muted">{img[1]}</figcaption>}
        </figure>,
      );
      i++;
      continue;
    }

    if (t.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) q.push(lines[i++].trim().replace(/^>\s?/, ""));
      blocks.push(<blockquote key={key}>{inline(q.join(" "), key)}</blockquote>);
      continue;
    }

    if (/^[-*]\s+/.test(t) || /^\d+[.)]\s+/.test(t)) {
      const ordered = /^\d+[.)]\s+/.test(t);
      const items: string[] = [];
      const itemRe = ordered ? /^\d+[.)]\s+/ : /^[-*]\s+/;
      while (i < lines.length && itemRe.test(lines[i].trim())) items.push(lines[i++].trim().replace(itemRe, ""));
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={key} className={ordered ? "list-decimal pl-6" : undefined}>
          {items.map((it, j) => (
            <li key={j}>{inline(it, `${key}-${j}`)}</li>
          ))}
        </List>,
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|>|[-*]\s|\d+[.)]\s|!\[)/.test(lines[i].trim())) para.push(lines[i++].trim());
    if (!para.length) para.push(lines[i++].trim());
    blocks.push(<p key={key}>{inline(para.join(" "), key)}</p>);
  }

  return <div className={className}>{blocks.map((b, j) => <Fragment key={j}>{b}</Fragment>)}</div>;
}
