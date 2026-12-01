import Link from "next/link"
import { getBlogs } from "../services/blogs"

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const searchTerm = filter?.trim() ?? ""
  const allBlogs = (await getBlogs()).sort((a, b) => b.likes - a.likes)
  const blogs = searchTerm
    ? allBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : allBlogs

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <form action="/blogs" method="get" className="mb-6 flex items-center gap-2">
        <input
          type="text"
          name="filter"
          data-testid="filter-input"
          defaultValue={searchTerm}
          placeholder="Filter by title"
          className="border rounded px-3 py-1.5 flex-1"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-1.5 rounded cursor-pointer"
        >
          search
        </button>
        {searchTerm && (
          <Link href="/blogs" className="text-blue-600 hover:underline px-2">
            clear
          </Link>
        )}
      </form>
      <ul data-testid="blogs-list" className="space-y-3">
        {blogs.map((blog) => (
          <li
            key={blog.id}
            className="border rounded p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={`/blogs/${blog.id}`}
                className="text-lg font-medium text-blue-600 hover:underline"
              >
                {blog.title}
              </Link>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {blog.likes} likes
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              by {blog.author} ·{" "}
              <a
                href={blog.url}
                className="underline hover:text-blue-600"
                target="_blank"
                rel="noreferrer"
              >
                {blog.url}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs
