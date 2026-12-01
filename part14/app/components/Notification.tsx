"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  const colorClasses =
    type === "success"
      ? "bg-green-600 text-white"
      : "bg-red-600 text-white"

  return (
    <div className="max-w-2xl mx-auto px-6 pt-4">
      <div
        data-testid="notification"
        className={`px-4 py-3 rounded shadow-sm font-medium ${colorClasses}`}
      >
        {message}
      </div>
    </div>
  )
}
