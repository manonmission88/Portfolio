import { Link } from 'react-router-dom';
import { profile } from '../content/profile';
import { contact } from '../content/contact';
import { news } from '../content/news';
import News from '../shared/News';
import { Heading } from '../shared/Page';
import { PostList } from '../features/blog/PostList';
import { published } from '../features/blog/catalog';

export default function About() {
  const [intro, english, translation, sanskrit, reflection] = profile.motto;
  return <>
    <section className="about section">
      <div className="intro"><div>
        <p className="eyebrow">{profile.fields}</p><h1>{profile.name}</h1>
        <details className="name-pronunciation">
          <summary>Pronunciation: {profile.pronunciation.phonetic}</summary>
          <p>{profile.pronunciation.stress}</p>
        </details>
        <p className="role">{profile.role}</p>
        <p className="lead">{profile.bio.map(part => {
          if (typeof part === 'string') return part;
          if (part.href) return <a href={part.href} key={part.text}><strong>{part.text}</strong></a>;
          return <strong key={part.text}>{part.text}</strong>;
        })}</p>
        <p className="inline-links">{Object.entries(contact.social).map(([label,url]) =>
          <a key={label} href={url}>{label}</a>)}</p>
      </div><img className="profile-photo" src={profile.portrait} alt={'Portrait of ' + profile.name}/></div>
      <blockquote className="motto"><p>{intro}<br/><strong>{english}</strong>{translation}<br/><strong>{sanskrit}</strong></p><p>{reflection}</p></blockquote>
    </section>
    <section className="section"><Heading>News</Heading><News items={news}/></section>
    <section className="section"><Heading>Latest writing</Heading><p>Learning notes, reflections, and poetry.</p>
      <PostList posts={published.slice(0,3)}/><Link to="/blog">Browse the blog archive →</Link>
    </section>
  </>;
}
