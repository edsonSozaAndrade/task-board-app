import { useState } from "react"
import { isValidEmail } from "../utils/helpers"
import "../styles/modal.css"

interface CreateUserModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (data: { id: string; name: string; email: string }) => void
}

export const CreateUserModal = ({ isOpen, onClose, onCreate }: CreateUserModalProps) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const validate = (): boolean => {
    const newErrors: { name?: string; email?: string } = {}

    if (!name.trim()) newErrors.name = "Name is required"
    if (!email.trim()) newErrors.email = "Email is required"
    else if (!isValidEmail(email)) newErrors.email = "Invalid email format"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const resetForm = () => {
    setName("")
    setEmail("")
    setErrors({})
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    onCreate({ id: "", name: name.trim(), email: email.trim() })
    resetForm()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={resetForm}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New User</h2>
          <button className="close-btn" onClick={resetForm}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="user-name">Name *</label>
            <input
              id="user-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter user's full name"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="user-email">Email *</label>
            <input
              id="user-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter user's email"
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={resetForm}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
