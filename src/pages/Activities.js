import { extracurriculars, certificates } from '../content/activities';
import Page from '../shared/Page';
import Activity from '../shared/Activity';
export default function Activities() {
  return <Page title="Activities">{extracurriculars.map(item => <Activity key={item.title} item={item}/>)}
    <h2>Certificates</h2><ul>{certificates.map(item => <li key={item.title}><a href={item.file}>{item.title} (PDF)</a></li>)}</ul>
  </Page>;
}
