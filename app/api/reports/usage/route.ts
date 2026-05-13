import { NextResponse } from "next/server";
import { classroomUsageSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = classroomUsageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ id: crypto.randomUUID(), mode: "mock", ...parsed.data });
  }

  const { data: auth } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("classroom_usage_logs")
    .insert({
      email: parsed.data.email,
      school: parsed.data.school,
      date: parsed.data.date,
      teacher_name: parsed.data.teacherName,
      grade_class: parsed.data.gradeClass,
      start_time: parsed.data.startTime,
      end_time: parsed.data.endTime,
      duration_minutes: parsed.data.durationMinutes,
      number_of_devices: parsed.data.numberOfDevices,
      created_by: auth.user?.id
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
