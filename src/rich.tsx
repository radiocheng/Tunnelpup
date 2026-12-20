// Renders the light markup used in the locale files, so translations stay plain
// strings and the UI keeps its real elements:
//   `code`  **bold**  _italic_  [label](https://link)
import type { ReactNode } from "react";

const MARKUP = /`([^`]+)`|\*\*([^*]+)\*\*|_([^_]+)_|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let at = 0;
  MARKUP.lastIndex = 0;
  for (let m = MARKUP.exec(text); m; m = MARKUP.exec(text)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const key = out.length;
    if (m[1] !== undefined) out.push(<code key={key}>{m[1]}</code>);
    else if (m[2] !== undefined) out.push(<strong key={key}>{m[2]}</strong>);
    else if (m[3] !== undefined) out.push(<em key={key}>{m[3]}</em>);
    else
      out.push(
        <a key={key} href={m[5]} target="_blank" rel="noreferrer">
          {m[4]}
        </a>,
      );
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return <>{out}</>;
}
