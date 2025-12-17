import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { DepartmentService } from '../../services/department.service';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: false,
})
export class DashboardComponent implements OnInit {
  studentCount = 0;
  departmentCount = 0;
  enrollmentCount = 0;
  activeEnrollments = 0;
  loading = true;
  loadedItems = 0;
  totalItems = 3;

  constructor(
    private studentService: StudentService,
    private departmentService: DepartmentService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.loading = true;
    this.loadedItems = 0;
    
    // Load students
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.studentCount = data ? data.length : 0;
        this.loadedItems++;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading students:', err);
        this.studentCount = 0;
        this.loadedItems++;
        this.checkLoadingComplete();
      }
    });

    // Load departments
    this.departmentService.getAll().subscribe({
      next: (data) => {
        this.departmentCount = data ? data.length : 0;
        this.loadedItems++;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading departments:', err);
        this.departmentCount = 0;
        this.loadedItems++;
        this.checkLoadingComplete();
      }
    });

    // Load enrollments
    this.enrollmentService.getAll().subscribe({
      next: (data) => {
        if (data && Array.isArray(data)) {
          this.enrollmentCount = data.length;
          this.activeEnrollments = data.filter(e => e.status === 'ACTIVE').length;
        } else {
          this.enrollmentCount = 0;
          this.activeEnrollments = 0;
        }
        this.loadedItems++;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading enrollments:', err);
        this.enrollmentCount = 0;
        this.activeEnrollments = 0;
        this.loadedItems++;
        this.checkLoadingComplete();
      }
    });
  }

  private checkLoadingComplete(): void {
    if (this.loadedItems >= this.totalItems) {
      this.loading = false;
    }
  }
}
