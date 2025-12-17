import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';

@Component({
  standalone: false,
  selector: 'app-department-dialog',
  templateUrl: './department-dialog.component.html',
  styleUrls: ['./department-dialog.component.css'],
})
export class DepartmentDialogComponent {
  form!: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Department | null,
    private ref: MatDialogRef<DepartmentDialogComponent>,
    private fb: FormBuilder,
    private service: DepartmentService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      idDepartment: [0],
      name: ['', Validators.required],
      location: [''],
      phone: [''],
      head: [''],
    });
    if (data) this.form.patchValue(data);
  }

  save() {
    if (this.form.invalid) return;
    const payload = this.form.value as Department;
    const req = payload.idDepartment && payload.idDepartment !== 0
      ? this.service.update(payload)
      : this.service.create({ ...payload, idDepartment: undefined as any });
    req.subscribe({
      next: () => { this.snack.open('Saved', 'Close', { duration: 2000 }); this.ref.close(true); },
      error: () => this.snack.open('Save failed', 'Close', { duration: 3000 })
    });
  }
}
