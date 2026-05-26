import { Request, Response } from 'express'

import { prisma } from '../config/db'

export async function addCollaborator(
  req: Request,
  res: Response
) {
  try {
    const documentId =
      req.params.documentId as string

    const {
      email,
      permission,
    } = req.body

    const user =
      await prisma.user.findUnique({
        where: { email },
      })

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    const collaborator =
      await prisma.documentCollaborator.create(
        {
          data: {
            documentId,
            userId: user.id,
            permission,
          },
        }
      )

    res.status(201).json(
      collaborator
    )
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to add collaborator',
    })
  }
}

export async function getCollaborators(
  req: Request,
  res: Response
) {
  try {
    const documentId =
      req.params.documentId as string

    const collaborators =
      await prisma.documentCollaborator.findMany(
        {
          where: {
            documentId,
          },

          include: {
            user: true,
          },
        }
      )

    res.json(collaborators)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to fetch collaborators',
    })
  }
}