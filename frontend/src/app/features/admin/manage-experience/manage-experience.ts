import { Component, computed, inject, signal } from '@angular/core';
import { Experience, ExperiencePayload, Portfolio } from '../../../core/services/portfolio';
import { FormBuilder, ReactiveFormsModule, Validators, FormArray, FormControl } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, DatePipe],
  selector: 'app-manage-experience',
  styleUrl: './manage-experience.scss',
  templateUrl: './manage-experience.html',
})
export class ManageExperience {

  private fb = inject(FormBuilder);
  private experienceService = inject(Portfolio);

  experiences = signal<Experience[]>([]);
  isLoading = signal(false);
  isSaving = signal(false);

  isModalOpen = signal(false);
  selectedExperience = signal<Experience | null>(null);

  searchTerm = signal('');
  selectedStatus = signal('all');

  successMessage = signal('');
  errorMessage = signal('');

  filteredExperiences = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();
    const status = this.selectedStatus();

    return this.experiences().filter((experience) => {
      const matchesSearch =
        experience.position.toLowerCase().includes(search) ||
        experience.company.toLowerCase().includes(search) ||
        experience.technologies.some(tech =>
          tech.toLowerCase().includes(search)
        );

      const matchesStatus =
        status === 'all' ||
        (status === 'published' && experience.isPublished) ||
        (status === 'draft' && !experience.isPublished);

      return matchesSearch && matchesStatus;
    });
  });

  publishedCount = computed(
    () => this.experiences().filter(item => item.isPublished).length
  );

  draftCount = computed(
    () => this.experiences().filter(item => !item.isPublished).length
  );

  currentCount = computed(
    () => this.experiences().filter(item => item.isCurrent).length
  );

  form = this.fb.group({
    position: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    company: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    employmentType: ['Full-time', Validators.required],
    location: [''],
    startDate: ['', Validators.required],
    endDate: [''],
    isCurrent: [false],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    responsibilities: this.fb.array<FormControl<string>>([]),
    technologies: [''],
    sortOrder: [0, [Validators.required, Validators.min(0)]],
    isPublished: [true]
  });

  ngOnInit(): void {
    this.loadExperiences();
  }

  loadExperiences(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.experienceService.getExperiences().subscribe({
      next: (response) => {
        this.experiences.set(response.data || []);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Load Experiences Error:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to load experiences.'
        );
        this.isLoading.set(false);
      }
    });
  }
  get responsibilities(): FormArray<FormControl<string>> {
    return this.form.controls.responsibilities;
  }

  addResponsibility(value = ''): void {
    this.responsibilities.push(
      this.fb.control(value, {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2)]
      })
    );
  }

  removeResponsibility(index: number): void {
    this.responsibilities.removeAt(index);
  }

  private setResponsibilities(items: string[] = []): void {
    this.responsibilities.clear();

    items.forEach(item => {
      this.addResponsibility(item);
    });

    // New experience ke liye at least one empty input.
    if (items.length === 0) {
      this.addResponsibility();
    }
  }
  openAddModal(): void {
    this.selectedExperience.set(null);
    this.form.reset({
      position: '',
      company: '',
      employmentType: 'Full-time',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
      technologies: '',
      sortOrder: 0,
      isPublished: true
    });
    this.setResponsibilities();
    this.errorMessage.set('');
    this.isModalOpen.set(true);
  }

  openEditModal(experience: any): void {
    this.selectedExperience.set(experience);

    this.form.patchValue({
      position: experience.position,
      company: experience.company,
      employmentType: experience.employmentType,
      location: experience.location,
      startDate: this.formatDateForInput(experience.startDate),
      endDate: experience.endDate
        ? this.formatDateForInput(experience.endDate)
        : '',
      isCurrent: experience.isCurrent,
      description: experience.description,
      technologies: experience.technologies.join(', '),
      sortOrder: experience.sortOrder,
      isPublished: experience.isPublished
    });
    this.setResponsibilities(experience.responsibilities ?? []);

    this.errorMessage.set('');
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    if (this.isSaving()) return;

    this.isModalOpen.set(false);
    this.responsibilities.clear();
    this.selectedExperience.set(null);
    this.form.reset();
  }

  onCurrentChange(): void {
    if (this.form.controls.isCurrent.value) {
      this.form.controls.endDate.setValue('');
    }
  }

  submitForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    const payload: ExperiencePayload = {
      position: value.position!.trim(),
      company: value.company!.trim(),
      employmentType: value.employmentType!,
      location: value.location?.trim() || '',
      startDate: value.startDate!,
      endDate: value.isCurrent || !value.endDate
        ? null
        : value.endDate,
      isCurrent: value.isCurrent!,
      description: value.description!.trim(),
      responsibilities: (value.responsibilities ?? [])
        .map(item => item.trim())
        .filter(Boolean),
      technologies: (value.technologies || '')
        .split(',')
        .map(item => item.trim())
        .filter(Boolean),
      sortOrder: Number(value.sortOrder),
      isPublished: value.isPublished!
    };


    this.isSaving.set(true);
    this.errorMessage.set('');

    const selected = this.selectedExperience();

    const request = selected
      ? this.experienceService.updateExp(selected._id, payload)
      : this.experienceService.createExp(payload);

    request.subscribe({
      next: (response: any) => {
        this.isSaving.set(false);
        this.isModalOpen.set(false);

        this.successMessage.set(response.message);
        this.loadExperiences();
        this.selectedExperience.set(null);
      },
      error: (error) => {
        console.error('Save Experience Error:', error);
        this.isSaving.set(false);

        this.errorMessage.set(
          error.error?.message ||
          'Unable to save experience. Please try again.'
        );
      }
    });
  }

  togglePublish(experience: Experience): void {
    this.experienceService.updateExp(
      experience._id,
      { isPublished: !experience.isPublished }
    ).subscribe({
      next: (response: any) => {
        this.successMessage.set(response.message);
        this.loadExperiences();
      },
      error: (error) => {
        console.error('Toggle Publish Error:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to update publish status.'
        );
      }
    });
  }

  deleteExperience(experience: Experience): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${experience.position}" at ${experience.company}?`
    );

    if (!confirmed) return;

    this.experienceService.deleteExp(experience._id).subscribe({
      next: (response) => {
        this.successMessage.set(response.message);
        this.loadExperiences();
      },
      error: (error) => {
        console.error('Delete Experience Error:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to delete experience.'
        );
      }
    });
  }

  private formatDateForInput(date: string): string {
    return new Date(date).toISOString().split('T')[0];
  }

  clearMessages(): void {
    this.successMessage.set('');
    this.errorMessage.set('');
  }
}
