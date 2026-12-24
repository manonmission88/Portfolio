import { projects } from '../content/projects';
import Page from '../shared/Page';
import ProjectEntry from '../shared/ProjectEntry';
export default function Projects() {
  const archive = projects.filter(project => !project.featured);
  return <Page title="Projects">
    <div className="project-list">{projects.filter(p => p.featured).map((p,i) =>
      <ProjectEntry key={p.source} project={p} number={i+1}/>)}</div>
    <details className="archive"><summary>More projects ({archive.length})</summary>
      <ul>{archive.map(p => <li key={p.source}><a href={p.source}>{p.name}</a> — {[].concat(p.description).join(' ')}</li>)}</ul>
    </details>
  </Page>;
}
