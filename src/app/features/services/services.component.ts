import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface ServiceDetail {
  title: string;
  summary: string;
  deliverables: string[];
  showcaseUrl?: string;
  showcaseText?: string;
}

interface EngagementModel {
  title: string;
  description: string;
}

@Component({
  selector: 'radsm-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly services: ServiceDetail[] = [
    {
      title: 'Enterprise Web Application Development',
      summary: 'Modern web platforms built with robust frontend architecture, clean API integration, and enterprise-grade security patterns.',
      deliverables: ['Angular applications', 'Admin portals', 'Workflow systems', 'Dashboards and reporting']
    },
    {
      title: 'Mobile Application Development',
      summary: 'High-quality mobile experiences for customers, field teams, and internal operations across iOS and Android ecosystems.',
      deliverables: ['Mobile strategy', 'Cross-platform builds', 'API integration', 'Release support'],
      showcaseUrl: '/trexin-app',
      showcaseText: 'See it in action: Trexin Finance App'
    },
    {
      title: 'Product Modernization',
      summary: 'Legacy platform upgrades that improve performance, usability, maintainability, and readiness for future roadmap growth.',
      deliverables: ['UX refresh', 'Architecture migration', 'Performance tuning', 'Technical debt reduction']
    },
    {
      title: 'Cloud and API Engineering',
      summary: 'Reliable backend services, integration layers, and deployment pipelines that support secure business-critical products.',
      deliverables: ['REST APIs', 'Authentication flows', 'CI/CD pipelines', 'Observability setup']
    }
  ];

  readonly engagementModels: EngagementModel[] = [
    {
      title: 'Discovery Sprint',
      description: 'For teams that need clarity on scope, architecture, cost, risk, and roadmap before committing to a build.'
    },
    {
      title: 'Product Delivery Team',
      description: 'A focused Radsm team that owns design, engineering, QA, and release cadence for a defined product initiative.'
    },
    {
      title: 'Modernization Partner',
      description: 'Ongoing engineering support for improving legacy applications, stabilizing systems, and scaling delivery quality.'
    }
  ];

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Services | Radsm Softwares',
      description: 'Explore enterprise web development, mobile app development, cloud API engineering, and software modernization services from Radsm Softwares.',
      routePath: '/services'
    });
  }
}
