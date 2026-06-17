import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import DashboardClient from "@/components/dashboard/DashboardClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal Dashboard - Clyra",
  description: "Manage your active projects, deliverables, and communicate with the Clyra engineering team.",
};

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch Profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  // Fetch Projects
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  // Fetch Deliverables
  const { data: deliverables } = await supabase
    .from("deliverables")
    .select("*")
    .eq("client_id", user.id)
    .order("due_date", { ascending: true });

  return (
    <DashboardClient
      user={user}
      profile={profile || { full_name: user.email?.split("@")[0] || "Client" }}
      initialProjects={projects || []}
      initialDeliverables={deliverables || []}
    />
  );
}
