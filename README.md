# Task Board Application

A simple and clean **Kanban task management app** built with React, TypeScript, and Vite.

## 🚀 Quick Start - Installation Steps

### Prerequisites
```bash
# Make sure you have Node.js v16+ installed
node --version
npm --version
```

### Installation
```bash
# 1. Install dependencies
npm install

# 2. (IMPORTANT) Configure API URL
# Open: src/constants/index.ts
# Change: API_BASE_URL to your backend URL

# 3. Start development server
npm run dev

# The app will be available at: http://localhost:5173
```

### Change API URL
Edit `src/constants/index.ts`:

```typescript
// Change this line to your backend URL:
export const API_BASE_URL = "https://localhost:7270/api"

// Examples:
// export const API_BASE_URL = "http://localhost:5000/api"      // Local
// export const API_BASE_URL = "https://api.yourdomain.com/api" // Production
```

### Build for Production
```bash
npm run build    # Creates optimized build
npm run preview  # Test production build locally
```

---

## 📁 Project Structure

```
src/
├── api/                    # API calls to backend
│   ├── tasksApi.ts
│   └── usersApi.ts
├── components/             # React components
│   ├── KanbanBoard.tsx
│   ├── TaskCard.tsx
│   ├── CreateTaskModal.tsx
│   └── CreateUserModal.tsx
├── hooks/                  # Custom React hooks
│   └── useTasks.ts
├── constants/              # Centralized configuration
│   └── index.ts            # Colors, labels, API URL
├── utils/                  # Helper functions
│   └── helpers.ts          # Date, validation utilities
├── types/                  # TypeScript types
│   └── tasks.ts
├── styles/                 # CSS files
├── App.tsx                 # Main component
└── main.tsx                # Entry point
```

---

## ✨ Features

✅ Create, read and update tasks  
✅ Change task status with dropdown  
✅ Create and assign users to tasks  
✅ Visual Kanban board (5 columns)  
✅ Overdue task indicators  
✅ Priority levels with color coding  
✅ Task search by user assignment  

---

## 🔮 What's Left Out / Future Improvements

| Feature | Status | Why Not Included |
|---------|--------|------------------|
| **User Authentication** | ❌ | Needs backend auth system |
| **Edit Tasks** | ❌ | Only status change available |
| **Delete Tasks** | ❌ | Could add with confirmation dialog |
| **Task Search/Filter** | ❌ | Would improve user experience |
| **Drag & Drop** | ❌ | Nice to have but not essential |
| **Real-time Updates** | ❌ | Requires WebSocket connection |
| **Toast Notifications** | ❌ | Would improve feedback |
| **Mobile Layout** | ❌ | Minimal responsive design |
| **Undo/Redo** | ❌ | Complex state management |
| **Task Attachments** | ❌ | Would need file storage |

---

## 🔌 Backend API Requirements

Your backend must provide these endpoints:

### Tasks
```
GET    /api/Tasks              → List all tasks
POST   /api/Tasks              → Create new task
PUT    /api/Tasks/:id/status   → Update task status
```

### Users
```
GET    /api/Users              → List all users
POST   /api/Users              → Create new user
```

---

## 📋 Code Quality

- ✅ TypeScript for type safety
- ✅ Clean component structure
- ✅ Centralized constants and configuration
- ✅ Reusable helper functions
- ✅ Custom hooks for logic
- ✅ No external UI libraries (pure CSS)

---

## 🛠️ Available Commands

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run preview   # Preview production build
npm run lint      # Check code quality
```

---

## 📝 Notes

- The app uses a hardcoded user ID for task creator (change in `src/constants/index.ts`)
- No authentication system - set up your own
- Errors are logged to browser console (F12)
- All code is in English for consistency