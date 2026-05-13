"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const supabase = createClient();

    if (!supabase) {
      toast.success("Preview mode enabled.");
      router.push("/dashboard/admin");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    router.push("/dashboard/admin");
    router.refresh();
  }

  return (
    <form action={submit} className="grid gap-4">
      <label className="grid gap-2 text-sm font-bold">
        Email
        <input name="email" className="touch-target border border-slate-200 bg-white" type="email" placeholder="name@school.edu" required />
      </label>
      <label className="grid gap-2 text-sm font-bold">
        Password
        <input name="password" className="touch-target border border-slate-200 bg-white" type="password" placeholder="••••••••" required />
      </label>
      <button disabled={loading} className="touch-target mt-2 bg-learnit-purple text-center font-black text-white disabled:opacity-70">
        {loading ? "Signing In" : "Sign In"}
      </button>
    </form>
  );
}
