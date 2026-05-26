export const metadata = {
  title: 'Editor - DocFlow',
  description: 'Collaborative document editor',
}

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // The editor layout is inside the dashboard layout, so just render children
  // The dashboard layout (sidebar + navbar) is already provided by the parent
  return <>{children}</>
}
