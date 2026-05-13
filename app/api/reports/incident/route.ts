import { NextResponse } from "next/server";
import { incidentSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = incidentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ id: crypto.randomUUID(), mode: "mock", ...parsed.data });
  }

  const { data: auth } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("device_incidents")
    .insert({
      email: parsed.data.email,
      school: parsed.data.school,
      teacher_name: parsed.data.teacherName,
      date: parsed.data.date,
      device_id: parsed.data.deviceId,
      barcode_last_4: parsed.data.barcodeLast4,
      assigned_to: parsed.data.assignedTo,
      incident_type: parsed.data.incidentType,
      description: parsed.data.description,
      location_class: parsed.data.locationClass,
      was_reported: parsed.data.wasReported,
      follow_up_needed: parsed.data.followUpNeeded,
      reported_by: parsed.data.reportedBy,
      approved_by: parsed.data.approvedBy,
      status: parsed.data.status,
      photo_url: parsed.data.photoUrl,
      created_by: auth.user?.id
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  if (parsed.data.followUpNeeded === "Yes") {
    await supabase.from("notifications").insert({
      title: "Urgent incident submitted",
      body: `${parsed.data.incidentType} reported at ${parsed.data.school}.`,
      level: "urgent",
      target_role: "admin"
    });
  }

  return NextResponse.json(data);
}
