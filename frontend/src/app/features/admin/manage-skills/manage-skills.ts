import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Portfolio, Skill, SkillPayload } from '../../../core/services/portfolio';
import { DatePipe } from '@angular/common';
type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Tools';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-manage-skills',
  styleUrl: './manage-skills.scss',
  templateUrl: './manage-skills.html',
})

export class ManageSkills {
private fb = inject(FormBuilder);
  private skillService = inject(Portfolio);

  skills = signal<Skill[]>([]);
  isLoading = signal(true);
  isSaving = signal(false);

  showModal = signal(false);
  selectedSkill = signal<Skill | null>(null);

  searchTerm = signal('');
  selectedCategory = signal('All');
  selectedStatus = signal('All');

  errorMessage = signal('');
  successMessage = signal('');

  categories: SkillCategory[] = [
    'Frontend',
    'Backend',
    'Database',
    'Tools'
  ];

  skillForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    category: ['Frontend' as SkillCategory, Validators.required],
    level: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
    sortOrder: [0, [Validators.required, Validators.min(0)]],
    isPublished: [true]
  });

  filteredSkills = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
    const status = this.selectedStatus();

    return this.skills().filter(skill => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search);

      const matchesCategory =
        category === 'All' || skill.category === category;

      const matchesStatus =
        status === 'All' ||
        (status === 'Published' && skill.isPublished) ||
        (status === 'Draft' && !skill.isPublished);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  });

  publishedCount = computed(
    () => this.skills().filter(skill => skill.isPublished).length
  );

  draftCount = computed(
    () => this.skills().filter(skill => !skill.isPublished).length
  );

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.skillService.getSkills().subscribe({
      next: response => {
        this.skills.set(response.data ?? []);
        this.isLoading.set(false);
      },
      error: error => {
        console.error('Failed to load skills:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to load skills.'
        );
        this.isLoading.set(false);
      }
    });
  }

  openAddModal(): void {
    this.selectedSkill.set(null);

    this.skillForm.reset({
      name: '',
      category: 'Frontend',
      level: 70,
      sortOrder: 0,
      isPublished: true
    });

    this.clearMessages();
    this.showModal.set(true);
  }

  openEditModal(skill: Skill): void {
    this.selectedSkill.set(skill);

    this.skillForm.reset({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      sortOrder: skill.sortOrder,
      isPublished: skill.isPublished
    });

    this.clearMessages();
    this.showModal.set(true);
  }

  closeModal(): void {
    if (this.isSaving()) return;

    this.showModal.set(false);
    this.selectedSkill.set(null);
  }

  saveSkill(): void {
    if (this.skillForm.invalid || this.isSaving()) {
      this.skillForm.markAllAsTouched();
      return;
    }

    const payload: SkillPayload = this.skillForm.getRawValue();
    const currentSkill = this.selectedSkill();

    this.isSaving.set(true);
    this.clearMessages();

    const request = currentSkill
      ? this.skillService.updateSkill(currentSkill._id, payload)
      : this.skillService.createSkill(payload);

    request.subscribe({
      next: response => {
        this.successMessage.set(response.message);
        this.isSaving.set(false);
        this.showModal.set(false);
        this.selectedSkill.set(null);
        this.loadSkills();
      },
      error: error => {
        console.error('Failed to save skill:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to save skill.'
        );
        this.isSaving.set(false);
      }
    });
  }

  deleteSkill(skill: Skill): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${skill.name}"?`
    );

    if (!confirmed) return;

    this.skillService.deleteSkill(skill._id).subscribe({
      next: response => {
        this.successMessage.set(response.message);
        this.skills.update(items =>
          items.filter(item => item._id !== skill._id)
        );
      },
      error: error => {
        console.error('Failed to delete skill:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to delete skill.'
        );
      }
    });
  }

  togglePublish(skill: Skill): void {
    const payload: SkillPayload = {
      name: skill.name,
      category: skill.category,
      level: skill.level,
      sortOrder: skill.sortOrder,
      isPublished: !skill.isPublished
    };

    this.skillService.updateSkill(skill._id, payload).subscribe({
      next: response => {
        this.skills.update(items =>
          items.map(item =>
            item._id === skill._id ? response.data : item
          )
        );

        this.successMessage.set(
          response.message
        );
      },
      error: error => {
        console.error('Failed to update skill status:', error);
        this.errorMessage.set(
          error.error?.message || 'Unable to update skill status.'
        );
      }
    });
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  updateCategory(value: string): void {
    this.selectedCategory.set(value);
  }

  updateStatus(value: string): void {
    this.selectedStatus.set(value);
  }

  private clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }
}

