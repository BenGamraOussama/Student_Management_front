import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department } from '../models/department.model';
import { API_PATHS, DepartmentEndpoints, buildUrl } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private readonly root = API_PATHS.department;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(buildUrl(this.root, DepartmentEndpoints.getAll));
  }

  getById(id: number | string): Observable<Department> {
    return this.http.get<Department>(buildUrl(this.root, DepartmentEndpoints.getById(id)));
  }

  create(payload: Partial<Department>): Observable<Department> {
    return this.http.post<Department>(buildUrl(this.root, DepartmentEndpoints.create), payload);
  }

  update(payload: Department): Observable<Department> {
    return this.http.put<Department>(buildUrl(this.root, DepartmentEndpoints.update), payload);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(buildUrl(this.root, DepartmentEndpoints.delete(id)));
  }
}
