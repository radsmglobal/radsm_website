import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface ServiceOverview {
  title: string;
  description: string;
  metric: string;
}

interface Capability {
  title: string;
  description: string;
}

interface ProofPoint {
  value: string;
  label: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface Industry {
  name: string;
  focus: string;
}

@Component({
  selector: 'radsm-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly services: ServiceOverview[] = [
    {
      title: 'Enterprise Web Platforms',
      description: 'Secure, scalable Angular and cloud-native applications built for complex business workflows.',
      metric: 'Web'
    },
    {
      title: 'Mobile App Engineering',
      description: 'Native-quality mobile experiences with polished UX, resilient APIs, and measurable product outcomes.',
      metric: 'Mobile'
    },
    {
      title: 'Product Modernization',
      description: 'Architecture upgrades, performance tuning, and user experience refinement for mission-critical systems.',
      metric: 'Scale'
    }
  ];

  readonly capabilities: Capability[] = [
    {
      title: 'Architecture-first delivery',
      description: 'We map domains, integrations, security boundaries, and release paths before implementation begins.'
    },
    {
      title: 'Polished product execution',
      description: 'Every screen, interaction, and workflow is designed for clarity, speed, and repeated professional use.'
    },
    {
      title: 'Operational readiness',
      description: 'Observability, documentation, test coverage, CI/CD, and handover are treated as launch requirements.'
    },
    {
      title: 'Long-term partnership',
      description: 'We help teams scale roadmaps, modernize legacy systems, and keep platforms maintainable over time.'
    }
  ];

  readonly proofPoints: ProofPoint[] = [
    { value: '01', label: 'Strategy to launch ownership' },
    { value: '02', label: 'Enterprise-grade engineering standards' },
    { value: '03', label: 'Web, mobile, and API expertise' },
    { value: '04', label: 'Built for secure scale' }
  ];

  readonly process: ProcessStep[] = [
    {
      step: 'Discover',
      title: 'Clarify the business outcome',
      description: 'We define users, workflows, constraints, success metrics, and the right technical route before delivery starts.'
    },
    {
      step: 'Design',
      title: 'Shape the platform experience',
      description: 'We create information architecture, UX flows, design systems, and delivery plans that reduce ambiguity.'
    },
    {
      step: 'Build',
      title: 'Engineer with release discipline',
      description: 'We implement frontend, backend, mobile, integrations, automated checks, and staged release pipelines.'
    },
    {
      step: 'Scale',
      title: 'Improve after launch',
      description: 'We tune performance, refine user journeys, monitor production signals, and expand features safely.'
    }
  ];

  readonly industries: Industry[] = [
    { name: 'Finance', focus: 'Workflow automation, dashboards, compliance-ready systems' },
    { name: 'Healthcare', focus: 'Patient portals, operational tools, secure data experiences' },
    { name: 'Retail', focus: 'Commerce platforms, mobile journeys, inventory operations' },
    { name: 'SaaS', focus: 'Product engineering, admin consoles, subscription platforms' }
  ];

  readonly schema = {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'LocalBusiness'],
    name: 'Radsm Softwares',
    alternateName: 'Radsm Smart AI Solutions',
    applicationCategory: 'BusinessApplication',
    description: 'Radsm Softwares provides enterprise web and mobile application development for B2B organizations.',
    url: 'https://radsm.com'
  };

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Radsm Softwares | Smart AI Solutions for Enterprise Software',
      description:
        'Radsm Softwares builds premium web and mobile applications for enterprise clients that need scalable, elegant, and secure digital products.',
      routePath: '/',
      schema: this.schema
    });
  }
}
