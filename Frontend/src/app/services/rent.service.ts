import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateRentPayload, Rent, RentFilter } from '../models/rent.model';

@Injectable({
  providedIn: 'root'
})
export class RentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5042/api/Rent'; // Change 5000 to your actual API port!

  getRents(filter: RentFilter): Observable<Rent[]> {
    // We must dynamically build the Query Params just like Swagger did
    let params = new HttpParams();

    if (filter.searchTerm) {
      params = params.set('searchTerm', filter.searchTerm);
    }
    if (filter.isPaid !== undefined && filter.isPaid !== null) {
      params = params.set('isPaid', filter.isPaid);
    }
    if (filter.fromDate) {
      params = params.set('fromDate', filter.fromDate);
    }
    if (filter.toDate) {
      params = params.set('toDate', filter.toDate);
    }

    // Sends: GET http://localhost:5000/api/Rent?searchTerm=xxx&isPaid=xxx
    return this.http.get<Rent[]>(this.apiUrl, { params });
  }

  createRent(payload: CreateRentPayload): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }
}