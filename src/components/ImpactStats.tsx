import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ImpactImageProps {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  poster?: boolean;
}

const ImpactImage: React.FC<ImpactImageProps> = ({ src, alt, eyebrow, title, description, poster = false }) => (
  <article className="group overflow-hidden rounded-2xl bg-slate-900 border border-slate-700/70">
    <a href={src} target="_blank" rel="noopener noreferrer" className={`block ${poster ? 'bg-slate-950' : ''}`} aria-label={`View full image: ${title}`}>
      <img src={src} alt={alt} loading="lazy" className={poster ? 'w-full h-80 object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]' : 'w-full aspect-[16/9] object-cover transition-transform duration-300 group-hover:scale-[1.03]'} />
    </a>
    <div className="p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300 mb-2">{eyebrow}</p>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
      {poster && <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-cyan-200 hover:text-white">View full poster <ArrowUpRight className="w-4 h-4" /></a>}
    </div>
  </article>
);

const ImpactStats: React.FC = () => (
  <section className="py-16 md:py-20 bg-[#023047] text-white">
    <div className="max-w-6xl mx-auto px-6">
      <div className="max-w-3xl mb-12">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200 mb-3">Our impact</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Evidence of sustained scientific activity</h2>
        <p className="text-lg leading-relaxed text-slate-200">Photon Centre&apos;s programmes connect seminars, technical training, outreach and international collaboration. The activities below are represented by their original programme materials and session records.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
        <div className="rounded-xl bg-white/10 border border-white/15 p-4 md:p-5"><div className="text-3xl font-bold mb-1">12</div><p className="text-sm text-slate-200">PWF-Sudan seminars documented in 2025</p></div>
        <div className="rounded-xl bg-white/10 border border-white/15 p-4 md:p-5"><div className="text-3xl font-bold mb-1">2</div><p className="text-sm text-slate-200">Recorded seasons of online scientific seminars</p></div>
        <div className="rounded-xl bg-white/10 border border-white/15 p-4 md:p-5"><div className="text-3xl font-bold mb-1">2</div><p className="text-sm text-slate-200">Physics Without Frontiers Sudan editions</p></div>
        <div className="rounded-xl bg-white/10 border border-white/15 p-4 md:p-5"><div className="text-3xl font-bold mb-1">4</div><p className="text-sm text-slate-200">Quantitative Life Sciences seminars announced</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7"><ImpactImage src="/media/images/home_images/season1.png" alt="Photon SCNSM YouTube channel showing recorded scientific seminar videos." eyebrow="Scientific seminars & lectures" title="Online Scientific Seminar Series" description="Photon Centre has organised two seasons of online scientific seminars, with recordings available through the Centre&apos;s YouTube channel." /></div>
        <div className="lg:col-span-5"><ImpactImage src="/media/images/home_images/pwf1.png" alt="Online session from the first Expanding Physics Horizons in Sudan programme." eyebrow="International collaboration · 2025" title="Expanding Physics Horizons in Sudan — PWF I" description="An online programme session from the first Physics Without Frontiers Sudan edition, connecting participants and international speakers." /></div>
        <div className="lg:col-span-5"><ImpactImage src="/media/images/home_images/pwf2.png" alt="Online session from the PWF-Sudan II DFT Methods and Applications workshop." eyebrow="Workshop & technical training · 2026" title="PWF-Sudan II: DFT Methods & Applications" description="The second edition focused on Density Functional Theory and computational materials science through online workshop sessions." /></div>
        <div className="lg:col-span-7"><ImpactImage src="/media/images/home_images/pwf2_tutorials.png" alt="PWF-Sudan II pre-hands-on session poster for Quantum ESPRESSO and ASE installation guidance." eyebrow="Practical computational training" title="Preparing for Hands-on Tutorials" description="A dedicated pre-hands-on session prepared participants for Quantum ESPRESSO, ASE, Python, Conda, Jupyter Notebook and Google Colab workflows." /></div>
        <div className="lg:col-span-6"><ImpactImage src="/media/images/home_images/qls_poster.png" alt="Poster for the Photon Centre Quantitative Life Sciences four-seminar series." eyebrow="Interdisciplinary seminars · 2026" title="Quantitative Life Sciences" description="A four-seminar series introducing quantitative, theoretical and computational approaches to complex living systems." poster /></div>
        <div className="lg:col-span-6"><ImpactImage src="/media/images/home_images/outreach.jpeg" alt="Photon Centre poster for the student discussion Journey Through Physics — From Atoms to Galaxies." eyebrow="Student activity & science communication" title="Journey Through Physics — From Atoms to Galaxies" description="A student-focused discussion session connecting theoretical and applied physics, including geophysics, with early university learners." poster /></div>
      </div>
    </div>
  </section>
);

export default ImpactStats;
