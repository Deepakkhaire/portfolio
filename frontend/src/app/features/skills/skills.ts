import { Component, inject, signal } from '@angular/core';
import { Portfolio } from '../../core/services/portfolio';

export interface Skill {
  _id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  level: number;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

interface SkillItem {
  name: string;
  level: string;
  percentage: number;
  icon: string;
}

interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  //   categories: SkillCategory[] = [
  //   {
  //     title: 'Frontend Development',
  //     description: 'Building responsive and interactive user interfaces.',
  //     icon: '⌘',
  //     skills: [
  //       { name: 'Angular', level: 'Advanced', percentage: 90, icon: 'A' },
  //       { name: 'TypeScript', level: 'Advanced', percentage: 85, icon: 'TS' },
  //       { name: 'JavaScript', level: 'Advanced', percentage: 85, icon: 'JS' },
  //       { name: 'HTML5', level: 'Advanced', percentage: 95, icon: '5' },
  //       { name: 'CSS3', level: 'Advanced', percentage: 90, icon: '3' },
  //       { name: 'Bootstrap', level: 'Proficient', percentage: 85, icon: 'B' }
  //     ]
  //   },
  //   {
  //     title: 'Backend Development',
  //     description: 'Creating APIs and server-side application logic.',
  //     icon: '⚙',
  //     skills: [
  //       { name: 'Node.js', level: 'Proficient', percentage: 70, icon: 'N' },
  //       { name: 'Express.js', level: 'Proficient', percentage: 70, icon: 'E' },
  //       { name: 'REST APIs', level: 'Proficient', percentage: 80, icon: 'API' }
  //     ]
  //   },
  //   {
  //     title: 'Database',
  //     description: 'Working with structured and document databases.',
  //     icon: '▤',
  //     skills: [
  //       { name: 'MongoDB', level: 'Proficient', percentage: 70, icon: 'M' },
  //       { name: 'Mongoose', level: 'Proficient', percentage: 70, icon: 'MG' }
  //     ]
  //   },
  //   {
  //     title: 'Tools & Technologies',
  //     description: 'Development tools and everyday workflow.',
  //     icon: '⌘',
  //     skills: [
  //       { name: 'Git', level: 'Proficient', percentage: 80, icon: 'G' },
  //       { name: 'GitHub', level: 'Proficient', percentage: 80, icon: 'GH' },
  //       { name: 'VS Code', level: 'Advanced', percentage: 90, icon: 'VS' },
  //       { name: 'Postman', level: 'Proficient', percentage: 80, icon: 'P' }
  //     ]
  //   }
  // ];
  private skillService = inject(Portfolio);

  categories = signal<SkillCategory[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  private categoryConfig = {
    Frontend: {
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces.',
      icon: '⌘'
    },
    Backend: {
      title: 'Backend Development',
      description: 'Creating APIs and server-side application logic.',
      icon: '⚙'
    },
    Database: {
      title: 'Database',
      description: 'Working with structured and document databases.',
      icon: '▤'
    },
    Tools: {
      title: 'Tools & Technologies',
      description: 'Development tools and everyday workflow.',
      icon: '⌘'
    }
  };

  private skillIcons: Record<string, string> = {
    Angular: 'A',
    TypeScript: 'TS',
    JavaScript: 'JS',
    HTML5: '5',
    CSS3: '3',
    Bootstrap: 'B',
    'Node.js': 'N',
    'Express.js': 'E',
    'REST APIs': 'API',
    MongoDB: 'M',
    Mongoose: 'MG',
    Git: 'G',
    GitHub: 'GH',
    'VS Code': 'VS',
    Postman: 'P'
  };

  ngOnInit(): void {
    this.loadSkills();
  }

  private loadSkills(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.skillService.getSkillsPublic().subscribe({
      next: (response: any) => {
        this.buildCategories(response.data || []);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Skills API Error:', error);
        this.errorMessage.set('Unable to load skills. Please try again later.');
        this.isLoading.set(false);
      }
    });
  }

  private buildCategories(skills: Skill[]): void {
    const categoryOrder: Array<Skill['category']> = [
      'Frontend',
      'Backend',
      'Database',
      'Tools'
    ];
    

    const groupedCategories = categoryOrder
      .map((category) => {
        const config = this.categoryConfig[category];

        const categorySkills = skills
          .filter((skill) => skill.category === category && skill.isPublished)
          .map((skill) => ({
            name: skill.name,
            percentage: skill.level,
            level: this.getSkillLevel(skill.level),
            icon: this.skillIcons[skill.name] || skill.name.substring(0, 2).toUpperCase()
          }));

        return {
          ...config,
          skills: categorySkills
        };
      })
      .filter((category) => category.skills.length > 0);

    this.categories.set(groupedCategories);
  }

  private getSkillLevel(percentage: number): string {
    if (percentage >= 85) return 'Advanced';
    if (percentage >= 65) return 'Proficient';
    return 'Beginner';
  }
}
