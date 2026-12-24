import Page from '../shared/Page';
import Timeline from '../shared/Timeline';
import { professional, teaching } from '../content/experience';
import { research } from '../content/research';
import { newestFirst } from '../utils/newestFirst';

const sections = [
  { title: 'Professional Experiences', entries: newestFirst(professional) },
  { title: 'Research and Teaching Experiences', entries: newestFirst([...research, ...teaching]) }
];

export default function Experience() {
  return <Page title="Experiences">
    {sections.map(({ title, entries }) => (
      <section key={title}>
        <h2>{title}</h2>
        <Timeline entries={entries}/>
      </section>
    ))}
  </Page>;
}
