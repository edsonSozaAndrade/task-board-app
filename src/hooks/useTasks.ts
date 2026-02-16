import { useEffect, useState } from "react"
import { type Task, type TaskStatus, type CreateTaskPayload } from "../types/tasks"
import { getTasks, createTask, changeTaskStatus } from "../api/tasksApi"

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)

  // Load all tasks on mount
  const loadTasks = async () => {
    try {
      setLoading(true)
      const data = await getTasks()
      setTasks(data)
    } catch (error) {
      console.error("Failed to load tasks", error)
    } finally {
      setLoading(false)
    }
  }

  // Add a new task
  const addTask = async (taskData: CreateTaskPayload) => {
    try {
      const newTask = await createTask(taskData)
      setTasks(prev => [...prev, newTask])
    } catch (error) {
      console.error("Failed to create task", error)
      throw error
    }
  }

  // Update task status
  const updateStatus = async (taskId: string, status: TaskStatus) => {
    try {
      const updated = await changeTaskStatus(taskId, status)
      setTasks(prev =>
        prev.map(task => (task.taskId === taskId ? updated : task))
      )
    } catch (error) {
      console.error("Failed to update task status", error)
      throw error
    }
  }

  // Load tasks when component mounts
  useEffect(() => {
    loadTasks()
  }, [])

  return {
    tasks,
    loading,
    addTask,
    updateStatus
  }
}
