# 🚀 Quick Start Guide - Student Management Frontend

## Installation & Setup (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# Application opens at http://localhost:4200
```

## Backend Configuration

The app is pre-configured to connect to your Spring Boot backend at:
```
http://172.20.10.10:30080/student
```

To change this URL, edit `src/app/config/api.config.ts`:
```typescript
export const API_BASE_URL = 'http://your-backend-url:port/student';
```

## Key Features

| Section | Features |
|---------|----------|
| **Dashboard** | Overview of system statistics |
| **Students** | Manage student records (CRUD) |
| **Departments** | Manage departments (CRUD) |
| **Enrollments** | Track student enrollments with status |

## File Structure

```
src/app/
├── config/api.config.ts      ← API endpoints
├── models/*.model.ts         ← Data interfaces
├── services/*.service.ts     ← HTTP clients
├── pages/                    ← Feature pages
├── layout/shell.component    ← Main layout
└── app.module.ts             ← Module config
```

## Common Tasks

### View All Students
1. Click "Students" in sidebar
2. All students load in the table
3. Use search to filter

### Add New Student
1. Click "Add Student" button
2. Fill in form fields
3. Click Save

### Edit Student
1. Click Edit icon in table row
2. Update fields
3. Click Save

### Delete Student
1. Click Delete icon
2. Confirm deletion

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **App won't start** | Run `npm install` again, then `npm start` |
| **Backend connection error** | Check backend URL in `config/api.config.ts` |
| **Port 4200 in use** | Kill process: `lsof -i :4200` then `kill -9 <PID>` |
| **Data not showing** | Check browser console for errors (F12) |

## Building for Production

```bash
npm run build
# Output: dist/student_management_front/
```

## Available Scripts

```bash
npm start          # Start dev server
npm run build      # Build for production
npm test           # Run tests
npm run watch      # Build with watch mode
```

## Technology Stack

- **Angular 19** - Frontend framework
- **Angular Material** - UI components
- **TypeScript** - Language
- **RxJS** - Async operations

## Next Steps

1. ✅ Install dependencies
2. ✅ Start dev server
3. 🔗 Connect to your Spring Boot backend
4. 🎨 Customize colors in `src/styles.css`
5. 📱 Test on mobile devices
6. 🚀 Deploy to production

---

**Need help?** Check the detailed [README_FRONTEND.md](./README_FRONTEND.md)
