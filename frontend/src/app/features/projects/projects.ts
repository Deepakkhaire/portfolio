import { Component } from '@angular/core';

interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  icon: string;
  featured: boolean;
  githubUrl: string;
  liveUrl: string;
  theme: string;
}

@Component({
  imports: [],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  projects: Project[] = [
    {
      title: 'Developer Portfolio',
      category: 'PERSONAL PROJECT',
      description:
        'A modern, responsive developer portfolio with a dark interface, project showcase and admin management.',
      technologies: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
      icon: '</>',
      featured: true,
      githubUrl: 'https://github.com/Deepakkhaire',
      liveUrl: '',
      theme: 'portfolio'
    },
    {
      title: 'Sports Exchange Dashboard',
      category: 'WEB APPLICATION',
      description:
        'A responsive sports dashboard featuring live match information, market data and interactive user interfaces.',
      technologies: ['Angular', 'TypeScript', 'RxJS', 'Bootstrap'],
      icon: '⚡',
      featured: true,
      githubUrl: 'https://github.com/Deepakkhaire',
      liveUrl: '',
      theme: 'sports'
    },
    {
      title: 'Admin Management Panel',
      category: 'ADMIN APPLICATION',
      description:
        'An admin interface concept for managing users, application data, reports and dashboard information.',
      technologies: ['Angular', 'REST API', 'CSS', 'TypeScript'],
      icon: '▦',
      featured: false,
      githubUrl: 'https://github.com/Deepakkhaire',
      liveUrl: '',
      theme: 'admin'
    },
    {
      title: 'E-commerce Application',
      category: 'FULL STACK APPLICATION',
      description:
        'An e-commerce application concept with product listings, user authentication and backend API integration.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'Angular'],
      icon: '🛒',
      featured: false,
      githubUrl: 'https://github.com/Deepakkhaire',
      liveUrl: '',
      theme: 'ecommerce'
    }
  ];
}
