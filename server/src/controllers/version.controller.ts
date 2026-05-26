import { Request, Response } from 'express'
import { prisma } from '../config/db'


export async function createVersion(
  req: Request,
  res: Response
) {
  try {
    const documentId =
      req.params.documentId as string

    const { content } = req.body

    const userId = req.userId as string

    const version =
      await prisma.version.create({
        data: {
          documentId,

          userId,

          content,
        },
      })

    res.status(201).json(version)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to create version',
    })
  }
}

export async function getVersions(
  req: Request,
  res: Response
) {
  try {
    const documentId =
      req.params.documentId as string

    const versions =
      await prisma.version.findMany(
        {
          where: {
            documentId,
          },

          include: {
            user: true,
          },

          orderBy: {
            createdAt: 'desc',
          },
        }
      )

    res.json(versions)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to fetch versions',
    })
  }
}

export async function restoreVersion(
  req: Request,
  res: Response
) {
  try {
    const versionId  = req.params.versionId as string

    const version =
      await prisma.version.findUnique(
        {
          where: {
            id: versionId,
          },
        }
      )

    if (!version) {
      return res
        .status(404)
        .json({
          message:
            'Version not found',
        })
    }

    const updatedDocument =
      await prisma.document.update({
        where: {
          id: version.documentId,
        },

        data: {
          content:
            version.content,
        },
      })

    res.json(updatedDocument)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message:
        'Failed to restore version',
    })
  }
}