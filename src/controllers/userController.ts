import { Request, Response } from 'express'
import { User } from '../types/user'

const users: User[] = [
  {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan@example.com',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    name: 'María García',
    email: 'maria@example.com',
    createdAt: '2024-01-16T14:20:00Z'
  }
]

export const getAllUsers = (_req: Request, res: Response): void => {
  try {
    res.json({
      success: true,
      data: users,
      count: users.length
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    })
  }
}
