import { type Task, type TaskStatus } from "../types/tasks"
import { TaskCard, TaskStatusLabels } from "./TaskCard"
import { TASK_STATUS } from "../constants"
import "../styles/kanban.css"

interface Props {
  tasks: Task[]
  onChangeStatus: (id: string, status: TaskStatus) => void
}

export const KanbanBoard = ({ tasks, onChangeStatus }: Props) => {
  
  const statusValues = Object.values(TASK_STATUS)

  return (
    <div className="kanban-board">
      {statusValues.map(status => {
        const columnTasks = tasks.filter(t => t.status === status)
        const statusLabel = TaskStatusLabels[status]

        return (
          <div key={status} className="kanban-column">
            <div className="column-header">
              <h3 className="column-title">{statusLabel}</h3>
              <span className="task-count">{columnTasks.length}</span>
            </div>

            <div className="column-content">
              {columnTasks.length > 0 ? (
                columnTasks.map(task => (
                  <TaskCard
                    key={task.taskId}
                    task={task}
                    onChangeStatus={onChangeStatus}
                  />
                ))
              ) : (
                <div className="empty-column">
                  <p>No tasks</p>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
