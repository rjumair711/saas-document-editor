import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import { prisma } from '../config/db'
import { generateToken } from '../utils/jwt'

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password } = req.body

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists',
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    const token = generateToken(user.id)

    res.status(201).json({
      token,
      user,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Registration failed',
    })
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user || !user.password) {
      return res.status(401).json({
        message: 'Invalid credentials',
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid credentials',
      })
    }

    const token = generateToken(user.id)

    res.json({
      token,
      user,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Login failed',
    })
  }
}


export async function getCurrentUser(
  req: Request,
  res: Response
) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.userId,
      },
    })

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch user',
    })
  }
}