'use client'

import { Button } from '@/components/ui/button'
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  List,
  ListOrdered,
  Code,
  Quote,
  Link2,
  Undo2,
  Redo2,
  MoreVertical,
} from 'lucide-react'

interface ToolbarProps {
  onBold?: () => void
  onItalic?: () => void
  onUnderline?: () => void
  onHeading?: () => void
  onUndo?: () => void
  onRedo?: () => void
}

export function Toolbar({
  onBold,
  onItalic,
  onUnderline,
  onHeading,
  onUndo,
  onRedo,
}: ToolbarProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-6 py-3">
      <div className="flex flex-wrap items-center gap-1">
        {/* Undo/Redo */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onUndo}
          title="Undo (Ctrl+Z)"
          className="h-8 w-8"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRedo}
          title="Redo (Ctrl+Shift+Z)"
          className="h-8 w-8"
        >
          <Redo2 className="h-4 w-4" />
        </Button>

        <div className="h-6 border-l border-border mx-1" />

        {/* Text Formatting */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onBold}
          title="Bold (Ctrl+B)"
          className="h-8 w-8"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onItalic}
          title="Italic (Ctrl+I)"
          className="h-8 w-8"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onUnderline}
          title="Underline (Ctrl+U)"
          className="h-8 w-8"
        >
          <Underline className="h-4 w-4" />
        </Button>

        <div className="h-6 border-l border-border mx-1" />

        {/* Block Elements */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onHeading}
          title="Heading (Ctrl+Alt+H)"
          className="h-8 w-8"
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          title="Bullet List (Ctrl+Shift+8)"
          className="h-8 w-8"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          title="Numbered List (Ctrl+Shift+7)"
          className="h-8 w-8"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>

        <div className="h-6 border-l border-border mx-1" />

        {/* Other Elements */}
        <Button
          variant="ghost"
          size="sm"
          title="Code Block (Ctrl+Alt+C)"
          className="h-8 w-8"
        >
          <Code className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          title="Quote (Ctrl+Alt+Q)"
          className="h-8 w-8"
        >
          <Quote className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          title="Link (Ctrl+K)"
          className="h-8 w-8"
        >
          <Link2 className="h-4 w-4" />
        </Button>

        <div className="ml-auto" />

        {/* More Options */}
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8"
          title="More options"
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
