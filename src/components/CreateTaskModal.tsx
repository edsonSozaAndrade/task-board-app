import { useState } from "react"
import { type CreateTaskPayload, type TaskStatus } from "../types/tasks"
import { TASK_STATUS, PRIORITY_LEVELS, DEFAULT_CREATOR_ID, DEFAULT_CREATOR_NAME } from "../constants"
import { getDefaultDueDate } from "../utils/helpers"
import "../styles/modal.css"

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (data: CreateTaskPayload) => void
  users?: { id: string; name: string; email: string }[]
  onOpenCreateUser?: () => void
}

const getInitialFormData = () => ({
  title: "",
  description: "",
  dueDate: getDefaultDueDate(),
  taskPriority: 1,
  status: TASK_STATUS.NOT_STARTED as TaskStatus,
  creatorUserId: DEFAULT_CREATOR_ID,
  creatorUserName: DEFAULT_CREATOR_NAME,
  assignedUserId: "",
  assignedUserName: ""
})

export const CreateTaskModal = ({ isOpen, onClose, onCreate, users = [], onOpenCreateUser }: CreateTaskModalProps) => {
  const [formData, setFormData] = useState(getInitialFormData())
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [filterText, setFilterText] = useState("")

  const resetForm = () => {
    setFormData(getInitialFormData())
    setErrors({})
    setFilterText("")
    onClose()
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) newErrors.title = "Title is required"
    if (!formData.description.trim()) newErrors.description = "Description is required"
    if (!formData.dueDate) newErrors.dueDate = "Due date is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: (name === "taskPriority" || name === "status") ? parseInt(value) : value
    }))

    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }
  }

  const handleUserSelect = (userId: string) => {
    const user = users.find(u => u.id === userId)
    setFormData(prev => ({
      ...prev,
      assignedUserId: userId,
      assignedUserName: user?.name ?? ""
    }))
  }

  const handleClearUser = () => {
    setFilterText("")
    setFormData(prev => ({
      ...prev,
      assignedUserId: "",
      assignedUserName: ""
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onCreate(formData)
      resetForm()
    }
  }

  if (!isOpen) return null

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(filterText.toLowerCase())
  )

  return (
    <div className="modal-overlay" onClick={resetForm}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="close-btn" onClick={resetForm}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Title field */}
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter task title"
              className={errors.title ? "input-error" : ""}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          {/* Description field */}
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the task in detail"
              rows={4}
              className={errors.description ? "input-error" : ""}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          {/* Due date and Priority */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate">Due Date *</label>
              <input
                id="dueDate"
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleInputChange}
                className={errors.dueDate ? "input-error" : ""}
              />
              {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="taskPriority">Priority</label>
              <select
                id="taskPriority"
                name="taskPriority"
                value={formData.taskPriority}
                onChange={handleInputChange}
              >
                {PRIORITY_LEVELS.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status and User assignment */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value={TASK_STATUS.NOT_STARTED}>Not Started</option>
                <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
                <option value={TASK_STATUS.ON_HOLD}>On Hold</option>
                <option value={TASK_STATUS.COMPLETED}>Completed</option>
                <option value={TASK_STATUS.CANCELLED}>Cancelled</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="user-filter">Assign to (search)</label>
              <input
                id="user-filter"
                placeholder="Search users by name..."
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
                style={{ marginBottom: 8 }}
              />

              <select
                id="assignedUser"
                value={formData.assignedUserId}
                onChange={e => handleUserSelect(e.target.value)}
              >
                <option value="">-- Select user --</option>
                {filteredUsers.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} — {u.email}
                  </option>
                ))}
              </select>

              <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                <button type="button" className="btn-cancel" onClick={handleClearUser}>
                  Clear
                </button>
                <button type="button" className="btn-submit" onClick={() => onOpenCreateUser?.()}>
                  + New User
                </button>
              </div>
            </div>
          </div>

          {/* Form actions */}
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={resetForm}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
