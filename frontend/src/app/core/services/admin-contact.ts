
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { Environment } from '../environments/environment';

export interface ContactMessage {
    _id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

export interface MessagesResponse {
    success: boolean;
    data: ContactMessage[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
    unreadCount: number;
}

@Injectable({
    providedIn: 'root'
})
export class AdminContactService {
    private http = inject(HttpClient);
    private authService = inject(AuthService);
    private apiUrl = Environment.BASE_URL + '/api/admin/contacts';

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            Authorization: `Bearer ${this.authService.getToken()}`
        });
    }

    getMessages(
        page = 1,
        limit = 10,
        status = 'all'
    ): Observable<MessagesResponse> {
        let params = new HttpParams()
            .set('page', page)
            .set('limit', limit);

        if (status !== 'all') {
            params = params.set('status', status);
        }

        return this.http.get<MessagesResponse>(this.apiUrl, {
            headers: this.getHeaders(),
            params
        });
    }

    markAsRead(id: string): Observable<any> {
        return this.http.patch(
            `${this.apiUrl}/${id}/read`,
            {},
            { headers: this.getHeaders() }
        );
    }

    deleteMessage(id: string): Observable<any> {
        return this.http.delete(
            `${this.apiUrl}/${id}`,
            { headers: this.getHeaders() }
        );
    }
}
