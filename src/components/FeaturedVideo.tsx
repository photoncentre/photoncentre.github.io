import React from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';

const FeaturedVideo: React.FC = () => (
  <section className="py-16 md:py-20 bg-slate-50">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] gap-8 items-center">
        <div className="overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-800">
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/32UkE8LvvWo"
              title="PWF-Sudan II (2026) | DFT Methods & Applications Workshop"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
        <div>
          <div className="flex items-start gap-4 mb-5">
            <img
              src="/media/images/PWFll_Sudan_Final_Poster.jpg"
              alt="PWF-Sudan II DFT Methods and Applications workshop poster."
              className="w-20 h-28 object-cover rounded-lg shadow-md"
              loading="lazy"
            />
            <div>
              <div className="flex items-center gap-2 text-orange-600 font-semibold mb-2">
                <PlayCircle className="w-5 h-5" />
                Featured film
              </div>
              <p className="text-sm text-slate-500">Photon Centre × ICTP Physics Without Frontiers</p>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-3">PWF-Sudan II (2026) | DFT Methods &amp; Applications Workshop</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            A short film showcasing the PWF-Sudan II workshop on DFT Methods &amp; Applications, organised by Photon Centre in collaboration with ICTP&apos;s Physics Without Frontiers programme.
          </p>
          <p className="text-sm font-medium text-slate-500 mb-6">Physics Without Frontiers Annual Meeting · 10 December 2026</p>
          <a
            href="https://youtu.be/32UkE8LvvWo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-teal-700 font-semibold hover:text-teal-900"
          >
            Watch on YouTube <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedVideo;
