import api from './axios'

export async function createVersion(
  documentId: string,
  content: string
) {
  const response =
    await api.post(
      `/versions/${documentId}`,
      { content }
    )

  return response.data
}

export async function getVersions(
  documentId: string
) {
  const response =
    await api.get(
      `/versions/${documentId}`
    )

  return response.data
}

export async function restoreVersion(
  versionId: string
) {
  const response =
    await api.post(
      `/versions/restore/${versionId}`
    )

  return response.data
}