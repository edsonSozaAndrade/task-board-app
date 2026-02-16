export const TASK_STATUS = {
  NOT_STARTED: 1,
  IN_PROGRESS: 2,
  COMPLETED: 3,
  ON_HOLD: 4,
  CANCELLED: 5
} as const


export const STATUS_LABELS: Record<number, string> = {
  1: "Not Started",
  2: "In Progress",
  3: "Completed",
  4: "On Hold",
  5: "Cancelled"
}

export const PRIORITY_LEVELS = [
  { value: 1, label: "Low" },
  { value: 2, label: "Medium" },
  { value: 3, label: "High" },
  { value: 4, label: "Critical" }
]

export const PRIORITY_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: "Low", color: "#27ae60" },
  2: { label: "Medium", color: "#f39c12" },
  3: { label: "High", color: "#e74c3c" },
  4: { label: "Critical", color: "#c0392b" }
}

export const STATUS_COLORS: Record<number, string> = {
  1: "#95a5a6",
  2: "#3498db",
  3: "#27ae60",
  4: "#f39c12",
  5: "#e74c3c"
}

export const API_BASE_URL = "https://localhost:7270/api"

export const DEFAULT_CREATOR_ID = "3fa85f64-5717-4562-b3fc-2c963f66afa6"
export const DEFAULT_CREATOR_NAME = "Current User"

export const DEFAULT_DUE_DATE_OFFSET_DAYS = 7
