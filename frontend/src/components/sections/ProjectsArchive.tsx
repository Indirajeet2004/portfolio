import React from 'react';
import ProjectArchiveCard from '../cards/ProjectArchiveCard';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectsArchive() {
  return (
    <section id="projects" className="py-24 border-b border-walnut/30">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-serif text-parchment flex items-center gap-4 tracking-wide">
          <span className="text-bronze text-sm font-sans">-</span>
          Digital Foliograms
          <span className="text-bronze text-sm font-sans">-</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioData.projects.map((project, index) => (
          <ProjectArchiveCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
