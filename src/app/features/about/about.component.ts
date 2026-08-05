import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface Principle {
  title: string;
  description: string;
}

interface ValuePoint {
  value: string;
  label: string;
}

@Component({
  selector: 'radsm-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly values: ValuePoint[] = [
    { value: 'Premium', label: 'Design and engineering standards' },
    { value: 'Practical', label: 'Business-first delivery decisions' },
    { value: 'Reliable', label: 'Systems built for long-term ownership' }
  ];

  readonly principles: Principle[] = [
    {
      title: 'Clarity before code',
      description: 'We invest early in understanding workflows, users, and constraints so implementation has a strong foundation.'
    },
    {
      title: 'Architecture with purpose',
      description: 'We choose patterns that support maintainability, security, team velocity, and future product growth.'
    },
    {
      title: 'Design that serves work',
      description: 'Corporate software should be elegant, fast to scan, and effective for users who rely on it every day.'
    },
    {
      title: 'Partnership mindset',
      description: 'We communicate clearly, document decisions, and make tradeoffs visible so stakeholders stay aligned.'
    }
  ];

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'About | Radsm Softwares',
      description: 'Learn about Radsm Softwares, a software development company focused on premium enterprise web and mobile solutions.',
      routePath: '/about'
    });
  }
}
