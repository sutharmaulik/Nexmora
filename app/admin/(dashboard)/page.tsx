"use client";

import { useEffect, useState } from "react";
import { Package, Wrench, FolderKanban, MessageSquare } from "lucide-react";
import { getDashboardStats, getRecentInquiries } from "@/services/firestore";
import { formatDate } from "@/utils/helpers";
import type { Inquiry } from "@/utils/types";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ services: 0, products: 0, projects: 0, inquiries: 0 });
  const [recent, setRecent] = useState<(Inquiry & { id: string })[]>([]);

  useEffect(() => {
    getDashboardStats().then(setStats);
    getRecentInquiries(5).then(setRecent);
  }, []);

  const cards = [
    { label: "Services", value: stats.services, icon: Wrench, color: "text-[#7db4ff]" },
    { label: "Products", value: stats.products, icon: Package, color: "text-blue-400" },
    { label: "Projects", value: stats.projects, icon: FolderKanban, color: "text-green-400" },
    { label: "Inquiries", value: stats.inquiries, icon: MessageSquare, color: "text-purple-400" },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">Dashboard</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card-industrial p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{c.label}</p>
                <p className="text-3xl font-bold">{c.value}</p>
              </div>
              <c.icon className={`h-10 w-10 ${c.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="card-industrial mt-8 p-6">
        <h3 className="mb-4 text-lg font-semibold">Recent Inquiries</h3>
        {recent.length === 0 ? (
          <p className="text-gray-500">No inquiries yet.</p>
        ) : (
          <div className="space-y-3">
            {recent.map((inq) => (
              <div
                key={inq.id}
                className="flex items-center justify-between rounded-lg border border-[#1e3a63] p-4"
              >
                <div>
                  <p className="font-medium">{inq.name}</p>
                  <p className="text-sm text-gray-500">{inq.email}</p>
                </div>
                <div className="text-right text-sm">
                  <span className="rounded-full bg-[#2563eb]/20 px-2 py-1 text-[#7db4ff]">
                    {inq.status}
                  </span>
                  <p className="mt-1 text-gray-500">{formatDate(inq.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
