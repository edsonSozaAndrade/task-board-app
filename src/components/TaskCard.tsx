import { type Task, type TaskStatus } from "../types/tasks"
import { STATUS_LABELS, STATUS_COLORS, PRIORITY_LABELS } from "../constants"
import { formatDate, isDatePast } from "../utils/helpers"
import "../styles/taskCard.css"

interface Props {
  task: Task
  onChangeStatus: (id: string, status: TaskStatus) => void
}

export const TaskCard = ({ task, onChangeStatus }: Props) => {
  const priorityInfo = PRIORITY_LABELS[task.taskPriority] || PRIORITY_LABELS[1]
  const isOverdue = isDatePast(task.dueDate) && task.status !== 3 // 3 = COMPLETED
  const formattedDate = formatDate(task.dueDate)

  return (
    <div className="task-card" style={{ borderTop: `4px solid ${STATUS_COLORS[task.status]}` }}>
      <div className="task-card-header">
        <h4 className="task-title">{task.title}</h4>
        <span className="task-priority" style={{ backgroundColor: priorityInfo.color }}>
          {priorityInfo.label}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <div className="meta-item">
          <span className="meta-label">Assigned:</span>
          <span className="meta-value">{task.assignedUserName || "Unassigned"}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Due:</span>
          <span className={`meta-value ${isOverdue ? "overdue" : ""}`}>
            {formattedDate}
          </span>
        </div>
      </div>

      <div className="task-footer">
        <select
          className="status-select"
          value={task.status}
          onChange={e => onChangeStatus(task.taskId, Number(e.target.value) as TaskStatus)}
          style={{ borderColor: STATUS_COLORS[task.status] }}
        >
          {Object.entries(STATUS_LABELS).map(([statusValue, label]) => (
            <option key={statusValue} value={statusValue}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export { STATUS_LABELS as TaskStatusLabels }
