import { generatePath } from 'react-router-dom';
import { published } from './features/blog/catalog';
import { postPath } from './paths';
import routes from './route-manifest.json';
import { contact } from './content/contact';
import { extracurriculars } from './content/activities';
import { profile } from './content/profile';

export const domain = 'https://manishniure.com.np';
const descriptions = {
  about: 'Manish Niure is a graduate Computer Science student at Texas A&M University, researcher, and software engineer with experience at Meta and Amazon. Explore his projects, research, publications, and experience.',
  experience: 'Explore Manish Niure’s software engineering internships at Meta and Amazon and his research experience.',
  projects: 'Browse Manish Niure’s software engineering projects, including robotics, GPU computing, and machine learning.',
  publications: 'Read about Manish Niure’s research publications on video and signal processing for infrastructure monitoring.',
  blog: 'Read learning notes, reflections, and poetry by Manish Niure.',
  activities: 'Explore Manish Niure’s hackathon projects, extracurricular activities, and certifications.',
  cv: 'View and download Manish Niure’s CV covering education, research, and software engineering experience.',
  contact: 'Connect with Manish Niure through LinkedIn, GitHub, and Google Scholar.'
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: domain + '/',
  jobTitle: 'Software Engineer',
  description: descriptions.about,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Texas A&M University' },
  sameAs: Object.values(contact.social),
  subjectOf: extracurriculars.filter(item => item.link?.startsWith('https://devpost.com/software/'))
    .map(item => ({ '@type': 'WebPage', url: item.link }))
};

export const pages = [
  ...routes.filter(route => !route.redirect).map(({ id, path, label }) => ({
    path,
    title: id === 'about' ? profile.name + ' | Student, Researcher & Software Engineer' : label + ' | ' + profile.name,
    description: descriptions[id],
    person: id === 'about' ? person : null
  })),
  ...published.map(post => ({
    path: generatePath(postPath, { slug: post.slug }),
    title: post.title + ' | ' + profile.name,
    description: post.excerpt,
    post
  }))
];

export function metadata(page) {
  const url = domain + page.path;
  const image = domain + profile.portrait;
  return {
    description: page.description,
    'og:title': page.title,
    'og:description': page.description,
    'og:url': url,
    'og:type': page.post ? 'article' : page.person ? 'profile' : 'website',
    'og:image': image,
    'twitter:card': 'summary',
    'twitter:title': page.title,
    'twitter:description': page.description,
    'twitter:image': image
  };
}

export function updateHead(pathname) {
  const path = pathname.replace(/\/$/, '') || '/';
  const page = pages.find(item => item.path === path);
  document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
  document.title = page?.title || 'Page not found | ' + profile.name;
  if (!page) return;

  function add(tag, attributes) {
    const element = document.createElement(tag);
    element.dataset.seo = '';
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    document.head.append(element);
    return element;
  }
  add('link', { rel: 'canonical', href: domain + path });
  for (const [key, content] of Object.entries(metadata(page))) {
    add('meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content });
  }
  if (page.person) {
    add('script', { type: 'application/ld+json' }).textContent = JSON.stringify(page.person);
  }
}
