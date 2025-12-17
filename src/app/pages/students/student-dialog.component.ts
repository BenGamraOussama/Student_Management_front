import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  standalone: false,
  selector: 'app-student-dialog',
  templateUrl: './student-dialog.component.html',
  styleUrls: ['./student-dialog.component.css'],
})
export class StudentDialogComponent {
  form!: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Student | null,
    private ref: MatDialogRef<StudentDialogComponent>,
    private fb: FormBuilder,
    private service: StudentService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      idStudent: [0],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      address: ['', Validators.required],
    });
    if (data) {
      this.form.patchValue(data);
    }
  }

  save() {
    if (this.form.invalid) return;
    const payload = this.form.value as Student;
    const req = payload.idStudent && payload.idStudent !== 0
      ? this.service.update(payload)
      : this.service.create({ ...payload, idStudent: undefined as any });
    req.subscribe({
      next: () => {
        this.snack.open('Saved successfully', 'Close', { duration: 2000 });
        this.ref.close(true);
      },
      error: () => this.snack.open('Save failed', 'Close', { duration: 3000 })
    });
  }
}
