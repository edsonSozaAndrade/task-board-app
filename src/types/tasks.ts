import { TASK_STATUS } from "../constants"

export type TaskStatus = typeof TASK_STATUS[keyof typeof TASK_STATUS]

export interface Task {
  taskId: string
  title: string
  description: string
  createdAt: string
  dueDate: string
  completedAt: string | null
  taskPriority: number
  status: TaskStatus
  creatorUserId: string
  creatorUserName: string | null
  assignedUserId: string
  assignedUserName: string | null
}

export type CreateTaskPayload = Omit<Task, "taskId" | "createdAt" | "completedAt">