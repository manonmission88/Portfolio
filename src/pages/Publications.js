import { publications } from '../content/publications';
import { profile } from '../content/profile';
import PublicationEntry from '../shared/PublicationEntry';
import Page from '../shared/Page';
import './Publications.css';

const byYear = new Map();
for (const work of [...publications].sort((a, b) => b.year - a.year || b.date.localeCompare(a.date))) {
  if (!byYear.has(work.year)) byYear.set(work.year, []);
  byYear.get(work.year).push(work);
}

export default function Publications() {
  return <Page title="Publications">
    {Array.from(byYear, ([year, entries]) => (
      <section className="pub-year" key={year} aria-labelledby={`publications-${year}`}>
        <h2 id={`publications-${year}`}>{year}</h2>
        {entries.map(work => <PublicationEntry key={work.id} work={work} featuredAuthor={profile.name}/>)}
      </section>
    ))}
  </Page>;
}
