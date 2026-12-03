
import { Component, OnInit, inject, signal } from '@angular/core';
import { Portfolio } from '../../core/services/portfolio';

interface Project {
  _id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image : '',
  icon: string;
  featured: boolean;
  githubUrl: string;
  liveUrl: string;
  theme: string;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private projectService = inject(Portfolio);

  projects = signal<Project[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.projectService.getProjects().subscribe({
      next: (response) => {
        const projects = response.data ?? [];
        console.log(response);
        
        this.projects.set(
          projects.map((project: any) => ({
            _id: project._id,
            title: project.title,
            category: this.getCategory(project),
            description: project.description,
            technologies: project.technologies ?? [],
            image : project?.image || '',
            icon: this.getIcon(project),
            featured: project.featured,
            githubUrl: project.githubUrl ?? '',
            liveUrl: project.liveUrl ?? '',
            theme: this.getTheme(project)
          }))
        );

        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Failed to load projects:', error);

        this.errorMessage.set(
          'Unable to load projects right now. Please try again later.'
        );

        this.isLoading.set(false);
      }
    });
  }

  private getCategory(project: any): string {
    const technologies = project.technologies?.map((tech : any) => tech.toLowerCase()) ?? [];

    const hasBackend = technologies.some((tech : any) =>
      ['node.js', 'nodejs', 'express.js', 'express', 'mongodb'].includes(tech)
    );

    return hasBackend ? 'FULL STACK APPLICATION' : 'WEB APPLICATION';
  }

  private getIcon(project: any): string {
    const technologies = project.technologies?.map((tech : any) => tech.toLowerCase()) ?? [];

    if (technologies.includes('angular')) return 'A';
    if (technologies.includes('mongodb')) return '◈';
    if (technologies.includes('node.js') || technologies.includes('nodejs')) return '⬡';

    return '</>';
  }

  private getTheme(project: any): string {
    const title = project.title.toLowerCase();

    if (title.includes('portfolio')) return 'portfolio';
    if (title.includes('sport') || title.includes('exchange')) return 'sports';
    if (title.includes('admin')) return 'admin';
    if (title.includes('commerce') || title.includes('shop')) return 'ecommerce';

    return 'portfolio';
  }
}
