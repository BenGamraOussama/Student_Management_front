import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';
import { DepartmentDialogComponent } from './department-dialog.component';

@Component({
  standalone: false,
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css'],
})
export class DepartmentsComponent implements OnInit {
  displayedColumns = ['idDepartment', 'name', 'location', 'phone', 'head', 'actions'];
  dataSource = new MatTableDataSource<Department>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: DepartmentService,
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
        this.snack.open('Failed to load departments', 'Close', { duration: 3000 });
      }
    });
  }

  applyFilter(evt: Event) {
    const value = (evt.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  add() {
    const ref = this.dialog.open(DepartmentDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((res) => res && this.load());
  }

  edit(row: Department) {
    const ref = this.dialog.open(DepartmentDialogComponent, { width: '520px', data: row });
    ref.afterClosed().subscribe((res) => res && this.load());
  }

  remove(row: Department) {
    if (!confirm(`Delete department ${row.name}?`)) return;
    this.service.delete(row.idDepartment).subscribe({
      next: () => { this.snack.open('Department deleted', 'Close', { duration: 2000 }); this.load(); },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 }),
    });
  }
}
