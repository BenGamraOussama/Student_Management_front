# Student Management System - Frontend

A modern, creative Angular application with a beautiful Material Design UI for managing students, departments, and enrollments. Built to integrate with a Spring Boot backend API.

## 🎨 Features

- **Modern Design**: Creative gradient backgrounds, dark theme with cyan/indigo accents
- **Responsive Layout**: Material Design sidenav + toolbar with mobile support
- **Complete CRUD Operations**: Full create, read, update, delete for:
  - Students (with personal details, contact info, date of birth)
  - Departments (location, head, phone)
  - Enrollments (status tracking: ACTIVE, COMPLETED, DROPPED, FAILED, WITHDRAWN)
- **Data Tables**: Sortable, paginated tables with filtering
- **Dialog Forms**: Modal forms for creating and editing records
- **Real-time Feedback**: Snackbar notifications for all operations
- **Type-Safe**: Full TypeScript support with proper interfaces

## 🏗️ Architecture

### Project Structure
```
src/app/
├── config/              # API configuration
│   └── api.config.ts   # Base URL, endpoints, builders
├── models/             # TypeScript interfaces
│   ├── student.model.ts
│   ├── department.model.ts
│   ├── enrollment.model.ts
│   └── course.model.ts
├── services/           # HTTP clients
│   ├── student.service.ts
│   ├── department.service.ts
│   └── enrollment.service.ts
├── pages/              # Feature components
│   ├── dashboard/      # Overview & stats
│   ├── students/       # Student CRUD
│   ├── departments/    # Department CRUD
│   └── enrollments/    # Enrollment CRUD
├── layout/             # Shell layout
│   └── shell.component.ts
├── material.module.ts  # Material imports
└── app.module.ts       # Root module
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Backend URL** (optional):
   Edit `src/app/config/api.config.ts` to change the backend URL:
   ```typescript
   export const API_BASE_URL = 'http://172.20.10.10:30080/student';
   ```

3. **Start Development Server**:
   ```bash
   npm start
   ```
   App will open at `http://localhost:4200`

### Build for Production
```bash
npm run build
```
Output: `dist/student_management_front/`

## 🔌 API Integration

### Configured Backend Endpoints

All endpoints are configured in `src/app/config/api.config.ts`:

**Students** (`/students`):
- `GET /getAllStudents` - List all students
- `GET /getStudent/{id}` - Get single student
- `POST /createStudent` - Create student
- `PUT /updateStudent` - Update student
- `DELETE /deleteStudent/{id}` - Delete student

**Departments** (`/Depatment`):
- `GET /getAllDepartment`
- `GET /getDepartment/{id}`
- `POST /createDepartment`
- `PUT /updateDepartment`
- `DELETE /deleteDepartment/{id}`

**Enrollments** (`/Enrollment`):
- `GET /getAllEnrollment`
- `GET /getEnrollment/{id}`
- `POST /createEnrollment`
- `PUT /updateEnrollment`
- `DELETE /deleteEnrollment/{id}`

### Data Models

**Student**
```typescript
{
  idStudent: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string; // ISO date
  address: string;
}
```

**Department**
```typescript
{
  idDepartment: number;
  name: string;
  location: string;
  phone: string;
  head: string;
}
```

**Enrollment**
```typescript
{
  idEnrollment: number;
  enrollmentDate: string; // ISO date
  grade: number | null;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED' | 'FAILED' | 'WITHDRAWN';
}
```

## 🎯 Usage

### Navigation
- Use the left sidebar to navigate between sections
- Click the hamburger menu to toggle sidebar visibility
- Each section has its own data table with search/filter

### Creating Records
1. Click the **"Add [Entity]"** button in any section
2. Fill in the form fields
3. Click **Save** to submit
4. Success notification confirms the operation

### Editing Records
1. Click the **Edit** icon in the table row
2. Modify the form fields
3. Click **Save** to update
4. Table refreshes automatically

### Deleting Records
1. Click the **Delete** icon in the table row
2. Confirm the deletion in the popup
3. Record is removed from the table

### Searching
Use the search field in each section to filter by:
- Student: first/last name, email, phone
- Department: name, location, phone
- Enrollment: status, date

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Indigo (`#6366f1`)
- **Accent**: Cyan (`#22d3ee`)
- **Dark Background**: Slate-900 (`#0f172a`)
- **Gradient Overlays**: Radial gradients for visual depth

### Components
- Material Toolbar with gradient background
- Responsive sidenav with active state indicators
- Glassmorphic cards with backdrop blur
- Data tables with Material design
- Modal dialogs for forms
- Snackbar notifications

## 🛠️ Technologies

- **Angular 19**: Framework
- **Angular Material**: UI Components
- **TypeScript**: Language
- **RxJS**: Reactive programming
- **Angular Forms**: Form handling
- **Angular Router**: Navigation

## 📦 Dependencies

```json
{
  "@angular/core": "^19.2.0",
  "@angular/material": "^19.2.0",
  "@angular/cdk": "^19.2.0",
  "@angular/animations": "^19.2.0",
  "@angular/forms": "^19.2.0",
  "@angular/router": "^19.2.0",
  "rxjs": "~7.8.0"
}
```

## 🚦 Development

### Run Tests
```bash
npm test
```

### Generate New Component
```bash
ng generate component pages/my-component
```

### Environment-Specific Config
Create `src/environments/` files for different deployments:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.production.com'
};
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔐 CORS Configuration

The application requests are configured with CORS headers. Ensure your backend allows requests from `http://localhost:4200` in development and your production URL in production.

## 📄 License

This project is part of the Student Management System.

## 🤝 Support

For issues or questions about the frontend:
1. Check the console for error messages
2. Verify the backend is running and accessible
3. Ensure the API URL in `config/api.config.ts` is correct
4. Check network requests in browser DevTools

---

**Built with Angular 19 + Angular Material**  
**Designed for modern, scalable student management**
