import { Fragment } from "react";

const MARKS = /\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((.+?)\)/g;

/** Text with the marks described in types.ts. */
export function RichText({ text }: { text: string }) {
  // Splitting on groups gives: text, strong, code, label, href, text, ...
  const parts = text.split(MARKS);
  const nodes = [];
  for (let i = 0; i < parts.length; i += 5) {
    const [plain, strong, code, label, href] = parts.slice(i, i + 5);
    nodes.push(
      <Fragment key={i}>
        {plain}
        {strong && <strong className="font-semibold text-paper">{strong}</strong>}
        {code && (
          <code className="rounded bg-rail px-1.5 py-0.5 font-mono text-[0.88em] text-bone">
            {code}
          </code>
        )}
        {label && (
          <a className="text-bright underline decoration-bright/40 underline-offset-4 hover:text-white" href={href}>
            <RichText text={label} />
          </a>
        )}
      </Fragment>,
    );
  }
  return <>{nodes}</>;
}
