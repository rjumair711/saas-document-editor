import { Request, Response } from 'express'
import { prisma } from '../config/db'

export async function createDocument(
    req: Request,
    res: Response
) {
    try {
        const { title, content } = req.body

        const document = await prisma.document.create({
            data: {
                title,
                content,
                ownerId: req.userId!,
            },
        })

        res.status(201).json(document)
    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Failed to create document',
        })
    }
}

export async function getDocuments(
    req: Request,
    res: Response
) {
    try {
        const documents = await prisma.document.findMany({
            where: {
                ownerId: req.userId,
            },
            orderBy: {
                updatedAt: 'desc',
            },
        })

        res.json(documents)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch documents',
        })
    }
}

export async function getDocumentById(
    req: Request,
    res: Response
) {
    try {
        const id = req.params.id as string 

        const document = await prisma.document.findUnique({
            where: {
                id,
            },
        })

        if (!document) {
            return res.status(404).json({
                message: 'Document not found',
            })
        }

        res.json(document)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch document',
        })
    }
}

export async function updateDocument(
    req: Request,
    res: Response
) {
    try {
        const id = req.params.id as string
        const { title, content } = req.body

        const document = await prisma.document.update({
            where: {
                id,
            },
            data: {
                title,
                content,
                editCount: {
                    increment: 1,
                },
            },
        })

        res.json(document)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to update document',
        })
    }
}


export async function deleteDocument(
  req: Request,
  res: Response
) {
  try {
    const documentId =
      req.params.id as string

    await prisma.document.delete({
      where: {
        id: documentId,
      },
    })

    console.log('DELETE API HIT')

    res.json({
      message:
        'Document deleted successfully',
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to delete document',
    })
  }
}