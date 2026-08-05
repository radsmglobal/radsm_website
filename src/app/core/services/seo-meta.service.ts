import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoMetaConfig {
  title: string;
  description: string;
  routePath?: string;
  imagePath?: string;
  schema?: Record<string, unknown>;
}

@Injectable({
  providedIn: 'root'
})
export class SeoMetaService {
  private readonly siteUrl = 'https://radsm.com';
  private readonly siteName = 'Radsm Softwares';

  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) { }

  update(config: SeoMetaConfig): void {
    const url = `${this.siteUrl}${config.routePath ?? ''}`;
    const image = `${this.siteUrl}${config.imagePath ?? '/assets/brand/radsm-mark.svg'}`;

    this.title.setTitle(config.title);
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: this.siteName });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    if (config.schema) {
      this.setSchema(config.schema);
    }
  }

  private setSchema(schema: Record<string, unknown>): void {
    const scriptId = 'radsm-route-schema';
    const existingScript = this.document.getElementById(scriptId);
    const script = existingScript ?? this.document.createElement('script');

    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(schema);

    if (!existingScript) {
      this.document.head.appendChild(script);
    }
  }
}
