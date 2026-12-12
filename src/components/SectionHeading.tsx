import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title, description, centered = true }) => (
  <div className={centered ? 'text-center max-w-3xl mx-auto mb-12' : 'max-w-3xl mb-10'}>
    {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600 mb-3">{eyebrow}</p>}
    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{title}</h2>
    {description && <p className="text-lg text-slate-600 leading-relaxed">{description}</p>}
  </div>
);

export default SectionHeading;
