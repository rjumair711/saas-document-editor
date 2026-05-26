'use client'

import { useState } from 'react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import { Button } from '@/components/ui/button'

import { Input } from '@/components/ui/input'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { addCollaborator } from '@/lib/api/collaboration'

interface Props {
  open: boolean

  onOpenChange: (
    open: boolean
  ) => void

  documentId: string
}

export function ShareModal({
  open,
  onOpenChange,
  documentId,
}: Props) {
  const [email, setEmail] =
    useState('')

  const [permission, setPermission] =
    useState('view')

  const [loading, setLoading] =
    useState(false)

  async function handleShare() {
    try {
      setLoading(true)

      await addCollaborator(
        documentId,
        {
          email,
          permission,
        }
      )

      setEmail('')

      onOpenChange(false)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Share Document
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Enter collaborator email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
          />

          <Select
            value={permission}
            onValueChange={
              setPermission
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="view">
                Viewer
              </SelectItem>

              <SelectItem value="edit">
                Editor
              </SelectItem>
            </SelectContent>
          </Select>

          <Button
            className="w-full"
            onClick={handleShare}
            disabled={loading}
          >
            {loading
              ? 'Sharing...'
              : 'Share Document'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}