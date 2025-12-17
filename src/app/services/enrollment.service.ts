import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';
import { API_PATHS, EnrollmentEndpoints, buildUrl } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly root = API_PATHS.enrollment;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(buildUrl(this.root, EnrollmentEndpoints.getAll));
  }

  getById(id: number | string): Observable<Enrollment> {
    return this.http.get<Enrollment>(buildUrl(this.root, EnrollmentEndpoints.getById(id)));
  }

  create(payload: Partial<Enrollment>): Observable<Enrollment> {
    return this.http.post<Enrollment>(buildUrl(this.root, EnrollmentEndpoints.create), payload);
  }

  update(payload: Enrollment): Observable<Enrollment> {
    return this.http.put<Enrollment>(buildUrl(this.root, EnrollmentEndpoints.update), payload);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(buildUrl(this.root, EnrollmentEndpoints.delete(id)));
  }
}
