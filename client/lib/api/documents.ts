import api from './axios'

export async function getDocuments() {
  const response = await api.get('/documents')

  return response.data
}

export async function createDocument(data: {
  title: string
  content: string
}) {
  const response = await api.post(
    '/documents',
    data
  )

  return response.data
}

export async function getDocument(id: string) {
  const response = await api.get(
    `/documents/${id}`
  )

  return response.data
}

export async function updateDocument(
  id: string,
  data: {
    title?: string
    content?: string
  }
) {
  const response = await api.patch(
    `/documents/${id}`,
    data
  )

  return response.data
}

export async function deleteDocument(id: string) {
  const response = await api.delete(
    `/documents/${id}`
  )

  return response.data
}