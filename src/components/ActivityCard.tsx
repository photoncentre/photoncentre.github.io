import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ActivityCardProps {
  category: string;
  title: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  external?: boolean;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ category, title, date, description, image, imageAlt, href, external }) => (
  <article className="group bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-shadow">
    <img src={image} alt={imageAlt} className="w-full h-48 object-cover" loading="lazy" />
    <div className="p-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-xs font-bold uppercase tracking-wide text-teal-700">{category}</span>
        <span className="text-xs text-slate-500">{date}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600 mb-5">{description}</p>
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex items-center text-teal-700 font-semibold hover:text-teal-900">
        Explore activity <ArrowRight className="ml-1 w-4 h-4" />
      </a>
    </div>
  </article>
);

export default ActivityCard;
