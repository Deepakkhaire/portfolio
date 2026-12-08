import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  menuOpen = signal(false);
  drpdwn = signal(false);

  navLinks = [
    { label: 'Home', href: '#home', icon: '🏠' },
    { label: 'About', href: '#about', icon: '👨‍💻' },
    { label: 'Skills', href: '#skills', icon: '⚡' },
    { label: 'Projects', href: '#projects', icon: '🚀' },
    { label: 'Experience', href: '#experience', icon: '💼' },
    { label: 'Contact', href: '#contact', icon: '📩' }
  ];

  closeMenu() {
    this.menuOpen.set(false);
  }

  toggleMenu() {
    this.menuOpen.update(value => !value);
  }
  onHover(event: Event) {
    this.drpdwn.set(true);
  }
  onLeave(event: Event) {
    this.drpdwn.set(false);
  }
}
