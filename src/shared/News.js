import { newestFirst } from '../utils/newestFirst';
export default function News({ items }) {
  return <ul className="news-list">{newestFirst(items).map(item =>
    <li key={item.text}><time dateTime={item.sortDate}>{item.date}</time><p>{item.text}</p></li>
  )}</ul>;
}
