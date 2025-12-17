import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Enrollment, Status } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';
import { EnrollmentDialogComponent } from './enrollment-dialog.component';

@Component({
  standalone: false,
  selector: 'app-enrollments',
  templateUrl: './enrollments.component.html',
  styleUrls: ['./enrollments.component.css'],
})
export class EnrollmentsComponent implements OnInit {
  displayedColumns = ['idEnrollment', 'enrollmentDate', 'grade', 'status', 'actions'];
  dataSource = new MatTableDataSource<Enrollment>([]);
  loading = false;
  statuses: Status[] = ['ACTIVE','COMPLETED','DROPPED','FAILED','WITHDRAWN'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: EnrollmentService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (rows) => {
        this.dataSource = new MatTableDataSource(rows);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.loading = false;
      },
      error: () => { this.loading = false; this.snack.open('Failed to load enrollments', 'Close', { duration: 3000 }); }
    });
  }

  add() {
    const ref = this.dialog.open(EnrollmentDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((res) => res && this.load());
  }

  edit(row: Enrollment) {
    const ref = this.dialog.open(EnrollmentDialogComponent, { width: '520px', data: row });
    ref.afterClosed().subscribe((res) => res && this.load());
  }

  remove(row: Enrollment) {
    if (!confirm(`Delete enrollment ${row.idEnrollment}?`)) return;
    this.service.delete(row.idEnrollment).subscribe({
      next: () => { this.snack.open('Enrollment deleted', 'Close', { duration: 2000 }); this.load(); },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 }),
    });
  }

  applyFilter(evt: Event) {
    const value = (evt.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }
}
