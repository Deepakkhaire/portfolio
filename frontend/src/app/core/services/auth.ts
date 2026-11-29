
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, tap } from 'rxjs';
import { Environment } from '../environments/environment';

interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    admin: {
      id: string;
      name: string;
      email: string;
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private apiUrl = Environment.BASE_URL;
//   private apiUrl = 'http://localhost:5000/api/auth';

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(credentials: {
    email: string;
    password: string;
  }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/api/auth/login`,
      credentials
    ).pipe(
      tap(response => {
        if (response.success && this.isBrowser) {
          localStorage.setItem('adminToken', response.data.token);
          localStorage.setItem(
            'adminData',
            JSON.stringify(response.data.admin)
          );
        }
      })
    );
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;

    return localStorage.getItem('adminToken');
  }

  isLoggedIn(): boolean {
    const token = this.getToken();

    return !!token;
  }

  logout(): void {
    if (!this.isBrowser) return;

    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
  }

  getAdminProfile(): Observable<any> {
    console.log(this.getToken());
    
    return this.http.get(`${this.apiUrl}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${this.getToken()}`
      }
    });
  }
}
