import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getUserWithBlogsByUsername } from "../../services/users"

const UserDetails = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserWithBlogsByUsername(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold">{user.name}</h2>
      <p className="text-gray-600 dark:text-gray-400">
        Username: <span className="font-mono">{user.username}</span>
      </p>
      <h3 className="text-xl font-semibold">Added blogs</h3>
      {user.blogs.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No blogs added yet.</p>
      ) : (
        <ul className="space-y-2">
          {user.blogs.map((blog) => (
            <li key={blog.id} className="border rounded p-3">
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {blog.title}
              </Link>{" "}
              <span className="text-sm text-gray-600 dark:text-gray-400">
                by {blog.author}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const UserPage = ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto p-6">Loading user...</div>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
