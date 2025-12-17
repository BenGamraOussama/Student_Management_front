import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ShellComponent } from './layout/shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { StudentsComponent } from './pages/students/students.component';
import { StudentDialogComponent } from './pages/students/student-dialog.component';
import { DepartmentsComponent } from './pages/departments/departments.component';
import { DepartmentDialogComponent } from './pages/departments/department-dialog.component';
import { EnrollmentsComponent } from './pages/enrollments/enrollments.component';
import { EnrollmentDialogComponent } from './pages/enrollments/enrollment-dialog.component';
import { MaterialModule } from './material.module';

@NgModule({
  declarations: [
    AppComponent,
    ShellComponent,
    DashboardComponent,
    StudentsComponent,
    StudentDialogComponent,
    DepartmentsComponent,
    DepartmentDialogComponent,
    EnrollmentsComponent,
    EnrollmentDialogComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MaterialModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
