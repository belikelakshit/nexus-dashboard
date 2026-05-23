// ============================================================
// Nexus Dashboard - Records Service
// ============================================================

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Record } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class RecordsService {
  private readonly apiUrl = 'http://localhost:3000/api/records';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Record[]> {
    return this.http.get<ApiResponse<Record[]>>(this.apiUrl).pipe(
      map((res) => res.data ?? [])
    );
  }
}
