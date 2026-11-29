
import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminContactService, ContactMessage } from '../../../core/services/admin-contact';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './messages.html',
  styleUrl: './messages.scss'
})
export class Messages implements OnInit {
  private contactService = inject(AdminContactService);

  // messages: ContactMessage[] = [];
  messages = signal<ContactMessage[]>([]);
  selectedMessage: ContactMessage | null = null;

  loading = signal(false);
  errorMessage = '';
  successMessage = '';

  status: 'all' | 'unread' | 'read' = 'all';

  currentPage = 1;
  limit = 10;
  totalPages = 0;
  totalMessages = 0;
  unreadCount = 0;

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.loading.set(true);
    this.errorMessage = '';

    this.contactService
      .getMessages(this.currentPage, this.limit, this.status)
      .subscribe({
        next: (response : any) => {
          this.messages.set(response.data)
          this.loading.set(false);
          this.totalMessages = response.pagination.total;
          this.totalPages = response.pagination.totalPages;
          this.unreadCount = response.unreadCount;
        },
        error: (error) => {
          this.loading.set(false);
          this.errorMessage =
            error.error?.message || 'Unable to load messages.';
        }
      });
  }

  changeStatus(status: 'all' | 'unread' | 'read'): void {
    this.status = status;
    this.currentPage = 1;
    this.selectedMessage = null;
    this.loadMessages();
  }

  openMessage(message: ContactMessage): void {
    this.selectedMessage = message;

    if (!message.isRead) {
      this.markAsRead(message);
    }
  }

  markAsRead(message: ContactMessage): void {
    console.log(message);
    
    this.contactService.markAsRead(message._id).subscribe({
      next: () => {
        message.isRead = true;
        
        if (this.selectedMessage?._id === message._id) {
          this.selectedMessage = { ...message };
        }

        this.unreadCount = Math.max(0, this.unreadCount - 1);
      },
      error: () => {
        this.errorMessage = 'Unable to mark message as read.';
      }
    });
  }

  deleteMessage(message: ContactMessage): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete the message from ${message.name}?`
    );

    if (!confirmed) return;

    this.contactService.deleteMessage(message._id).subscribe({
      next: () => {
        this.successMessage = 'Message deleted successfully.';
        this.selectedMessage = null;
        this.loadMessages();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to delete message.';
      }
    });
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadMessages();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadMessages();
    }
  }

  closeMessage(): void {
    this.selectedMessage = null;
  }
}
