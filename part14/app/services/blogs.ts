import { and, eq, sql } from "drizzle-orm"
import { db } from "@/db"
import { blogs, readingList, type Blog } from "@/db/schema"
import { getCurrentUser } from "./session"

export type { Blog }

export async function getBlogs(): Promise<Blog[]> {
  return await db.select().from(blogs)
}

export async function getBlogById(id: number): Promise<Blog | undefined> {
  const [blog] = await db.select().from(blogs).where(eq(blogs.id, id))
  return blog
}

export async function addBlog(
  title: string,
  author: string,
  url: string,
): Promise<Blog> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Not logged in")
  }

  const [created] = await db
    .insert(blogs)
    .values({
      title,
      author,
      url,
      likes: 0,
      userId: user.id,
    })
    .returning()

  await db.insert(readingList).values({
    userId: user.id,
    blogId: created.id,
    read: false,
  })

  return created
}

export async function likeBlog(id: number): Promise<Blog | undefined> {
  const [updated] = await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
    .returning()

  return updated
}

export async function isBlogInReadingList(
  userId: number,
  blogId: number,
): Promise<boolean> {
  const existing = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, userId),
      eq(readingList.blogId, blogId),
    ),
  })
  return Boolean(existing)
}

export async function addBlogToReadingList(userId: number, blogId: number) {
  const alreadyAdded = await isBlogInReadingList(userId, blogId)
  if (!alreadyAdded) {
    await db.insert(readingList).values({
      userId,
      blogId,
      read: false,
    })
  }
}

export async function getUserReadingList(userId: number) {
  return await db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: {
      blog: true,
    },
  })
}

export async function markReadingListItemAsRead(id: number, userId: number) {
  await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, id), eq(readingList.userId, userId)))
}
