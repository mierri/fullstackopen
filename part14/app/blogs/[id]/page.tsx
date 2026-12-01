import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById, isBlogInReadingList } from "../../services/blogs"
import { getCurrentUser } from "../../services/session"
import { addToReadingList, incrementBlogLikes } from "../../actions/blogs"

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const blogId = Number(id)
  if (Number.isNaN(blogId)) {
    notFound()
  }

  const [blog, currentUser] = await Promise.all([
    getBlogById(blogId),
    getCurrentUser(),
  ])

  if (!blog) {
    notFound()
  }

  const canAddToReadingList =
    Boolean(currentUser) && blog.userId !== currentUser!.id
  const inReadingList =
    currentUser && blog.userId !== currentUser.id
      ? await isBlogInReadingList(currentUser.id, blog.id)
      : false

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div data-testid="blog-detail" className="border rounded p-6 space-y-4">
        <h2 data-testid="blog-title" className="text-2xl font-bold">
          {blog.title}
        </h2>
        <p data-testid="blog-author" className="text-gray-700 dark:text-gray-300">
          Author: <span className="font-medium">{blog.author}</span>
        </p>
        <p>
          URL:{" "}
          <a
            href={blog.url}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            {blog.url}
          </a>
        </p>
        <div className="flex items-center gap-4">
          <p className="font-medium">Likes: {blog.likes}</p>
          <form action={incrementBlogLikes}>
            <input type="hidden" name="id" value={blog.id} />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm cursor-pointer"
            >
              like
            </button>
          </form>
        </div>

        {canAddToReadingList && (
          <div className="pt-2 border-t">
            {inReadingList ? (
              <p className="text-sm text-green-600 font-medium">
                In your reading list
              </p>
            ) : (
              <form action={addToReadingList}>
                <input type="hidden" name="blogId" value={blog.id} />
                <button
                  type="submit"
                  data-testid="add-to-reading-list-button"
                  className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-1.5 rounded text-sm cursor-pointer"
                >
                  add to reading list
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const BlogPage = ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto p-6">Loading blog...</div>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage
