import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tenant } from '../models/shared.model';

@Injectable({ providedIn: 'root' })
export class TenantService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5042/api/Tenant';

  getTenants(): Observable<Tenant[]> {
    return this.http.get<Tenant[]>(this.apiUrl);
  }

  // ADDED: The pure HTTP call to create a tenant
  createTenant(payload: any): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }
}