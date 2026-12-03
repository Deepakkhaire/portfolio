
import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import {
  Portfolio,
  Project,
  ProjectPayload
} from '../../../core/services/portfolio';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-manage-projects',
  styleUrl: './manage-projects.scss',
  templateUrl: './manage-projects.html',
})


export class ManageProjects implements OnInit {

  private fb = inject(FormBuilder);
  private projectService = inject(Portfolio);

  projects: Project[] = [];
  filteredProjects: Project[] = [];

  loading = signal(false);
  submitting = signal(false);
  modalOpen = signal(false);

  editingId: string | null = null;
  searchText = signal('');

  errorMessage = signal('');
  successMessage = signal('');

  projectForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    image: [''],
    technologies: ['', Validators.required],
    githubUrl: [''],
    liveUrl: [''],
    featured: [false],
    isPublished: [true]
  });

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading.set(true);

    this.projectService.getAdminProjects().subscribe({
      next: (response) => {
        this.projects = response.data || [];
        this.filterProjects();
        this.loading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to load projects.');
        this.loading.set(false);
      }
    });
  }

  filterProjects(): void {
    const search = this.searchText().trim().toLowerCase();

    this.filteredProjects = this.projects?.filter(project =>
      project.title.toLowerCase().includes(search) ||
      project.technologies.some(tech =>
        tech.toLowerCase().includes(search)
      )
    );
  }

  openAddModal(): void {
    this.editingId = null;
    this.projectForm.reset({
      title: '',
      description: '',
      image: '',
      technologies: '',
      githubUrl: '',
      liveUrl: '',
      featured: false,
      isPublished: true
    });

    this.errorMessage.set('');
    this.modalOpen.set(true);
  }

  openEditModal(project: Project): void {
    this.editingId = project._id;

    this.projectForm.reset({
      title: project.title,
      description: project.description,
      image: project.image || '',
      technologies: project.technologies.join(', '),
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      featured: project.featured,
      isPublished: project.isPublished
    });

    this.errorMessage.set('');
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
    this.editingId = null;
  }

  submitProject(): void {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }

    const formValue = this.projectForm.getRawValue();

    const payload: ProjectPayload = {
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      image: formValue.image.trim(),
      technologies: formValue.technologies
        .split(',')
        .map(tech => tech.trim())
        .filter(Boolean),
      githubUrl: formValue.githubUrl.trim(),
      liveUrl: formValue.liveUrl.trim(),
      featured: formValue.featured,
      isPublished: formValue.isPublished
    };

    if (payload.technologies.length > 20) {
      this.errorMessage.set('Maximum 20 technologies are allowed.');
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    const request = this.editingId
      ? this.projectService.updateProject(this.editingId, payload)
      : this.projectService.createProject(payload);

    request.subscribe({
      next: (response) => {
        this.successMessage.set(response.message ||
          (this.editingId
            ? 'Project updated successfully!'
            : 'Project created successfully!'));

        this.submitting.set(false);
        this.closeModal();
        this.loadProjects();
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Something went wrong.');
        this.submitting.set(false);
      }
    });
  }

  deleteProject(project: Project): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"?`
    );

    if (!confirmed) return;

    this.projectService.deleteProject(project._id).subscribe({
      next: (response) => {
        this.successMessage =
          response.message || 'Project deleted successfully!';

        this.loadProjects();
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to delete project.');
      }
    });
  }

  trackById(index: number, project: Project): string {
    return project._id;
  }
  get publishedCount(): number {
    return this.projects.filter(p => p.isPublished).length;
  }

  get featuredCount(): number {
    return this.projects.filter(p => p.featured).length;
  }

  get draftCount(): number {
    return this.projects.filter(p => !p.isPublished).length;
  }
}
