import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Janeth Bagera | Business Analyst in Tanzania',
      description: 'Janeth Bagera is an ERB Registered Engineer and Business Analyst delivering requirements engineering, software development and digital transformation in Tanzania.',
    },
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'about',
    data: {
      title: 'About Janeth Bagera | Business Analyst',
      description: 'Learn about Janeth Bagera, an ERB Registered Engineer and Business Analyst with experience across government, fintech and software delivery.',
    },
    loadComponent: () =>
      import('./pages/about/about.component').then(m => m.AboutComponent),
  },
  {
    path: 'services',
    data: {
      title: 'Business Analysis & Development Services',
      description: 'Explore business analysis, requirements engineering, software development, data reporting and UAT services from Janeth Bagera.',
    },
    loadComponent: () =>
      import('./pages/services/services.component').then(m => m.ServicesComponent),
  },
  {
    path: 'projects',
    data: {
      title: 'Business Analysis Projects | Janeth Bagera',
      description: 'View business analysis and software projects covering cost estimation, edtech, AI automation, financial systems and digital transformation.',
    },
    loadComponent: () =>
      import('./pages/projects/projects.component').then(m => m.ProjectsComponent),
  },
  {
    path: 'projects/:id',
    data: {
      title: 'Project Case Study | Janeth Bagera',
      description: 'Explore a business analysis or software development project case study by Janeth Bagera.',
    },
    loadComponent: () =>
      import('./pages/project-details/project-details.component').then(m => m.ProjectDetailsComponent),
  },
  {
    path: 'skills',
    data: {
      title: 'Business Analysis & Technical Skills',
      description: 'Review Janeth Bagera’s business analysis, requirements engineering, software development, SQL and data analysis skills.',
    },
    loadComponent: () =>
      import('./pages/skills/skills.component').then(m => m.SkillsComponent),
  },
  {
    path: 'experience',
    data: {
      title: 'Professional Experience | Janeth Bagera',
      description: 'Explore professional experience in business analysis, fintech, government digital services and software requirements engineering.',
    },
    loadComponent: () =>
      import('./pages/experience/experience.component').then(m => m.ExperienceComponent),
  },
  {
    path: 'contact',
    data: {
      title: 'Contact Janeth Bagera',
      description: 'Contact Janeth Bagera about business analysis, software development, digital transformation or technology project opportunities.',
    },
    loadComponent: () =>
      import('./pages/contact/contact.component').then(m => m.ContactComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent),
  },
];
