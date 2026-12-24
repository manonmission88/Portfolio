import Page from '../shared/Page';
import { contact } from '../content/contact';
export default function CV() {
  return <Page title="Curriculum vitae"><p>For a full overview of my experience and education:</p><a href={contact.cv}>Open Manish Niure’s CV (PDF) ↗</a></Page>;
}
