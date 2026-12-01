import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { blogs, users, type Blog } from "@/db/schema";

export type { Blog };

export async function getBlogs(): Promise<Blog[]> {
  return await db.select().from(blogs);
}

export async function getBlogById(id: number): Promise<Blog | undefined> {
  const [blog] = await db.select().from(blogs).where(eq(blogs.id, id));
  return blog;
}

export async function addBlog(
  title: string,
  author: string,
  url: string,
): Promise<Blog> {
  const [randomUser] = await db
    .select({ id: users.id })
    .from(users)
    .orderBy(sql`RANDOM()`)
    .limit(1);

  if (!randomUser) {
    throw new Error("No users found in the database to assign the blog to");
  }

  const [created] = await db
    .insert(blogs)
    .values({
      title,
      author,
      url,
      likes: 0,
      userId: randomUser.id,
    })
    .returning();

  return created;
}

export async function likeBlog(id: number): Promise<Blog | undefined> {
  const [updated] = await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
    .returning();

  return updated;
}
