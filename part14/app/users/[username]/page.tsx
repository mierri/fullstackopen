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
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Added blogs</h3>
      {user.blogs.length === 0 ? (
        <p>No blogs added yet.</p>
      ) : (
        <ul>
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by{" "}
              {blog.author}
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
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
