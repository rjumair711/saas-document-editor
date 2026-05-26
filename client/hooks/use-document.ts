'use client'

import { useState, useCallback } from 'react'

import type { Document } from '@/lib/types'

import {
  getDocuments,
  getDocument,
  createDocument,
  updateDocument,
  deleteDocument,
} from '@/lib/api/documents'

export function useDocument() {
  const [document, setDocument] =
    useState<Document | null>(null)

  const [documents, setDocuments] =
    useState<Document[]>([])

  const [isLoading, setIsLoading] =
    useState(false)

  // Fetch all documents
  const getAllDocuments =
    useCallback(async () => {
      try {
        setIsLoading(true)

        const data = await getDocuments()

        const formattedDocs = data.map(
          (doc: any) => ({
            ...doc,
            createdAt: new Date(doc.createdAt),
            updatedAt: new Date(doc.updatedAt),
            collaborators: [],
            permissions: {},
          })
        )

        setDocuments(formattedDocs)
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }, [])

  // Fetch single document
  const getSingleDocument =
    useCallback(async (id: string) => {
      try {
        setIsLoading(true)

        const doc = await getDocument(id)

        setDocument({
          ...doc,
          createdAt: new Date(doc.createdAt),
          updatedAt: new Date(doc.updatedAt),
          collaborators: [],
          permissions: {},
        })
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }, [])

  // Create document
  const createNewDocument =
    useCallback(
      async (
        title: string,
        content: string
      ) => {
        try {
          const doc = await createDocument({
            title,
            content,
          })

          const formattedDoc = {
            ...doc,
            createdAt: new Date(doc.createdAt),
            updatedAt: new Date(doc.updatedAt),
            collaborators: [],
            permissions: {},
          }

          setDocuments((prev) => [
            formattedDoc,
            ...prev,
          ])

          return formattedDoc
        } catch (error) {
          console.error(error)
        }
      },
      []
    )

  // Update document
  const updateSingleDocument =
    useCallback(
      async (
        id: string,
        data: {
          title?: string
          content?: string
        }
      ) => {
        try {
          const updated =
            await updateDocument(id, data)

          setDocuments((prev) =>
            prev.map((doc) =>
              doc.id === id
                ? {
                  ...doc,
                  ...updated,
                  updatedAt: new Date(
                    updated.updatedAt
                  ),
                }
                : doc
            )
          )

          return updated
        } catch (error) {
          console.error(error)
        }
      },
      []
    )

  // Delete document
  const removeDocument =
    useCallback(async (id: string) => {
      try {
        await deleteDocument(id)

        setDocuments((prev) =>
          prev.filter((doc) => doc.id !== id)
        )
      } catch (error) {
        console.error(error)
      }
      console.log('REMOVE DOCUMENT')
    }, [])

  return {
    document,
    documents,
    isLoading,

    getAllDocuments,
    getSingleDocument,

    createNewDocument,
    updateSingleDocument,
    removeDocument,
  }
}