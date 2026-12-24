import Page from '../shared/Page';
import { contact } from '../content/contact';
export default function Contact() {
  return <Page title="Contact"><p>{contact.location}</p><a href={contact.social.LinkedIn}>Contact me on LinkedIn ↗</a></Page>;
}
