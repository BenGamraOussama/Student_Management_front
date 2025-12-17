import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Enrollment, Status } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  standalone: false,
  selector: 'app-enrollment-dialog',
  templateUrl: './enrollment-dialog.component.html',
  styleUrls: ['./enrollment-dialog.component.css'],
})
export class EnrollmentDialogComponent {
  statuses: Status[] = ['ACTIVE','COMPLETED','DROPPED','FAILED','WITHDRAWN'];
  form!: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Enrollment | null,
    private ref: MatDialogRef<EnrollmentDialogComponent>,
    private fb: FormBuilder,
    private service: EnrollmentService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      idEnrollment: [0],
      enrollmentDate: ['', Validators.required],
      grade: [null],
      status: ['ACTIVE', Validators.required],
    });
    if (data) {
      const patchData = { ...data, grade: data.grade || null };
      this.form.patchValue(patchData);
    }
  }

  save() {
    if (this.form.invalid) return;
    const payload = this.form.value as Enrollment;
    const req = payload.idEnrollment && payload.idEnrollment !== 0
      ? this.service.update(payload)
      : this.service.create({ ...payload, idEnrollment: undefined as any });
    req.subscribe({
      next: () => { this.snack.open('Saved', 'Close', { duration: 2000 }); this.ref.close(true); },
      error: () => this.snack.open('Save failed', 'Close', { duration: 3000 })
    });
  }
}
