export interface User {
  id: number
  name: string
  email: string
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  count?: number
}

export interface HealthResponse {
  status: string
  timestamp: string
  uptime: number
}
