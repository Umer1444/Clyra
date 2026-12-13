"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderKanban,
  FileDown,
  LogOut,
  Building,
  User,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { createClient } from "@/lib/supabase";

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  created_at: string;
}

interface Deliverable {
  id: string;
  title: string;
  description: string;
  file_url: string | null;
  status: string;
  due_date: string | null;
}

interface DashboardClientProps {
  user: any;
  profile: any;
  initialProjects: Project[];
  initialDeliverables: Deliverable[];
}

export default function DashboardClient({
  user,
  profile,
  initialProjects,
  initialDeliverables
}: DashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"projects" | "deliverables">("projects");
  const [projects] = useState<Project[]>(initialProjects);
  const [deliverables] = useState<Deliverable[]>(initialDeliverables);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const supabase = createClient();

  const handleSignOut = async () => {
    setLogoutLoading(true);
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
            <CheckCircle2 size={13} /> Completed
          </span>
        );
      case "review":
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-amber-100">
            <Clock size={13} /> Under Review
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-[#f4efe3] text-[#141210] text-xs font-semibold px-2.5 py-1 rounded-full border border-[#ece5d5]">
            <Clock size={13} /> Active
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#f4efe3] border border-[#ece5d5] flex items-center justify-center text-[#141210] font-bold text-xl">
              {profile?.full_name?.charAt(0).toUpperCase() || "C"}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Welcome back, {profile?.full_name || "Client"}
              </h1>
              <p className="text-gray-500 text-sm flex items-center gap-4 mt-1.5 flex-wrap">
                {profile?.company_name && (
                  <span className="flex items-center gap-1">
                    <Building size={14} className="text-gray-400" /> {profile.company_name}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <User size={14} className="text-gray-400" /> {user?.email}
                </span>
              </p>
              {user && !user.email_confirmed_at && (
                <p className="text-amber-600 text-xs mt-2 flex items-center gap-1.5 bg-amber-50 border border-amber-100 rounded-lg px-2.5 py-1.5 inline-flex">
                  <AlertCircle size={13} />
                  <span className="font-medium">Email not verified</span> - Please check your inbox
                </p>
              )}
              {user && user.email_confirmed_at && (
                <p className="text-[#141210] text-xs mt-2 flex items-center gap-1.5 bg-[#f4efe3] border border-[#ece5d5] rounded-lg px-2.5 py-1.5 inline-flex">
                  <CheckCircle2 size={13} />
                  <span className="font-medium">Email verified</span>
                </p>
              )}
            </div>
          </div>
          
          <button
            onClick={handleSignOut}
            disabled={logoutLoading}
            className="flex items-center gap-2 border border-gray-200 hover:border-red-200 hover:text-red-600 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer bg-white"
          >
            <LogOut size={16} />
            {logoutLoading ? "Logging out..." : "Log Out"}
          </button>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1 bg-white border border-gray-100 rounded-3xl p-4 shadow-sm space-y-1.5">
            <button
              onClick={() => setActiveTab("projects")}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "projects"
                  ? "bg-[#141210] text-white shadow-md shadow-[#141210]/20"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <FolderKanban size={18} />
              My Projects
              {projects.length > 0 && (
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${activeTab === "projects" ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"}`}>
                  {projects.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("deliverables")}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "deliverables"
                  ? "bg-[#141210] text-white shadow-md shadow-[#141210]/20"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <FileDown size={18} />
              Deliverables
              {deliverables.length > 0 && (
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${activeTab === "deliverables" ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"}`}>
                  {deliverables.length}
                </span>
              )}
            </button>
          </div>

          {/* Interactive Portal Content Area */}
          <div className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm min-h-[450px] relative">
            <AnimatePresence mode="wait">
              {activeTab === "projects" && (
                <motion.div
                  key="projects-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Active Projects</h2>
                    <p className="text-gray-500 text-sm mt-1">Track the progression, current milestones, and operational statuses of your client projects.</p>
                  </div>

                  {projects.length === 0 ? (
                    <div className="border border-dashed border-gray-200 rounded-2xl p-10 text-center">
                      <FolderKanban size={36} className="text-gray-300 mx-auto mb-4" />
                      <h3 className="text-base font-bold text-gray-900 mb-1">No active projects</h3>
                      <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">
                        Once we begin operations on your customized build, your active projects will sit here.
                      </p>
                      <Link href="/contact" className="inline-block bg-[#141210] hover:bg-[#141210] text-white font-semibold rounded-full px-6 py-2.5 text-sm transition-colors cursor-pointer">
                        Start a project inquiry
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {projects.map((proj) => (
                        <div key={proj.id} className="border border-gray-100 hover:border-[#ece5d5] rounded-2xl p-5 transition-all bg-gray-50/30">
                          <div className="flex justify-between items-start gap-3 mb-3">
                            <h4 className="font-bold text-gray-900 text-base">{proj.title}</h4>
                            {getStatusBadge(proj.status)}
                          </div>
                          <p className="text-gray-500 text-sm leading-relaxed mb-4">{proj.description}</p>
                          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                            Initiated {new Date(proj.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "deliverables" && (
                <motion.div
                  key="deliverables-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Project Deliverables</h2>
                    <p className="text-gray-500 text-sm mt-1">Download shared documents, design mockups, test builds, and inspect current deliverables.</p>
                  </div>

                  {deliverables.length === 0 ? (
                    <div className="border border-dashed border-gray-200 rounded-2xl p-10 text-center">
                      <FileDown size={36} className="text-gray-300 mx-auto mb-4" />
                      <h3 className="text-base font-bold text-gray-900 mb-1">No shared deliverables</h3>
                      <p className="text-gray-500 text-sm max-w-sm mx-auto">
                        Your shared test packages, builds, and design documents will display here as milestones are hit.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {deliverables.map((deliv) => (
                        <div key={deliv.id} className="flex flex-col sm:flex-row sm:items-center justify-between border border-gray-100 rounded-2xl p-5 gap-4 hover:border-[#ece5d5] transition-colors">
                          <div>
                            <h4 className="font-bold text-gray-900 text-base mb-1">{deliv.title}</h4>
                            <p className="text-gray-500 text-sm mb-2">{deliv.description}</p>
                            {deliv.due_date && (
                              <span className="text-xs text-amber-600 font-semibold flex items-center gap-1">
                                <AlertCircle size={13} /> Action needed by {new Date(deliv.due_date).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          {deliv.file_url && (
                            <a
                              href={deliv.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-2 bg-[#f4efe3] border border-[#ece5d5] hover:bg-[#ece5d5] text-[#141210] font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer self-start sm:self-center"
                            >
                              <FileDown size={15} /> Download
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
