"use client"

import { useActionState } from "react"
import { registerUser, type RegisterUserState } from "../actions/users"

const initialState: RegisterUserState = {
  errors: {},
  values: { username: "", name: "" },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      {state.errors.general && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded p-2">
          {state.errors.general}
        </p>
      )}
      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Username
            <input
              type="text"
              name="username"
              defaultValue={state.values?.username}
              required
              className="mt-1 block w-full border rounded px-3 py-2"
            />
          </label>
          {state.errors.username && (
            <p data-testid="username-error" className="mt-1 text-sm text-red-600">
              {state.errors.username}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Name
            <input
              type="text"
              name="name"
              defaultValue={state.values?.name}
              required
              className="mt-1 block w-full border rounded px-3 py-2"
            />
          </label>
          {state.errors.name && (
            <p data-testid="name-error" className="mt-1 text-sm text-red-600">
              {state.errors.name}
            </p>
          )}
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
          {state.errors.password && (
            <p data-testid="password-error" className="mt-1 text-sm text-red-600">
              {state.errors.password}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Confirm Password
            <input
              type="password"
              name="passwordConfirm"
              required
              className="mt-1 block w-full border rounded px-3 py-2"
            />
          </label>
          {state.errors.passwordConfirm && (
            <p
              data-testid="passwordConfirm-error"
              className="mt-1 text-sm text-red-600"
            >
              {state.errors.passwordConfirm}
            </p>
          )}
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded cursor-pointer"
        >
          Register
        </button>
      </form>
    </div>
  )
}
