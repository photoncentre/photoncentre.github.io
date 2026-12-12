import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Globe, Handshake, Radio, Users } from 'lucide-react';
import ActivityCard from '../components/ActivityCard';
import FeaturedVideo from '../components/FeaturedVideo';
import ImpactStats from '../components/ImpactStats';
import ProgrammeCard from '../components/ProgrammeCard';
import SectionHeading from '../components/SectionHeading';
import { newsArticles } from '../data/news';

interface Seminar {
  topic: string;
  title: string;
  speaker: string;
  datetime: string;
  screenshot_image: string;
}

const Home: React.FC = () => {
  const [pwfSeminars, setPwfSeminars] = useState<Seminar[]>([]);

  useEffect(() => {
    fetch('/media/documents/pwf_sudan_seminars.json')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Unable to load PWF-Sudan seminars')))
      .then((seminars: Seminar[]) => setPwfSeminars([...seminars]
        .sort((a, b) => new Date(b.datetime.split(',')[0]).getTime() - new Date(a.datetime.split(',')[0]).getTime())
        .slice(0, 3)))
      .catch((error) => console.error(error));
  }, []);

  const researchAreas = [
    ['Theoretical Physics', 'Quantum mechanics, relativity, and fundamental particle physics.', '/media/images/research/theoretical-physics.jpg', 'Abstract illustration representing theoretical physics.'],
    ['Astronomy', 'Observational astronomy, planetary science, and celestial mechanics.', '/media/images/research/astronomy.webp', 'Astronomical observations and celestial body imagery.'],
    ['Astrophysics', 'Stellar evolution, cosmology, and observational astronomy.', '/media/images/research/astrophysics.jpg', 'Galaxy and cosmic structure visualisation.'],
    ['Experimental Physics', 'Laboratory experiments, instrumentation, and measurement techniques.', '/media/images/research/Experimental-physics.jpg', 'Experimental physics laboratory equipment.'],
    ['Condensed Matter', 'Materials science, nanotechnology, and quantum materials.', '/media/images/research/condensed-matter.jpg', 'Materials and condensed matter visualisation.'],
    ['Computational Physics', 'Numerical simulations, machine learning, and data analysis.', '/media/images/research/computational-physics.jpg', 'Computational science visualisation.']
  ];

  const activities = [
    { category: 'Scientific seminars & lectures', title: 'PWF-Sudan Seminar Series', date: '2025', description: 'A six-week series of 12 talks connecting Sudanese learners with international scientists across environmental science, physics, astronomy and cosmology.', image: '/media/images/PWF_SUDAN_FinalPoster.jpeg', imageAlt: 'Physics Without Frontiers Sudan seminar series poster.', href: '/archive/pwf-sudan-seminars' },
    { category: 'Workshops & technical training', title: 'DFT Methods & Applications', date: '2026', description: 'A Physics Without Frontiers workshop focused on Density Functional Theory, computational materials science, Quantum ESPRESSO, Python and ASE.', image: '/media/images/PWFll_Sudan_Final_Poster.jpg', imageAlt: 'Expanding Physics Horizons in Sudan II workshop poster.', href: 'https://youtu.be/32UkE8LvvWo', external: true },
    { category: 'Astronomy & physics outreach', title: 'Recorded Scientific Lectures', date: '2023–2025', description: 'Accessible recordings of lectures on condensed matter, electromagnetism, artificial intelligence and renewable energy.', image: '/media/images/seminars/hassan_screenshot.png', imageAlt: 'Screenshot from a Photon scientific seminar.', href: '/archive' },
    { category: 'International collaboration', title: 'Sudanese Science on the International Stage', date: '2026', description: 'Photon Centre and collaborators share practical lessons from sustaining science communication, learning and research connections during disruption.', image: '/media/images/news/iau-symposium-409/iau409-participants.jpg', imageAlt: 'Participants at IAU Symposium 409 in Tokyo.', href: '#iau-symposium-409' }
  ];

  return (
    <div className="min-h-screen">
      <section className="hero-section relative min-h-screen overflow-hidden flex items-center text-center text-white">
        <video autoPlay loop muted playsInline aria-hidden="true" className="hero-video absolute inset-0 w-full h-full object-cover">
          <source src="/media/videos/header_background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-32">
          <img src="/media/images/Photon.jpg" alt="Photon Scientific Centre logo" className="w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full object-cover shadow-2xl border-4 border-white mb-8" />
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-cyan-100 mb-5">Photon Scientific Centre for Natural Sciences and Metaphysics</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight drop-shadow-lg mb-6">Connecting Sudanese Science to the World</h1>
          <p className="text-lg md:text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed drop-shadow mb-9">Bridging Sudanese scientific talent with the international scientific community through education, research, mentorship and collaboration.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#activities" className="bg-teal-500 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-teal-600 shadow-lg">Explore Our Activities</a>
            <a href="#get-involved" className="bg-white/95 text-slate-800 px-7 py-3.5 rounded-lg font-semibold hover:bg-white shadow-lg">Collaborate With Us</a>
          </div>
        </div>
      </section>

      <section id="iau-symposium-409" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6"><div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="min-h-[22rem] lg:min-h-full"><img src="/media/images/news/iau-symposium-409/iau409-abubakr-presentation.jpg" alt="Photon Centre General Manager presenting at IAU Symposium 409 in Tokyo." className="w-full h-full object-cover" /></div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700 mb-4">IAU Symposium 409 · 2–6 November 2026 · Tokyo, Japan</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#023047] leading-tight mb-5">Photon Centre Brings Sudan&apos;s Scientific Experience to the International Stage</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-5">On 3 November 2026, the General Manager of Photon Scientific Centre for Natural Sciences and Metaphysics presented the Centre&apos;s work at IAU Symposium 409: Innovative Research and Techniques in Astronomy Communication. The presentation, <em>Resilient astronomy communication: Multilingual outreach under infrastructure constraints</em>, shared experiences from sustaining astronomy and physics education and research engagement in Sudan amid ongoing conflict.</p>
              <p className="text-slate-600 leading-relaxed mb-6">The presentation drew on initiatives including the ICTP Physics Without Frontiers Sudan programmes, seminar series and training activities, and highlighted the need for fellowships, online mentoring, connectivity, research opportunities and institutional connections. Photon Centre, NOC Sudan and Zool Astro teams contributed to this collective work.</p>
              <p className="text-sm font-semibold text-slate-600 mb-6">General Manager, Photon Scientific Centre for Natural Sciences and Metaphysics</p>
              <a href="/news" className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900">View News &amp; Events <ArrowRight className="ml-1 w-4 h-4" /></a>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-white border-t border-slate-200"><img src="/media/images/news/iau-symposium-409/iau409-conference-audience.jpg" alt="Audience at IAU Symposium 409." className="w-full h-48 object-cover rounded-xl" loading="lazy" /><img src="/media/images/news/iau-symposium-409/iau409-participants.jpg" alt="Participants at IAU Symposium 409 in Tokyo." className="w-full h-48 object-cover rounded-xl" loading="lazy" /></div>
        </div></div>
      </section>

      <FeaturedVideo />

      <ImpactStats stats={[
        { value: '12', label: 'PWF-Sudan seminars', detail: 'Documented across the 2025 six-week series.' },
        { value: '6', label: 'Recorded archive lectures', detail: 'Available through the existing video archive.' },
        { value: '6', label: 'PWF-Sudan research areas', detail: 'From environmental science to cosmology.' },
        { value: '1', label: 'Documented ICTP PWF collaboration', detail: 'Supporting workshops, seminars and training.' }
      ]} />

      <section id="activities" className="py-16 md:py-20 bg-white scroll-mt-24"><div className="max-w-6xl mx-auto px-6"><SectionHeading eyebrow="What we do" title="Our Activities" description="Programmes and resources that sustain learning, scientific exchange and international connections for Sudanese students and researchers." /><div className="grid grid-cols-1 md:grid-cols-2 gap-6">{activities.map((activity) => <ActivityCard key={activity.title} {...activity} />)}</div></div></section>

      <section className="py-16 md:py-20 bg-slate-50"><div className="max-w-6xl mx-auto px-6"><SectionHeading eyebrow="Partnership in practice" title="Featured Programmes" description="Two Physics Without Frontiers initiatives that connect Sudanese learners with international expertise, tools and scientific networks." /><div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><ProgrammeCard year="2025" title="Expanding Physics Horizons in Sudan — PWF-Sudan I" description="A six-week seminar initiative with 12 talks by international scientists across six research areas." image="/media/images/PWF_SUDAN_FinalPoster.jpeg" imageAlt="PWF-Sudan I seminar series poster." href="https://indico.ictp.it/event/11030/overview" linkLabel="Explore programme" /><ProgrammeCard year="2026" title="Expanding Physics Horizons in Sudan II — DFT Methods & Applications" description="A workshop in Density Functional Theory and computational materials science, organised by Photon Centre with ICTP Physics Without Frontiers." image="/media/images/PWFll_Sudan_Final_Poster.jpg" imageAlt="PWF-Sudan II DFT workshop poster." href="https://youtu.be/32UkE8LvvWo" linkLabel="Watch workshop film" /></div></div></section>

      <section className="py-16 md:py-20 bg-white"><div className="max-w-6xl mx-auto px-6"><SectionHeading eyebrow="Research and education" title="Research Areas" description="Exploring the frontiers of science across multiple disciplines." /><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{researchAreas.map(([title, description, image, alt]) => <article key={title} className="group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-md hover:shadow-xl transition-shadow"><div className="h-44 overflow-hidden bg-slate-100"><img src={image} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" /></div><div className="p-6"><h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3><p className="text-sm leading-relaxed text-slate-600">{description}</p></div></article>)}</div><div className="text-center mt-10"><a href="/research" className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900">View all research areas <ArrowRight className="ml-1 w-4 h-4" /></a></div></div></section>

      <section className="py-16 md:py-20 bg-slate-50"><div className="max-w-6xl mx-auto px-6"><div className="grid grid-cols-1 lg:grid-cols-2 gap-10"><div><SectionHeading eyebrow="From the archive" title="PWF-Sudan Seminars" description="Selected recent seminars from the full Physics Without Frontiers Sudan series." centered={false} /><div className="space-y-4">{pwfSeminars.map((seminar) => <article key={seminar.title} className="flex gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100"><img src={seminar.screenshot_image} alt="" className="w-20 h-20 rounded-lg object-cover bg-slate-100" loading="lazy" onError={(event) => { event.currentTarget.src = '/media/images/Photon.jpg'; }} /><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-1">{seminar.topic}</p><h3 className="font-bold text-slate-800 line-clamp-2">{seminar.title}</h3><p className="text-sm text-slate-600 mt-1">{seminar.speaker} · {seminar.datetime.split(',')[0]}</p></div></article>)}</div><a href="/archive/pwf-sudan-seminars" className="inline-flex items-center mt-6 text-teal-700 font-semibold hover:text-teal-900">Browse the seminar series <ArrowRight className="ml-1 w-4 h-4" /></a></div><div><SectionHeading eyebrow="Latest news and knowledge" title="Resources for the Community" description="Programme updates and recorded scientific content, all linked to their original records." centered={false} />{newsArticles.map((article) => <article key={article.id} className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-md mb-5"><img src={article.image} alt="Physics Without Frontiers Sudan programme poster." className="w-full h-52 object-cover" loading="lazy" /><div className="p-6"><div className="flex justify-between gap-4 text-xs mb-3"><span className="font-bold uppercase tracking-wide text-teal-700">{article.category}</span><span className="text-slate-500">{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span></div><h3 className="text-xl font-bold text-slate-800 mb-3">{article.title}</h3><p className="text-sm leading-relaxed text-slate-600 mb-4">{article.excerpt}</p><a href="/news" className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900">View news <ArrowRight className="ml-1 w-4 h-4" /></a></div></article>)}<a href="/archive" className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900">Explore recordings and archive <ArrowRight className="ml-1 w-4 h-4" /></a></div></div></div></section>

      <section id="get-involved" className="py-16 md:py-20 bg-white scroll-mt-24"><div className="max-w-5xl mx-auto px-6 text-center"><div className="rounded-3xl bg-gradient-to-br from-slate-50 to-teal-50 border border-teal-100 p-8 md:p-12"><Globe className="w-14 h-14 text-teal-600 mx-auto mb-6" /><h2 className="text-3xl md:text-4xl font-bold text-[#023047] mb-5">Building a Connected and Resilient Scientific Community</h2><p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">Photon Centre works to ensure that Sudanese scientific talent remains connected to knowledge, opportunities and the international scientific community, regardless of the challenges facing the country.</p><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left mb-8"><div className="contact-path"><Users />Students</div><div className="contact-path"><Radio />Mentors &amp; volunteers</div><div className="contact-path"><BookOpen />Universities</div><div className="contact-path"><Handshake />International collaborators</div></div><div className="flex flex-col sm:flex-row gap-4 justify-center"><a href="/contact" className="bg-teal-600 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-teal-700">Get Involved</a><a href="https://docs.google.com/forms/d/e/1FAIpQLSeQb3KUICiWxgiiQpvt_zg6EMUcvGK8vp0UY_VFf8An66h9tg/viewform?usp=sf_link" target="_blank" rel="noopener noreferrer" className="border-2 border-teal-600 text-teal-700 px-7 py-3.5 rounded-lg font-semibold hover:bg-teal-600 hover:text-white">Become a Member</a></div></div></div></section>
    </div>
  );
};

export default Home;
