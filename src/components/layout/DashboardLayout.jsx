import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import VideoUploadModal from "../../pages/video/components/VideoUploadModal";
import { Toaster } from "react-hot-toast";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      <Navbar />
      <div className="flex-1 flex w-full">
        <Sidebar />
        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="p-4">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Global Modals & Toaster */}
      <VideoUploadModal />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#f8fafc",
            border: "1px solid #1e293b",
            fontSize: "13px",
            borderRadius: "12px",
          },
        }}
      />
    </div>
  );
}
