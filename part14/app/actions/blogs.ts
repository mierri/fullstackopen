"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import {
  addBlog,
  addBlogToReadingList,
  likeBlog,
  markReadingListItemAsRead,
} from "../services/blogs"
import { getCurrentUser } from "../services/session"

export type CreateBlogState = {
  errors: {
    title?: string
    author?: string
    url?: string
  }
  values: {
    title: string
    author: string
    url: string
  }
  success: boolean
}

export const createBlog = async (
  _prevState: CreateBlogState,
  formData: FormData,
): Promise<CreateBlogState> => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }

  const title = (formData.get("title") as string) ?? ""
  const author = (formData.get("author") as string) ?? ""
  const url = (formData.get("url") as string) ?? ""

  const errors: CreateBlogState["errors"] = {}

  if (title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters long"
  }
  if (author.trim().length < 5) {
    errors.author = "Author must be at least 5 characters long"
  }
  if (url.trim().length < 5) {
    errors.url = "URL must be at least 5 characters long"
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: { title, author, url },
      success: false,
    }
  }

  await addBlog(title.trim(), author.trim(), url.trim())

  revalidatePath("/blogs")
  revalidatePath("/me")

  return {
    errors: {},
    values: { title: "", author: "", url: "" },
    success: true,
  }
}

export const incrementBlogLikes = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await likeBlog(id)

  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}

export const addToReadingList = async (formData: FormData) => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const blogId = Number(formData.get("blogId"))
  await addBlogToReadingList(user.id, blogId)

  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/me")
}

export const markAsRead = async (formData: FormData) => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const id = Number(formData.get("id"))
  await markReadingListItemAsRead(id, user.id)

  revalidatePath("/me")
}
