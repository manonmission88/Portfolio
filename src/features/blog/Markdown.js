import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';

function math(source, displayMode = false) {
  return { __html: katex.renderToString(source, { displayMode, throwOnError: false }) };
}

function inline(line) {
  return line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\\\(.+?\\\))/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('\\(') && part.endsWith('\\)')) {
      return <span key={index} dangerouslySetInnerHTML={math(part.slice(2, -2))}/>;
    }
    return part;
  });
}

export default function Markdown({ markdown }) {
  if (!markdown) return <p className="muted">This post has no content yet.</p>;
  const blocks = markdown.trim().replace(/\r\n/g, '\n')
    .split(/(```python\n[\s\S]*?\n```|\\\[[\s\S]*?\\\])/g)
    .flatMap((part, index) => index % 2 ? [part] : part.trim().split(/\n\s*\n/))
    .filter(Boolean);

  return blocks.map((block, i) => {
    if (block.startsWith('```python\n') && block.endsWith('\n```')) {
      const code = block.slice('```python\n'.length, -4);
      const html = Prism.highlight(code, Prism.languages.python, 'python');
      return <pre key={i}><code className="language-python" dangerouslySetInnerHTML={{ __html: html }}/></pre>;
    }
    if (block.startsWith('\\[') && block.endsWith('\\]')) {
      return <div key={i} dangerouslySetInnerHTML={math(block.slice(2, -2), true)}/>;
    }
    const lines = block.split('\n');
    const heading = lines[0].match(/^(#{1,3}) (.+)$/);
    if (heading) {
      const Heading = heading[1].length === 3 ? 'h3' : 'h2';
      return <Heading key={i}>{inline(heading[2])}</Heading>;
    }
    if (lines.every(line => /^[-*] /.test(line))) {
      return <ul key={i}>{lines.map((line, j) => <li key={j}>{inline(line.slice(2))}</li>)}</ul>;
    }
    return <p key={i}>{lines.map((line, j) => <React.Fragment key={j}>{j > 0 && <br/>}{inline(line)}</React.Fragment>)}</p>;
  });
}
