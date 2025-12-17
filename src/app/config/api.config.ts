export const API_BASE_URL = '/student';

// Backend root paths (keep exactly as backend exposes)
export const API_PATHS = {
  department: '/Depatment', // note: path spelling per backend
  enrollment: '/Enrollment',
  student: '/students',
} as const;

export const ENDPOINTS = {
  getAll: '/getAll',
  getById: '/get',
  create: '/create',
  update: '/update',
  delete: '/delete',
} as const;

// Concrete endpoints according to provided backend naming
export const DepartmentEndpoints = {
  getAll: '/getAllDepartment',
  getById: (id: number | string) => `/getDepartment/${id}`,
  create: '/createDepartment',
  update: '/updateDepartment',
  delete: (id: number | string) => `/deleteDepartment/${id}`,
};

export const EnrollmentEndpoints = {
  getAll: '/getAllEnrollment',
  getById: (id: number | string) => `/getEnrollment/${id}`,
  create: '/createEnrollment',
  update: '/updateEnrollment',
  delete: (id: number | string) => `/deleteEnrollment/${id}`,
};

export const StudentEndpoints = {
  getAll: '/getAllStudents',
  getById: (id: number | string) => `/getStudent/${id}`,
  create: '/createStudent',
  update: '/updateStudent',
  delete: (id: number | string) => `/deleteStudent/${id}`,
};

export function buildUrl(root: string, path: string) {
  return `${API_BASE_URL}${root}${path}`;
}
