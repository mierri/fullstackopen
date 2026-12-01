import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { incrementBlogLikes } from "../../actions/blogs"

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
  const blog = await getBlogById(blogId)

  if (!blog) {
    notFound()
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p>
        URL: <a href={blog.url}>{blog.url}</a>
      </p>
      <p>Likes: {blog.likes}</p>
      <form action={incrementBlogLikes}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">like</button>
      </form>
    </div>
  )
}

const BlogPage = ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  return (
    <Suspense fallback={<p>Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage
