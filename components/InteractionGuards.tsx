'use client'

import { useEffect } from 'react'

export default function InteractionGuards() {
  useEffect(() => {
    const stopContextMenu = (event: MouseEvent) => event.preventDefault()

    const stopDevToolsShortcuts = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      const modifier = event.ctrlKey || event.metaKey
      const inspectShortcut =
        event.key === 'F12' ||
        (modifier && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (modifier && !event.shiftKey && key === 'u')

      if (inspectShortcut) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    document.addEventListener('contextmenu', stopContextMenu)
    document.addEventListener('keydown', stopDevToolsShortcuts, true)

    return () => {
      document.removeEventListener('contextmenu', stopContextMenu)
      document.removeEventListener('keydown', stopDevToolsShortcuts, true)
    }
  }, [])

  return null
}
