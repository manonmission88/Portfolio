import { Fragment } from 'react';

const linkLabels = { paper: 'Paper', pdf: 'PDF', scholar: 'Google Scholar', code: 'Code' };

export default function PublicationEntry({ work, featuredAuthor }) {
  const links = Object.entries(linkLabels).filter(([kind]) => work.links?.[kind]);

  return (
    <article className={work.thumbnail ? 'pub-entry pub-entry--illustrated' : 'pub-entry'}>
      {work.thumbnail && (
        <img className="pub-thumbnail" src={work.thumbnail.src} alt={work.thumbnail.alt} loading="lazy"/>
      )}
      <div className="pub-copy">
        <h3>{work.title}</h3>
        <p>{work.authors.map((author, index) => (
          <Fragment key={author}>
            {index > 0 && ', '}
            {author === featuredAuthor ? <strong>{author}</strong> : author}
          </Fragment>
        ))}</p>
        <p className="pub-venue"><em>{work.venue}</em></p>
        <p className="pub-meta">
          {work.publisher} · <time dateTime={work.date}>{work.dateLabel}</time>
          {work.pages && <> · pp. {work.pages}</>}
        </p>
        {(links.length > 0 || work.abstract || work.bibtex) && (
          <div className="pub-actions">
            {links.map(([kind, label]) => (
              <a key={kind} href={work.links[kind]} aria-label={label + ': ' + work.title}>{label}</a>
            ))}
            {work.abstract && (
              <details>
                <summary>Abstract</summary>
                <p><strong>Summary.</strong> {work.abstract}</p>
              </details>
            )}
            {work.bibtex && (
              <details>
                <summary>BibTeX</summary>
                <pre><code>{work.bibtex}</code></pre>
              </details>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
