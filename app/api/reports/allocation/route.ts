import { NextResponse } from "next/server";
import { allocationSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = allocationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ id: crypto.randomUUID(), mode: "mock", ...parsed.data });
  }

  const { data: auth } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("device_allocations")
    .insert({
      email: parsed.data.email,
      school: parsed.data.school,
      total_tablets_assigned: parsed.data.totalTabletsAssigned,
      grade: parsed.data.grade,
      date_issued: parsed.data.dateIssued,
      issued_by: parsed.data.issuedBy,
      condition_at_issue: parsed.data.conditionAtIssue,
      total_tablets_returned: parsed.data.totalTabletsReturned,
      returned_by: parsed.data.returnedBy,
      created_by: auth.user?.id
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
