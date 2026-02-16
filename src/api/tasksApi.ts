import axios from "axios"
import { type Task, type TaskStatus, type CreateTaskPayload } from "../types/tasks"
import { API_BASE_URL } from "../constants"

const api = axios.create({
  baseURL: API_BASE_URL,
})

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get("/Tasks")
  return response.data
}

export const createTask = async (taskData: CreateTaskPayload): Promise<Task> => {
  const response = await api.post("/Tasks", {
    title: taskData.title,
    description: taskData.description,
    dueDate: taskData.dueDate,
    taskPriority: taskData.taskPriority,
    status: taskData.status,
    creatorUserId: taskData.creatorUserId,
    assignedUserId: taskData.assignedUserId || "",
  })
  return response.data
}

export const changeTaskStatus = async (
  taskId: string,
  newStatus: TaskStatus
): Promise<Task> => {
  const response = await api.put(`/Tasks/${taskId}/status`, {
    taskId,
    newStatus
  })
  return response.data
}