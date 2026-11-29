import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Environment } from '../environments/environment';

@Service()
export class Portfolio {
  private http = inject(HttpClient);

  private apiUrl = Environment.BASE_URL;

}
// /api/admin/contacts