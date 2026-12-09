import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { About } from '../about/about';
import { Skills } from '../skills/skills';
import { Projects } from '../projects/projects';
import { Experience } from '../experience/experience';
import { Contact } from '../contact/contact';
import { SmoothAnime } from '../../core/directives/smooth-anime';
import { Footer } from '../../shared/footer/footer';

@Component({
  imports: [CommonModule, Header, About, Skills, Projects, Experience, Contact, Footer, SmoothAnime],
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
  designations: string[] = [
    'Frontend Developer',
    'Angular Developer',
    'JavaScript Developer',
    'MEAN Stack Developer'
  ];

  displayedText = signal('');

  private designationIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    this.startTyping();
  }

  startTyping(): void {

    const currentText = this.designations[this.designationIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.displayedText.set(currentText.substring(0, this.charIndex));

    let speed = this.isDeleting ? 50 : 100;

    // Text completely typed
    if (!this.isDeleting && this.charIndex === currentText.length) {
      speed = 1500;
      this.isDeleting = true;
    }

    // Text completely deleted
    else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;

      this.designationIndex =
        (this.designationIndex + 1) % this.designations.length;

      speed = 400;
    }

    this.typingTimer = setTimeout(() => {
      this.startTyping();
    }, speed);
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
  }
}
