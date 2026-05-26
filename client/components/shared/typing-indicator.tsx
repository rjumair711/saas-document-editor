'use client'

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-muted-foreground">typing</span>
      <div className="flex items-center gap-0.5">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" />
        <span
          className="inline-block h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"
          style={{ animationDelay: '0.1s' }}
        />
        <span
          className="inline-block h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"
          style={{ animationDelay: '0.2s' }}
        />
      </div>
    </div>
  )
}

interface MultiUserTypingProps {
  userNames: string[]
}

export function MultiUserTyping({ userNames }: MultiUserTypingProps) {
  if (userNames.length === 0) return null

  const displayNames =
    userNames.length <= 2
      ? userNames
      : userNames.slice(0, 2).concat([`${userNames.length - 2} others`])

  return (
    <div className="text-xs text-muted-foreground flex items-center gap-1">
      <span>{displayNames.join(', ')}</span>
      <div className="flex items-center gap-0.5 ml-1">
        <span className="inline-block h-1 w-1 rounded-full bg-muted-foreground animate-bounce" />
        <span
          className="inline-block h-1 w-1 rounded-full bg-muted-foreground animate-bounce"
          style={{ animationDelay: '0.1s' }}
        />
        <span
          className="inline-block h-1 w-1 rounded-full bg-muted-foreground animate-bounce"
          style={{ animationDelay: '0.2s' }}
        />
      </div>
    </div>
  )
}
