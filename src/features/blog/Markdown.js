import React from "react";
export default function Markdown({ markdown }) {
  if (!markdown) return <p className="muted">This post has no content yet.</p>;
  const blocks = markdown.trim().split(/\n\s*\n/);
  return blocks.map((block, i) => {
    const lines = block.split('\n');
    if (lines[0].startsWith('# ')) return <h2 key={i}>{lines[0].slice(2)}</h2>;
    if (lines.every(line => /^[-*] /.test(line))) return <ul key={i}>{lines.map((line, j) => <li key={j}>{line.slice(2)}</li>)}</ul>;
    return <p key={i}>{lines.map((line, j) => <React.Fragment key={j}>{j > 0 && <br/>}{line}</React.Fragment>)}</p>;
  });
}
