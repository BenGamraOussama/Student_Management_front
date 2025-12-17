export type Status = 'ACTIVE' | 'COMPLETED' | 'DROPPED' | 'FAILED' | 'WITHDRAWN';

export interface Enrollment {
  idEnrollment: number;
  enrollmentDate: string; // ISO string for LocalDate
  grade: number | null;
  status: Status;
  // Optionally you can link studentId/courseId/departmentId if backend provides
}
