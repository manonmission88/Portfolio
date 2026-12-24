import React, { useEffect, useRef } from 'react';
import { experiences } from './Navbar/experience/ExperienceData';

const timeline = [
  { company: 'Texas A&M University', role: 'M.S. in Computer Science', date: 'In progress' },
  experiences.research[0],
  { company: 'Howard University', role: 'Computer Science degree', date: 'May 2025' },
  ...[...experiences.employment, ...experiences.research.slice(1)].sort(
    (a, b) => Date.parse(b.date.split(' - ')[0]) - Date.parse(a.date.split(' - ')[0])
  ),
  { company: 'Texas A&M University', role: 'Grader — CSCE 678: Distributed Systems and Cloud Computing' }
];

export default function ExperienceTimeline() {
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
  }, []);

  return (
    <section className="section page-section">
      <h1>Experiences</h1>
      <ol className="career" ref={list}>
        {timeline.map(({ role, company, date, details }) => (
          <li key={role}>
            <div className="career-copy">
              <span className="dateline">{date || 'Date not listed'}</span>
              <h2>{role}</h2>
              <p className="institution">{company}</p>
              {details && <ul>{details.slice(0, 2).map(detail => <li key={detail}>{detail}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
