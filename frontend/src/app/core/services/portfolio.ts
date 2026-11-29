import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Environment } from '../environments/environment';
import { AuthService } from './auth';
import { Observable } from 'rxjs';
import { log } from 'console';

export interface Project {
  _id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectResponse {
  success: boolean;
  message?: string;
  data: Project[];
}

export interface SingleProjectResponse {
  success: boolean;
  message: string;
  data: Project;
}

export interface ProjectPayload {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  isPublished: boolean;
}
@Service()
export class Portfolio {
  private http = inject(HttpClient);
  private apiUrl = Environment.BASE_URL;
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
  }

  getAdminProjects(): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(
      `${this.apiUrl}/api/projects/admin`,
      { headers: this.getHeaders() }
    );
  }

  createProject(data: ProjectPayload): Observable<SingleProjectResponse> {
    console.log(data);
    
    return this.http.post<SingleProjectResponse>(
      `${this.apiUrl}/api/projects`,
      data,
      { headers: this.getHeaders() }
    );
  }

  updateProject(
    id: string,
    data: Partial<ProjectPayload>
  ): Observable<SingleProjectResponse> {
    return this.http.put<SingleProjectResponse>(
      `${this.apiUrl}/api/projects/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/api/projects/${id}`,
      { headers: this.getHeaders() }
    );
  }

}