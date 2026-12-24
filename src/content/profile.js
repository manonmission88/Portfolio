import portrait from '../assets/portrait.jpg';

export const profile = {
  name: 'Manish Niure', portrait,
  pronunciation: {
    phonetic: 'muh-NEESH',
    stress: 'Stress the second syllable.'
  },
  fields: 'Computer Science · Engineering · Research',
  role: 'M.S. Computer Science student at Texas A&M University',
  bio: [
    'My name is Manish Niure. I graduated from Howard University in May 2025 with a degree in Computer Science and am currently pursuing my ',
    { text: 'Master of Science in Computer Science' },
    ' at ',
    { text: 'Texas A&M University' },
    ' in College Station, TX. I am passionate about using software engineering, machine learning, and computer vision to solve real-world challenges. During my undergraduate studies, I interned at ',
    { text: 'Meta' },
    ' and ',
    { text: 'Amazon' },
    ', where I worked on scalable systems and contributed to tools used by thousands of engineers. I also ',
    { text: 'co-authored a research paper', href: 'https://ascelibrary.org/doi/10.1061/9780784486191.060' },
    ' on video and signal processing for infrastructure monitoring, which was selected for presentation at a national civil engineering conference. Outside of tech, I enjoy playing soccer, chess, traveling, and spending time with friends.'
  ],
  motto: ['I live by the saying,', '“FEAR IS THE ONLY ENEMY”', ' — or in Sanskrit,', '“भयेवास्ति शत्रुः” (Bhayebasti Shastru).', 'It reminds me to face every challenge with courage and curiosity.']
};
