import { Component } from '@angular/core';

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
  imports: [],
  selector: 'app-experience',
  styleUrl: './experience.scss',
  templateUrl: './experience.html',
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      role: 'Frontend Developer',
      company: 'Your Company Name',
      employmentType: 'Full-time',
      duration: '2024 - Present',
      location: 'India',
      description:
        'Developing responsive web applications and interactive user interfaces using modern frontend technologies.',
      responsibilities: [
        'Developing responsive and reusable UI components using Angular.',
        'Integrating REST APIs and handling application data.',
        'Improving application performance and user experience.',
        'Collaborating with team members to deliver features.',
        'Maintaining clean, scalable and reusable code.'
      ],
      technologies: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Bootstrap',
        'RxJS'
      ],
      current: true
    },
    {
      role: 'Frontend Developer Intern',
      company: 'Previous Company Name',
      employmentType: 'Internship',
      duration: '2023 - 2024',
      location: 'India',
      description:
        'Worked on frontend development fundamentals and contributed to web application development.',
      responsibilities: [
        'Created responsive website layouts.',
        'Worked with HTML, CSS and JavaScript.',
        'Learned component-based application development.',
        'Fixed UI issues and improved website responsiveness.'
      ],
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'Bootstrap'
      ],
      current: false
    }
  ];
}
