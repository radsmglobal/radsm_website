import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((component) => component.HomeComponent),
    title: 'Radsm Softwares | Smart AI Solutions'
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./features/services/services.component').then((component) => component.ServicesComponent),
    title: 'Services | Radsm Softwares'
  },
  {
    path: 'case-studies',
    loadComponent: () =>
      import('./features/case-studies/case-studies.component').then((component) => component.CaseStudiesComponent),
    title: 'Case Studies | Radsm Softwares'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about.component').then((component) => component.AboutComponent),
    title: 'About | Radsm Softwares'
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then((component) => component.ContactComponent),
    title: 'Contact | Radsm Softwares'
  },
  {
    path: 'trexin-app',
    loadComponent: () =>
      import('./features/trexin-app/trexin-app.component').then((component) => component.TrexinAppComponent),
    title: 'Trexin App | Radsm Softwares'
  },
  {
    path: 'trexin-app/privacy',
    loadComponent: () =>
      import('./features/trexin-app/trexin-privacy.component').then((component) => component.TrexinPrivacyComponent),
    title: 'Privacy Policy - Trexin | Radsm Softwares'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
