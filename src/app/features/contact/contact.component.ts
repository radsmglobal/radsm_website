import { Component } from '@angular/core';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface ContactOption {
  title: string;
  description: string;
  detail: string;
}

@Component({
  selector: 'radsm-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly contactOptions: ContactOption[] = [
    {
      title: 'New Projects',
      description: 'For web platforms, mobile apps, and product builds that need a structured delivery partner.',
      detail: 'projects@radsm.com'
    },
    {
      title: 'Modernization',
      description: 'For legacy applications, UI refreshes, technical debt reduction, and architecture upgrades.',
      detail: 'modernize@radsm.com'
    },
    {
      title: 'Partnerships',
      description: 'For agencies, consultants, and enterprise teams that need dependable engineering capacity.',
      detail: 'partners@radsm.com'
    }
  ];

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Contact | Radsm Softwares',
      description: 'Contact Radsm Softwares to discuss enterprise web and mobile application development for your organization.',
      routePath: '/contact'
    });
  }
}
