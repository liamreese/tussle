import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/supabase/types";
import ProfileForm from "./profile-form";

export const metadata = { title: "Profile – Tussle" };

export default async function ProfilePage() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (!profile) {
    redirect("/");
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-12 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-2xl font-bold mb-8">Your Profile</h1>
      <ProfileForm profile={profile} />
    </main>
  );
}
