export function Heading({ children, level = 2 }) {
  const Tag = 'h' + level;
  return <div className="section-heading"><Tag>{children}</Tag></div>;
}

export default function Page({ title, children }) {
  return <section className="section page-section"><Heading level={1}>{title}</Heading>{children}</section>;
}
