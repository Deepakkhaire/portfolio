
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth'

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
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
