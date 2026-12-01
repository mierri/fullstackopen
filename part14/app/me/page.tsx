import Link from "next/link"
import { Suspense } from "react"
import { connection } from "next/server"
import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { getUserReadingList } from "../services/blogs"
import { generateApiToken } from "../actions/users"
import { markAsRead } from "../actions/blogs"

const MeContent = async () => {
  await connection()
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const items = await getUserReadingList(user.id)
  const unreadItems = items.filter((item) => !item.read)
  const readItems = items.filter((item) => item.read)

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <section data-testid="user-profile" className="border rounded p-6 space-y-3">
        <h2 data-testid="user-name" className="text-2xl font-bold">
          {user.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Username:{" "}
          <span data-testid="user-username" className="font-mono">
            {user.username}
          </span>
        </p>

        <div data-testid="api-token-section" className="pt-2 space-y-2">
          <h3 className="text-lg font-semibold">API Token</h3>
          {user.token ? (
            <div data-testid="token-display">
              <code
                data-testid="api-token"
                className="block font-mono text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded break-all"
              >
                {user.token}
              </code>
            </div>
          ) : (
            <p
              data-testid="no-token-message"
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              No token has been generated yet.
            </p>
          )}
          <form action={generateApiToken}>
            <button
              type="submit"
              data-testid="generate-token-button"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm cursor-pointer"
            >
              generate token
            </button>
          </form>
        </div>
      </section>

      <section data-testid="reading-list-section" className="space-y-4">
        <h3 className="text-xl font-bold">Reading list</h3>

        {items.length === 0 ? (
          <p
            data-testid="empty-reading-list"
            className="text-sm text-gray-600 dark:text-gray-400"
          >
            Your reading list is empty.
          </p>
        ) : (
          <>
            <div data-testid="unread-section">
              <h4 className="text-lg font-semibold mb-2">Unread</h4>
              {unreadItems.length === 0 ? (
                <p
                  data-testid="no-unread-blogs"
                  className="text-sm text-gray-600 dark:text-gray-400"
                >
                  No unread blogs.
                </p>
              ) : (
                <ul className="space-y-2">
                  {unreadItems.map((item) => (
                    <li
                      key={item.id}
                      className="border rounded p-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <Link
                          href={`/blogs/${item.blog.id}`}
                          className="text-blue-600 hover:underline font-medium"
                        >
                          {item.blog.title}
                        </Link>{" "}
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          by {item.blog.author}
                        </span>
                      </div>
                      <form action={markAsRead}>
                        <input type="hidden" name="id" value={item.id} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${item.id}`}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm cursor-pointer"
                        >
                          mark as read
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div data-testid="read-section">
              <h4 className="text-lg font-semibold mb-2">Read</h4>
              {readItems.length === 0 ? (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  No read blogs yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {readItems.map((item) => (
                    <li key={item.id} className="border rounded p-3">
                      <Link
                        href={`/blogs/${item.blog.id}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {item.blog.title}
                      </Link>{" "}
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        by {item.blog.author}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default function MePage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto p-6">Loading profile...</div>}>
      <MeContent />
    </Suspense>
  )
}
