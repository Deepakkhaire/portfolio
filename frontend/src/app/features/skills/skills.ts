import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: string;
  percentage: number;
  icon: string;
}

interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
    categories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces.',
      icon: '⌘',
      skills: [
        { name: 'Angular', level: 'Advanced', percentage: 90, icon: 'A' },
        { name: 'TypeScript', level: 'Advanced', percentage: 85, icon: 'TS' },
        { name: 'JavaScript', level: 'Advanced', percentage: 85, icon: 'JS' },
        { name: 'HTML5', level: 'Advanced', percentage: 95, icon: '5' },
        { name: 'CSS3', level: 'Advanced', percentage: 90, icon: '3' },
        { name: 'Bootstrap', level: 'Proficient', percentage: 85, icon: 'B' }
      ]
    },
    {
      title: 'Backend Development',
      description: 'Creating APIs and server-side application logic.',
      icon: '⚙',
      skills: [
        { name: 'Node.js', level: 'Proficient', percentage: 70, icon: 'N' },
        { name: 'Express.js', level: 'Proficient', percentage: 70, icon: 'E' },
        { name: 'REST APIs', level: 'Proficient', percentage: 80, icon: 'API' }
      ]
    },
    {
      title: 'Database',
      description: 'Working with structured and document databases.',
      icon: '▤',
      skills: [
        { name: 'MongoDB', level: 'Proficient', percentage: 70, icon: 'M' },
        { name: 'Mongoose', level: 'Proficient', percentage: 70, icon: 'MG' }
      ]
    },
    {
      title: 'Tools & Technologies',
      description: 'Development tools and everyday workflow.',
      icon: '⌘',
      skills: [
        { name: 'Git', level: 'Proficient', percentage: 80, icon: 'G' },
        { name: 'GitHub', level: 'Proficient', percentage: 80, icon: 'GH' },
        { name: 'VS Code', level: 'Advanced', percentage: 90, icon: 'VS' },
        { name: 'Postman', level: 'Proficient', percentage: 80, icon: 'P' }
      ]
    }
  ];

}
