import React from 'react';
import { ExternalLink } from 'lucide-react';

interface ProgrammeCardProps {
  year: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  linkLabel: string;
}

const ProgrammeCard: React.FC<ProgrammeCardProps> = ({ year, title, description, image, imageAlt, href, linkLabel }) => (
  <article className="grid grid-cols-[7rem_1fr] gap-5 rounded-2xl bg-white p-5 shadow-md border border-slate-100">
    <img src={image} alt={imageAlt} className="w-28 h-36 object-cover rounded-lg" loading="lazy" />
    <div>
      <p className="text-sm font-bold text-orange-600 mb-1">{year} · ICTP Physics Without Frontiers</p>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600 mb-4">{description}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900 text-sm">
        {linkLabel} <ExternalLink className="ml-1 w-4 h-4" />
      </a>
    </div>
  </article>
);

export default ProgrammeCard;
