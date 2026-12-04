import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-dash-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    Sidebar
  ],
  templateUrl: './dash-layout.html',
  styleUrl: './dash-layout.scss',
})
export class DashLayout {

  private authService = inject(AuthService);
  private router = inject(Router);

  isSidebarCollapsed = signal(false);
  isMobileSidebarOpen = signal(false);

  // Desktop sidebar
  toggleSidebar(): void {
    this.isSidebarCollapsed.update(value => !value);
  }

  // Mobile sidebar
  openMobileSidebar(): void {
    this.isSidebarCollapsed.set(false);
    this.isMobileSidebarOpen.set(true);
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }
}