import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { StudentDialogComponent } from './student-dialog.component';

@Component({
  standalone: false,
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css'],
})
export class StudentsComponent implements OnInit {
  displayedColumns = ['idStudent', 'firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'address', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: StudentService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (rows) => {
        this.dataSource = new MatTableDataSource(rows);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Failed to load students', 'Close', { duration: 3000 });
      }
    });
  }

  applyFilter(evt: Event) {
    const value = (evt.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  add() {
    const ref = this.dialog.open(StudentDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((res) => {
      if (res) this.load();
    });
  }

  edit(row: Student) {
    const ref = this.dialog.open(StudentDialogComponent, { width: '520px', data: row });
    ref.afterClosed().subscribe((res) => {
      if (res) this.load();
    });
  }

  remove(row: Student) {
    if (!confirm(`Delete ${row.firstName} ${row.lastName}?`)) return;
    this.service.delete(row.idStudent).subscribe({
      next: () => {
        this.snack.open('Student deleted', 'Close', { duration: 2000 });
        this.load();
      },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 }),
    });
  }
}
