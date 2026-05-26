import api from './axios'

export async function addCollaborator(
  documentId: string,
  data: {
    email: string
    permission: string
  }
) {
  const response =
    await api.post(
      `/collaboration/${documentId}`,
      data
    )

  return response.data
}

export async function getCollaborators(
  documentId: string
) {
  const response =
    await api.get(
      `/collaboration/${documentId}`
    )

  return response.data
}