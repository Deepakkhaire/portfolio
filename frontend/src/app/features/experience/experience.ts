import { Component, inject, signal } from '@angular/core';
import { Portfolio } from '../../core/services/portfolio';
import { SmoothAnime } from '../../core/directives/smooth-anime';

interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current: boolean;
}

@Component({
  imports: [SmoothAnime],
  selector: 'app-experience',
  styleUrl: './experience.scss',
  templateUrl: './experience.html',
})
export class Experience {
  // experiences: ExperienceItem[] = [
  //   {
  //     role: 'Frontend Developer',
  //     company: 'Your Company Name',
  //     employmentType: 'Full-time',
  //     duration: '2024 - Present',
  //     location: 'India',
  //     description:
  //       'Developing responsive web applications and interactive user interfaces using modern frontend technologies.',
  //     responsibilities: [
  //       'Developing responsive and reusable UI components using Angular.',
  //       'Integrating REST APIs and handling application data.',
  //       'Improving application performance and user experience.',
  //       'Collaborating with team members to deliver features.',
  //       'Maintaining clean, scalable and reusable code.'
  //     ],
  //     technologies: [
  //       'Angular',
  //       'TypeScript',
  //       'JavaScript',
  //       'HTML',
  //       'CSS',
  //       'Bootstrap',
  //       'RxJS'
  //     ],
  //     current: true
  //   },
  //   {
  //     role: 'Frontend Developer Intern',
  //     company: 'Previous Company Name',
  //     employmentType: 'Internship',
  //     duration: '2023 - 2024',
  //     location: 'India',
  //     description:
  //       'Worked on frontend development fundamentals and contributed to web application development.',
  //     responsibilities: [
  //       'Created responsive website layouts.',
  //       'Worked with HTML, CSS and JavaScript.',
  //       'Learned component-based application development.',
  //       'Fixed UI issues and improved website responsiveness.'
  //     ],
  //     technologies: [
  //       'HTML',
  //       'CSS',
  //       'JavaScript',
  //       'Bootstrap'
  //     ],
  //     current: false
  //   }
  // ];
 private experienceService = inject(Portfolio);

  experiences = signal<ExperienceItem[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadExperiences();
  }

  private loadExperiences(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.experienceService.getExperiencesPublic().subscribe({
      next: (response) => {
        const experiences = response.data ?? [];

        this.experiences.set(
          experiences.map((item) => this.mapExperience(item))
        );

        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading experiences:', error);

        this.errorMessage.set(
          'Unable to load work experience. Please try again later.'
        );

        this.isLoading.set(false);
      }
    });
  }

  private mapExperience(item: any): any {
    return {
      id: item._id,
      role: item.position,
      company: item.company,
      employmentType: item.employmentType,
      duration: this.formatDuration(
        item.startDate,
        item.endDate,
        item.isCurrent
      ),
      location: item.location,
      description: item.description,
      responsibilities: item.responsibilities ?? [],
      technologies: item.technologies ?? [],
      current: item.isCurrent
    };
  }

  private formatDuration(
    startDate: string,
    endDate: string | null,
    isCurrent: boolean
  ): string {
    const start = this.formatMonthYear(startDate);

    const end = isCurrent || !endDate
      ? 'Present'
      : this.formatMonthYear(endDate);

    return `${start} - ${end}`;
  }

  private formatMonthYear(date: string): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric'
    }).format(new Date(date));
  }
}
