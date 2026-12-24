import React, { useEffect, useRef } from 'react';
export default function Timeline({ entries, renderEntry = entry => <TimelineEntry entry={entry}/> }) {
  const list = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const entries = Array.from(list.current.children);
    const visible = new Set();
    const observer = new IntersectionObserver(changes => {
      for (const change of changes) {
        if (change.isIntersecting) {
          visible.add(change.target);
          change.target.classList.add('seen');
        } else {
          visible.delete(change.target);
        }
      }
      const active = entries.find(entry => visible.has(entry));
      entries.forEach(entry => entry.classList.toggle('active', entry === active));
    }, { rootMargin: '0px 0px -25% 0px' });
    entries.forEach(entry => observer.observe(entry));
    return () => observer.disconnect();
  }, [entries]);


  return <ol className="career" ref={list}>
    {entries.map(entry => <li key={entry.role + entry.company}>{renderEntry(entry)}</li>)}
  </ol>;
}

export function TimelineEntry({ entry }) {
  return <div className="career-copy">
    <span className="dateline">{entry.date || 'Date not listed'}</span>
    <h3>{entry.role}</h3><p className="institution">{entry.company}</p>
    {entry.details && <ul>{entry.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
  </div>;
}
