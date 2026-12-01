import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users, type User } from "@/db/schema";

export type { User };

export async function getUsers(): Promise<User[]> {
  return await db.select().from(users);
}

export async function getUserWithBlogsByUsername(username: string) {
  return await db.query.users.findFirst({
    where: eq(users.username, username),
    with: {
      blogs: true,
    },
  });
}
