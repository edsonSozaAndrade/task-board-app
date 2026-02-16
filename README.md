# Task Board Application

A simple and clean **Kanban task management app** built with React, TypeScript, and Vite.

## 🚀 Quick Start - Installation Steps

### Change API URL
Edit `src/constants/index.ts`:

```typescript
// Change this line to your backend URL:
export const API_BASE_URL = "https://localhost:7270/api"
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
| **Task Attachments** | ❌ | Would need file storage |

---

## 🔌 Backend API Requirements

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
