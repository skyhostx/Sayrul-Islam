import React from 'react';
import { Hero } from '../components/Hero';
import { ServicesSection } from '../components/ServicesSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { SkillsSection } from '../components/SkillsSection';
import { AboutSection } from '../components/AboutSection';
import { EstimatorSection } from '../components/EstimatorSection';
import { BlogSection } from '../components/BlogSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';
import { ServiceItem, ProjectItem, BlogPost, PageRoute } from '../types';
import { PendingOrderDraft } from '../utils/emailService';
import { ArrowRight } from 'lucide-react';

interface HomePageProps {
  onSelectService: (service: ServiceItem) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectArticle: (article: BlogPost) => void;
  onApplyEstimate: (summary: string, draft?: PendingOrderDraft) => void;
  onNavigate: (page: PageRoute) => void;
  formInitialMessage: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectService,
  onSelectProject,
  onSelectArticle,
  onApplyEstimate,
  onNavigate,
  formInitialMessage,
}) => {
  const handlePageLink = (e: React.MouseEvent, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="bg-[#09090B]">
      <Hero />

      <div className="bg-[#09090B]">
        <ServicesSection onSelectService={onSelectService} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-8">
          <a
            href="/services"
            onClick={(e) => handlePageLink(e, 'services')}
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span>Explore full services &amp; delivery process</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="bg-[#0E0E11]">
        <ProjectsSection onSelectProject={onSelectProject} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-8">
          <a
            href="/portfolio"
            onClick={(e) => handlePageLink(e, 'portfolio')}
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span>View complete portfolio archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <SkillsSection />

      <div className="bg-[#0E0E11]">
        <AboutSection />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-8">
          <a
            href="/about"
            onClick={(e) => handlePageLink(e, 'about')}
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span>Read full engineering principles &amp; story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <EstimatorSection onApplyEstimateToForm={onApplyEstimate} />

      <BlogSection onSelectArticle={onSelectArticle} />

      <TestimonialsSection />

      <ContactSection initialMessage={formInitialMessage} />
    </div>
  );
};
