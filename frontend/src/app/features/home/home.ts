import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { About } from '../about/about';
import { Skills } from '../skills/skills';
import { Projects } from '../projects/projects';
import { Experience } from '../experience/experience';
import { Contact } from '../contact/contact';

@Component({
  imports: [CommonModule, Header, About, Skills, Projects, Experience, Contact],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  technologies = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB'
  ];
}
