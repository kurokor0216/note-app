"use server"

import { redirect } from "next/navigation"
import { addNote, generateNoteId } from "../services/notes"
import { revalidatePath } from "next/cache"
import { toggleImportance } from "../services/notes"

export const createNote = async (formData: FormData) => {
  const id = await generateNoteId() + 1;
  const content = formData.get("content") as string
  const important = formData.get("important") === "on"
  await addNote(content, important,1)
  revalidatePath("/notes")
  redirect("/notes")
}

export const toggleNoteImportance = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await toggleImportance(id)
  revalidatePath(`/notes/${id}`)
  revalidatePath("/notes")
}
