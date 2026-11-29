
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth'
import { log } from 'console';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private authService = inject(AuthService);
  private router = inject(Router);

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
}
