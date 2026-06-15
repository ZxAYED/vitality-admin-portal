"use client"

import { Toaster as Sonner } from "sonner"

function Toaster() {
  return (
    <Sonner
      position="top-right"
      closeButton
      toastOptions={{
        style: {
          border: "1px solid var(--border)",
          background: "#FFFFFF",
        },
      }}
    />
  )
}

export { Toaster }
