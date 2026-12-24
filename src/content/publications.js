// Optional fields: thumbnail ({ src, alt }), abstract, bibtex, and links.pdf/scholar/code.
export const publications = [{
  id: '10.1061/9780784486191.060',
  title: 'Applications of Video and Signal Processing in Monitoring Transportation Infrastructure Health',
  authors: ['Claudia Marin-Artieda', 'Manish Niure', 'Bishesh Adhikari'],
  venue: 'International Conference on Transportation and Development 2025',
  publisher: 'ASCE',
  year: 2025,
  date: '2025-06',
  dateLabel: 'June 2025',
  pages: '673–684',
  links: {
    paper: 'https://ascelibrary.org/doi/10.1061/9780784486191.060'
  },
  // Summary of the abstract published by ASCE.
  abstract: 'The study combines video-based motion tracking with signal processing and system identification to measure structural response. Examples include pedestrian bridges, light poles, and traffic signals. In a truss experiment, frequency analysis and changes in strain helped locate damaged regions.',
  bibtex: `@inproceedings{marinartieda2025applications,
  author    = {Marin-Artieda, Claudia and Niure, Manish and Adhikari, Bishesh},
  title     = {Applications of Video and Signal Processing in Monitoring Transportation Infrastructure Health},
  booktitle = {International Conference on Transportation and Development 2025},
  publisher = {ASCE},
  year      = {2025},
  month     = jun,
  pages     = {673--684},
  doi       = {10.1061/9780784486191.060}
}`
}];
