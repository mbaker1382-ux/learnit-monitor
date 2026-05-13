import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const statusSchema = z.object({
  status: z.enum(["Open", "In Progress", "Resolved"])
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const parsed = statusSchema.safeParse(body);
  const { id } = params;

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ id, status: parsed.data.status, mode: "mock" });
  }

  const { data, error } = await supabase
    .from("device_incidents")
    .update({ status: parsed.data.status })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
