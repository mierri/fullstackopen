export type Blog = {
  id: number
  title: string
  author: string
  url: string
  likes: number
}

const blogs: Blog[] = [
  {
    id: 1,
    title: "React Server Components in Next.js",
    author: "Dan Abramov",
    url: "https://react.dev/reference/rsc/server-components",
    likes: 12,
  },
  {
    id: 2,
    title: "Full Stack Open Next.js",
    author: "Matti Luukkainen",
    url: "https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs",
    likes: 25,
  },
  {
    id: 3,
    title: "Understanding Server Actions",
    author: "Lee Robinson",
    url: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations",
    likes: 7,
  },
]

let nextId = 4

export const getBlogs = () => {
  return [...blogs].sort((a, b) => b.likes - a.likes)
}

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({
    id: nextId++,
    title,
    author,
    url,
    likes: 0,
  })
}

export const likeBlog = (id: number) => {
  const blog = blogs.find((b) => b.id === id)
  if (blog) {
    blog.likes += 1
  }
}
