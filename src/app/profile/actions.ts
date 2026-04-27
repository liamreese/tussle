"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const username = formData.get("username") as string;
  const bio = formData.get("bio") as string;
  const timezone = formData.get("timezone") as string;

  if (!username || username.trim().length < 2) {
    return { error: "Username must be at least 2 characters" };
  }

  if (username.trim().length > 30) {
    return { error: "Username must be 30 characters or fewer" };
  }

  if (bio && bio.length > 160) {
    return { error: "Bio must be 160 characters or fewer" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      username: username.trim(),
      bio: bio?.trim() ?? "",
      timezone: timezone || "UTC",
    })
    .eq("id", user.id);

  if (error) {
    if (error.code === "23505") {
      return { error: "That username is already taken" };
    }
    return { error: error.message };
  }

  revalidatePath("/profile");
  return { error: null };
}
