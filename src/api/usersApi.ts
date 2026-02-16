import axios from "axios"
import { API_BASE_URL } from "../constants"
import { type User } from "../types/user"

const api = axios.create({
  baseURL: API_BASE_URL,
})

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get("/Users")
  return response.data
}

export const createUser = async (user: { name: string; email: string }): Promise<User> => {
  const response = await api.post("/Users", user)
  return response.data
}
