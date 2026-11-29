import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/contact';

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    if (this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;

    this.http.post(this.apiUrl, this.contactForm.getRawValue())
      .subscribe({
        next: () => {
          this.successMessage = 'Your message has been sent successfully!';
          this.contactForm.reset();
          this.isSubmitting = false;
        },
        error: () => {
          this.errorMessage = 'Unable to send your message. Please try again.';
          this.isSubmitting = false;
        }
      });
  }
}
