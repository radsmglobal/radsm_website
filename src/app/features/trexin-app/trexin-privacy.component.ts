import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

@Component({
  selector: 'radsm-trexin-privacy',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trexin-privacy.component.html',
  styleUrl: './trexin-privacy.component.scss'
})
export class TrexinPrivacyComponent {
  readonly lastUpdated = 'July 17, 2026';

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Privacy Policy - Trexin App | Radsm Softwares',
      description: 'Privacy Policy for the Trexin personal finance mobile application, detailing our local-first offline storage principles.',
      routePath: '/trexin-app/privacy'
    });
  }
}
