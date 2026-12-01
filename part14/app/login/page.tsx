"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useNotification } from "../components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("Login successful")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && (
        <p
          data-testid="error-message"
          className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded p-2"
        >
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Username
            <input
              type="text"
              name="username"
              required
              className="mt-1 block w-full border rounded px-3 py-2"
            />
          </label>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Password
            <input
              type="password"
              name="password"
              required
              className="mt-1 block w-full border rounded px-3 py-2"
            />
          </label>
        </div>
        <button
          type="submit"
          data-testid="login-button"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  )
}
