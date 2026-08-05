import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface CaseStudy {
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
}

@Component({
  selector: 'radsm-case-studies',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './case-studies.component.html',
  styleUrl: './case-studies.component.scss'
})
export class CaseStudiesComponent {
  readonly caseStudies: CaseStudy[] = [
    {
      sector: 'Financial Operations',
      title: 'Modern workflow platform for approval-heavy business processes',
      challenge: 'A growing finance team needed to replace spreadsheet-based tracking with a secure, auditable platform.',
      solution: 'Radsm designed a role-based web application with dashboard views, approval states, notifications, and API-ready architecture.',
      outcome: 'Reduced manual follow-up, improved visibility for leadership, and created a foundation for future automation.'
    },
    {
      sector: 'Field Services',
      title: 'Mobile-first experience for distributed service teams',
      challenge: 'Field users needed fast task access, offline-friendly flows, and clearer reporting back to operations.',
      solution: 'Radsm shaped a mobile app experience with streamlined task flows, clean status updates, and backend integration patterns.',
      outcome: 'Improved field usability, faster task completion, and better operational reporting across teams.'
    },
    {
      sector: 'SaaS Modernization',
      title: 'Frontend refresh for a complex business application',
      challenge: 'A legacy product had become hard to extend, visually dated, and inconsistent across key user workflows.',
      solution: 'Radsm introduced a component-led Angular architecture, refreshed interaction patterns, and a reusable design system foundation.',
      outcome: 'Improved maintainability, cleaner user journeys, and a UI foundation ready for roadmap expansion.'
    }
  ];

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Case Studies | Radsm Softwares',
      description: 'Review selected Radsm Softwares case studies across enterprise web platforms, mobile applications, and product modernization.',
      routePath: '/case-studies'
    });
  }
}
