export default function Activity({ item }) {
  return <article className="activity">
    <span className="dateline">{[item.date,item.role].filter(Boolean).join(' · ')}</span>
    <h2>{item.link ? <a href={item.link}>{item.title}</a> : item.title}</h2><p>{item.description}</p>
  </article>;
}
