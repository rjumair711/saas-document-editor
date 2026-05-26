'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import { Button } from '@/components/ui/button'

import {
  Clock,
  RotateCcw,
} from 'lucide-react'

import {
  getVersions,
  restoreVersion,
} from '@/lib/api/versions'

interface Props {
  open: boolean

  onOpenChange: (
    open: boolean
  ) => void

  documentId: string

  onRestore?: () => void
}

export function VersionHistoryModal({
  open,
  onOpenChange,
  documentId,
  onRestore,
}: Props) {
  const [versions, setVersions] =
    useState<any[]>([])

  const [loading, setLoading] =
    useState(false)

  // Fetch versions
  useEffect(() => {
    async function fetchVersions() {
      try {
        setLoading(true)

        const data =
          await getVersions(
            documentId
          )

        setVersions(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    if (open) {
      fetchVersions()
    }
  }, [open, documentId])

  // Restore
  async function handleRestore(
    versionId: string
  ) {
    try {
      await restoreVersion(
        versionId
      )

      onRestore?.()

      onOpenChange(false)

      window.location.reload()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Version History
          </DialogTitle>
        </DialogHeader>

        <div className="max-h-[500px] overflow-y-auto space-y-4 pr-2">
          {loading ? (
            <p className="text-sm text-muted-foreground">
              Loading versions...
            </p>
          ) : versions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No versions found
            </p>
          ) : (
            versions.map(
              (version) => (
                <div
                  key={version.id}
                  className="rounded-lg border border-border p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />

                        <p className="text-sm font-medium">
                          {new Date(
                            version.createdAt
                          ).toLocaleString()}
                        </p>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        By{' '}
                        {version.user
                          ?.name ||
                          'Unknown'}
                      </p>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2"
                      onClick={() =>
                        handleRestore(
                          version.id
                        )
                      }
                    >
                      <RotateCcw className="h-4 w-4" />

                      Restore
                    </Button>
                  </div>

                  <div className="rounded-md bg-secondary/40 p-3 text-xs text-muted-foreground line-clamp-4 whitespace-pre-wrap">
                    {version.content}
                  </div>
                </div>
              )
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}