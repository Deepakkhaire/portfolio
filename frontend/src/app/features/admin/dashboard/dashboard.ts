
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth'
import { log } from 'console';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private authService = inject(AuthService);
  private router = inject(Router);
  isSidebarCollapsed = signal(false);
  isMobileSidebarOpen = signal(false);

  public adminName = signal('Admin');

  ngOnInit(): void {
    this.authService.getAdminProfile().subscribe({
      next: (response) => {
        console.log(response);

        this.adminName.set(response.data.name);
      },
      error: () => {
        this.authService.logout();
        this.router.navigate(['/admin/login']);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  openMobileSidebar(): void {
    this.isSidebarCollapsed.set(false);
    this.isMobileSidebarOpen.set(true);
  }
  toggleSidebar(): void {
    this.isSidebarCollapsed.update(value => !value);
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen.set(false);
  }
}
