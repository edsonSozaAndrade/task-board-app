import { useState, useEffect } from "react"
import { useTasks } from "./hooks/useTasks"
import { CreateTaskModal } from "./components/CreateTaskModal"
import { CreateUserModal } from "./components/CreateUserModal"
import { KanbanBoard } from "./components/KanbanBoard"
import "./styles/app.css"
import { getUsers, createUser } from "./api/usersApi"
import { type User } from "./types/user"

function App() {
  const { tasks, loading, addTask, updateStatus } = useTasks()
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [users, setUsers] = useState<User[]>([])

  // Load users on mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers()
        setUsers(data)
      } catch (error) {
        console.error("Failed to load users", error)
      }
    }
    loadUsers()
  }, [])

  const handleCreateTask = async (taskData: any) => {
    try {
      await addTask(taskData)
      setIsTaskModalOpen(false)
    } catch (error) {
      console.error("Failed to create task", error)
    }
  }

  const handleCreateUser = async (data: { id: string; name: string; email: string }) => {
    try {
      const newUser = await createUser({ name: data.name, email: data.email })
      setUsers(prev => [newUser, ...prev])
      setIsUserModalOpen(false)
    } catch (error) {
      console.error("Failed to create user", error)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading tasks...</p>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Task Board</h1>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              className="btn-new-task"
              onClick={() => setIsTaskModalOpen(true)}
            >
              + New Task
            </button>

            <button
              className="btn-new-task"
              onClick={() => setIsUserModalOpen(true)}
              style={{ backgroundColor: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.25)" }}
            >
              + User
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <CreateTaskModal
          isOpen={isTaskModalOpen}
          onClose={() => setIsTaskModalOpen(false)}
          onCreate={handleCreateTask}
          users={users}
          onOpenCreateUser={() => setIsUserModalOpen(true)}
        />
        <CreateUserModal
          isOpen={isUserModalOpen}
          onClose={() => setIsUserModalOpen(false)}
          onCreate={handleCreateUser}
        />
        <KanbanBoard tasks={tasks} onChangeStatus={updateStatus} />
      </main>

      <footer className="app-footer">
        <p>© 2026 Task Board - Organize your work visually</p>
      </footer>
    </div>
  )
}

export default App
