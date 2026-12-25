import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../data/contact';

const LINK_CLASS = 'font-semibold text-accent underline underline-offset-2';
const OUTSIDE = [CONTACT.whatsappBase, CONTACT.tel, `mailto:${CONTACT.email}`, CONTACT.instagram, CONTACT.maps];

/** Only our own pages and contact links become clickable; any other address stays plain text. */
function link(text: string, url: string, key: number): ReactNode {
  if (/^\/(?![/\\])/.test(url)) {
    return (
      <Link key={key} to={url} className={LINK_CLASS}>
        {text}
      </Link>
    );
  }
  if (OUTSIDE.some((o) => url === o || url.startsWith(`${o}?`))) {
    return (
      <a key={key} href={url} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {text}
      </a>
    );
  }
  return text;
}

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const found = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (found) return link(found[1], found[2], i);
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    return part;
  });
}

/** Shows the assistant's reply: paragraphs, bullet points, bold text and links. */
export default function ChatText({ text, typing }: { text: string; typing: boolean }) {
  // While a link is still arriving, hold back its half-written address.
  const ready = typing ? text.replace(/\[[^\]]*(\](\([^)]*)?)?$/, '') : text;
  return (
    <div className="space-y-1.5">
      {ready.split('\n').map((line, i) => {
        if (!line.trim()) return null;
        const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
        return bullet ? (
          <p key={i} className="relative pl-4 before:absolute before:left-1 before:content-['•']">
            {inline(bullet[1])}
          </p>
        ) : (
          <p key={i}>{inline(line)}</p>
        );
      })}
    </div>
  );
}
