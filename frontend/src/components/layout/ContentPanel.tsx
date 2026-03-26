import React from 'react';
import IntroPanel from '../sections/IntroPanel';
import About from '../sections/About';
import ProjectsArchive from '../sections/ProjectsArchive';
import SkillsCabinet from '../sections/SkillsCabinet';
import InternshipTimeline from '../sections/InternshipTimeline';
import EducationLedger from '../sections/EducationLedger';
import CertificationsGrid from '../sections/CertificationsGrid';
import ContactForm from '../forms/ContactForm';

export default function ContentPanel() {
  return (
    <main className="flex-1 lg:ml-80 min-h-screen relative z-10 px-4 sm:px-8 lg:px-24 bg-bg/50">
      <div className="max-w-4xl mx-auto py-8 lg:py-12">
        <IntroPanel />
        <About />
        <ProjectsArchive />
        <SkillsCabinet />
        <InternshipTimeline />
        <EducationLedger />
        <CertificationsGrid />
        <ContactForm />
        
        <footer className="py-12 border-t border-walnut/20 text-center opacity-30 group hover:opacity-60 transition-opacity">
          <p className="text-[10px] font-sans text-parchment tracking-[0.4em] uppercase">
            © {new Date().getFullYear()} Indirajeet Narayan B • Handcrafted Archive
          </p>
        </footer>
      </div>
    </main>
  );
}
