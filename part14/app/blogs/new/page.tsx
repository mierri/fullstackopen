"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createBlog, type CreateBlogState } from "../../actions/blogs"
import { useNotification } from "../../components/NotificationContext"

const initialState: CreateBlogState = {
  errors: {},
  values: { title: "", author: "", url: "" },
  success: false,
}

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, initialState)
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog created")
      router.push("/blogs")
    }
  }, [state.success, showNotification, router])

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Create a new blog</h2>
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={state.values.title}
            className="block w-full border rounded px-3 py-2"
          />
          {state.errors.title && (
            <p className="mt-1 text-sm text-red-600">{state.errors.title}</p>
          )}
        </div>
        <div>
          <label htmlFor="author" className="block text-sm font-medium mb-1">
            Author
          </label>
          <input
            id="author"
            type="text"
            name="author"
            defaultValue={state.values.author}
            className="block w-full border rounded px-3 py-2"
          />
          {state.errors.author && (
            <p className="mt-1 text-sm text-red-600">{state.errors.author}</p>
          )}
        </div>
        <div>
          <label htmlFor="url" className="block text-sm font-medium mb-1">
            URL
          </label>
          <input
            id="url"
            type="text"
            name="url"
            defaultValue={state.values.url}
            className="block w-full border rounded px-3 py-2"
          />
          {state.errors.url && (
            <p className="mt-1 text-sm text-red-600">{state.errors.url}</p>
          )}
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded cursor-pointer"
        >
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog
