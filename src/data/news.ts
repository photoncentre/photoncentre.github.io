export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  featured: boolean;
  duration?: string;
  partner?: string;
  link?: string;
  poster?: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: 7,
    title: 'Physics Without Frontiers – Sudan: Expanding Physics Horizons in Sudan',
    excerpt: 'Six-week online seminar initiative in collaboration with ICTP\'s Physics Without Frontiers program, featuring 12 talks by world-class scientists from astrophysics to condensed matter physics.',
    content: 'The Photon Centre for Natural Sciences and Metaphysics proudly launched a six-week online seminar initiative in collaboration with ICTP\'s Physics Without Frontiers (PWF) program. The series hosted 12 talks by world-class scientists in fields ranging from astrophysics to condensed matter physics, gathering Sudanese students and researchers from around the world.',
    date: '2025-07-14',
    author: 'Photon SCNSM Team',
    category: 'Collaboration',
    image: '/media/images/PWF_SUDAN_FinalPoster.jpeg',
    featured: true,
    duration: 'June 1 – July 14, 2025',
    partner: 'ICTP, Italy',
    link: 'https://indico.ictp.it/event/11030/overview',
    poster: '/media/images/PWF_SUDAN_FinalPoster.jpeg'
  }
];
