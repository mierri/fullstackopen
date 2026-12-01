import Link from "next/link"
import { Suspense } from "react"
import { getBlogs } from "../services/blogs"

const BlogList = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const searchTerm = filter?.trim() ?? ""
  const allBlogs = (await getBlogs()).sort((a, b) => b.likes - a.likes)
  const blogs = searchTerm
    ? allBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allBlogs

  return (
    <>
      <form action="/blogs" method="get">
        <input
          type="text"
          name="filter"
          defaultValue={searchTerm}
          placeholder="Filter by title"
        />
        <button type="submit">search</button>
        {searchTerm && (
          <>
            {" "}
            <Link href="/blogs">clear</Link>
          </>
        )}
      </form>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by {blog.author}{" "}
            — {blog.likes} likes ({blog.url})
          </li>
        ))}
      </ul>
    </>
  )
}

const Blogs = ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  return (
    <div>
      <h2>Blogs</h2>
      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

export default Blogs
