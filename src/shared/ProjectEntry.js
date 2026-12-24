export default function ProjectEntry({ project, number }) {
  const paragraphs = [].concat(project.description);
  return <article className="project"><span className="project-number">{String(number).padStart(2,'0')}</span>
    <div><h2>{project.name}</h2>{paragraphs.map(text => <p key={text}>{text}</p>)}
      <a href={project.source}>{project.linkLabel || 'View project on GitHub'} ↗</a>
      {project.stack && <p className="tech">{project.stack.join(' · ')}</p>}
    </div>
  </article>;
}
