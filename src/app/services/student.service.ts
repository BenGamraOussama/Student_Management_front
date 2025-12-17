import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';
import { API_PATHS, StudentEndpoints, buildUrl } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly root = API_PATHS.student;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(buildUrl(this.root, StudentEndpoints.getAll));
  }

  getById(id: number | string): Observable<Student> {
    return this.http.get<Student>(buildUrl(this.root, StudentEndpoints.getById(id)));
  }

  create(student: Partial<Student>): Observable<Student> {
    return this.http.post<Student>(buildUrl(this.root, StudentEndpoints.create), student);
  }

  update(student: Student): Observable<Student> {
    return this.http.put<Student>(buildUrl(this.root, StudentEndpoints.update), student);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(buildUrl(this.root, StudentEndpoints.delete(id)));
  }
}
