import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Environment } from '../environments/environment';
import { AuthService } from './auth';
import { Observable } from 'rxjs';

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

export interface Skill {
  _id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  level: number;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SkillPayload {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  level: number;
  sortOrder: number;
  isPublished: boolean;
}

export interface SkillsResponse {
  success: boolean;
  count: number;
  data: Skill[];
}

export interface SkillResponse {
  success: boolean;
  message: string;
  data: Skill;
}


export interface ProjectsResponse {
  success: boolean;
  message?: string;
  data: Project[];
}
export interface Skill {
  _id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  level: number;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  _id: string;
  position: string;
  company: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExperiencePayload {
  position: string;
  company: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  sortOrder: number;
  isPublished: boolean;
}

export interface ExperiencesResponse {
  success: boolean;
  count: number;
  data: Experience[];
}

export interface ExperienceResponse {
  success: boolean;
  message: string;
  data: Experience;
}

@Service()
export class Portfolio {
  private http = inject(HttpClient);
  private apiUrl = Environment.BASE_URL;
  private authService = inject(AuthService);

  // projects
  getAdminProjects(): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(
      `${this.apiUrl}/api/projects/admin`,
    );
  }

  getProjects(): Observable<ProjectsResponse> {
    return this.http.get<ProjectsResponse>(`${this.apiUrl}/api/projects`);
  }

  createProject(data: ProjectPayload): Observable<SingleProjectResponse> {
    return this.http.post<SingleProjectResponse>(
      `${this.apiUrl}/api/projects`,
      data,
    );
  }

  updateProject(
    id: string,
    data: Partial<ProjectPayload>
  ): Observable<SingleProjectResponse> {
    return this.http.put<SingleProjectResponse>(
      `${this.apiUrl}/api/projects/${id}`,
      data,
    );
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/api/projects/${id}`,
    );
  }

  // skills 

  getSkills() {
    return this.http.get<SkillsResponse>(
      `${this.apiUrl}/api/skills/admin`,
    );
  }

  createSkill(payload: SkillPayload) {
    return this.http.post<SkillResponse>(
      `${this.apiUrl}/api/skills`,
      payload,
    );
  }

  updateSkill(id: string, payload: SkillPayload) {
    return this.http.put<SkillResponse>(
      `${this.apiUrl}/api/skills/${id}`,
      payload,
    );
  }

  deleteSkill(id: string) {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(
      `${this.apiUrl}/api/skills/${id}`,
    );
  }
  getSkillsPublic(): Observable<SkillsResponse> {
    return this.http.get<SkillsResponse>(`${this.apiUrl}/api/skills`);
  }

  // experiences
  getExperiences():Observable<ExperiencesResponse>{
    return this.http.get<ExperiencesResponse>(`${this.apiUrl}/api/exp/admin`)
  }

  getExperiencesPublic():Observable<ExperiencesResponse>{
    return this.http.get<ExperiencesResponse>(`${this.apiUrl}/api/exp`)
  }

  createExp(payload : ExperiencePayload):Observable<ExperiencePayload>{
    return this.http.post<ExperiencePayload>(`${this.apiUrl}/api/exp`, payload)
  }

  updateExp(id : string, payload : Partial<ExperiencePayload>) : Observable<ExperiencePayload>{
    return this.http.put<ExperiencePayload>(`${this.apiUrl}/api/exp/${id}`, payload)
  }

  deleteExp(id : string):Observable<any>{
    return this.http.delete<any>(`${this.apiUrl}/api/exp/${id}`)
  }
}