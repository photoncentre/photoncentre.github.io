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
    id: 9,
    title: 'Photon Centre Announces the Upcoming Launch of a Physics Learning App for Sudanese Secondary Certificate Students',
    excerpt: 'Photon Centre is preparing to launch a new mobile learning application with a comprehensive Grade 12 Physics question-and-answer bank for Sudanese Secondary Certificate students.',
    content: `The Photon Centre for Natural Science and Metaphysics is pleased to announce the upcoming launch of a new educational mobile application designed to help Sudanese Secondary Certificate students revise and strengthen their understanding of Physics.

The application will provide students with a comprehensive question-and-answer bank covering the entire Grade 12 Physics textbook, offering an accessible and interactive way to review the curriculum, reinforce key concepts, and prepare for examinations.

This initiative reflects the Centre's commitment to promoting education, advancing scientific knowledge, and making effective use of digital technologies to support students and expand access to educational resources.

The application was conceived and developed by Dr. Elbasher M. E. Ahmed, as part of the Centre's ongoing efforts to introduce innovative educational initiatives that serve students and the wider community.

Further details regarding the official launch date and how to access the application will be announced soon.

مركز فوتون يعلن اقتراب إطلاق تطبيق تعليمي لمادة الفيزياء لطلاب الشهادة السودانية

يسر مركز فوتون للعلوم الطبيعية والماورائيات أن يعلن عن قرب إطلاق تطبيق تعليمي للهواتف الذكية، يهدف إلى مساعدة طلاب الشهادة السودانية على مراجعة مادة الفيزياء باللغة الإنجليزية، من خلال بنك متكامل من الأسئلة والإجابات يغطي موضوعات كتاب الفيزياء للصف الثالث الثانوي.

يأتي هذا المشروع في إطار اهتمام المركز بتوظيف التقنيات الرقمية في دعم التعليم ونشر المعرفة العلمية، وتوفير أدوات تعليمية حديثة تساعد الطلاب على تعزيز فهمهم للمفاهيم الفيزيائية والاستعداد الجيد للامتحانات.

وقد جرى تطوير التطبيق بمبادرة وفكرة وتنفيذ د. بشير احمد، ضمن جهود المركز لتقديم مبادرات تعليمية رقمية تخدم الطلاب وتيسر وصولهم إلى مصادر التعلم.

وسيتم الإعلان عن موعد الإطلاق الرسمي وطريقة الحصول على التطبيق قريباً.

مركز فوتون للعلوم الطبيعية والماورائيات`,
    date: '2026-12-17',
    author: 'Photon SCNSM Team',
    category: 'Education',
    image: '/media/images/news/Photon_App_Announcement.png',
    featured: true
  },
  {
    id: 8,
    title: 'Photon Centre Brings Sudan\'s Scientific Experience to the International Stage',
    excerpt: 'Photon Centre\'s General Manager presented resilient astronomy communication and multilingual outreach at IAU Symposium 409 in Tokyo.',
    content: `The General Manager of Photon Scientific Centre for Natural Sciences and Metaphysics presented the Centre's work at IAU Symposium 409: Innovative Research and Techniques in Astronomy Communication, held in Tokyo, Japan.

The presentation, “Resilient astronomy communication: Multilingual outreach under infrastructure constraints,” highlighted how Photon Centre and its collaborators have worked to sustain astronomy and physics education, research engagement and scientific connections in Sudan despite ongoing conflict and institutional disruption.

Since the conflict began in April 2023, Sudanese students and researchers have faced significant challenges in continuing their academic and scientific activities. In response, Photon Centre, together with the National Outreach Coordinator (NOC) Sudan, Zool Astro and international collaborators, has developed initiatives to maintain access to scientific knowledge, training and international networks.

These initiatives include the ICTP Physics Without Frontiers Sudan programmes, scientific seminar series, technical workshops and other educational and networking activities.

The presentation shared practical experiences and lessons from science communication in a context of crisis, highlighting the importance of approaches that respond to the actual needs of affected scientific communities. It also emphasised sustained support through fellowships for Sudanese students and researchers, online mentorship, digital connectivity, research opportunities and institutional connections.

The participation brought greater international attention to the situation of astronomy and physics in Sudan, while sharing experiences that may inform scientific engagement in other regions affected by conflict and institutional disruption.

Photon Centre extends its appreciation to the International Astronomical Union (IAU), the National Astronomical Observatory of Japan (NAOJ) and the symposium organisers. Special recognition goes to the Photon Centre, NOC Sudan and Zool Astro teams, whose collective efforts have contributed to these initiatives.`,
    date: '2026-11-03',
    author: 'Photon SCNSM Team',
    category: 'Collaboration',
    image: '/media/images/news/iau-symposium-409/iau409-abubakr-presentation.jpg',
    featured: false
  },
  {
    id: 7,
    title: 'Physics Without Frontiers – Sudan: Expanding Physics Horizons in Sudan',
    excerpt: 'Six-week online seminar initiative in collaboration with ICTP\'s Physics Without Frontiers program, featuring 12 talks by world-class scientists from astrophysics to condensed matter physics.',
    content: 'The Photon Centre for Natural Sciences and Metaphysics proudly launched a six-week online seminar initiative in collaboration with ICTP\'s Physics Without Frontiers (PWF) program. The series hosted 12 talks by world-class scientists in fields ranging from astrophysics to condensed matter physics, gathering Sudanese students and researchers from around the world.',
    date: '2025-07-14',
    author: 'Photon SCNSM Team',
    category: 'Collaboration',
    image: '/media/images/PWF_SUDAN_FinalPoster.jpeg',
    featured: false,
    duration: 'June 1 – July 14, 2025',
    partner: 'ICTP, Italy',
    link: 'https://indico.ictp.it/event/11030/overview',
    poster: '/media/images/PWF_SUDAN_FinalPoster.jpeg'
  }
];
