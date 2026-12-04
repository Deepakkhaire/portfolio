import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  isCollapsed = input<boolean>(false);
  toggleSidebar = output<void>();
  logoutEvent = output<void>();
  isMobileOpen = input<boolean>(false);
  closeMobile = output<void>();

  toggle(): void {
    this.toggleSidebar.emit();
  }

  close(): void {
    this.closeMobile.emit();
  }

  logout(): void {
    this.logoutEvent.emit();
  }
}
