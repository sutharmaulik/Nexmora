"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { updateDocument, COLLECTIONS, subscribeCollection } from "@/services/firestore";
import { useAuthContext } from "@/components/admin/AuthProvider";
import { exportToCSV, formatDate } from "@/utils/helpers";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import type { Inquiry } from "@/utils/types";

export default function AdminInquiriesPage() {
  const { user, loading: authLoading } = useAuthContext();
  const [loadError, setLoadError] = useState("");

  const [inquiries, setInquiries] = useState<(Inquiry & { id: string })[]>([]);
  const [listLoading, setListLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setListLoading(false);
      return;
    }
    setListLoading(true);
    const unsub = subscribeCollection<Inquiry>(
      COLLECTIONS.inquiries,
      (data) => {
        setInquiries(
          [...data].sort((a, b) => {
            const ta = a.createdAt && "seconds" in a.createdAt ? a.createdAt.seconds : 0;
            const tb = b.createdAt && "seconds" in b.createdAt ? b.createdAt.seconds : 0;
            return tb - ta;
          })
        );
        setListLoading(false);
        setLoadError("");
      },
      []
    );
    return unsub;
  }, [user]);

  const updateStatus = async (id: string, status: Inquiry["status"]) => {
    try {
      await updateDocument(COLLECTIONS.inquiries, id, { status });
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to update status");
    }
  };

  const handleExport = () => {
    exportToCSV(
      inquiries.map((i) => ({
        name: i.name,
        email: i.email,
        phone: i.phone || "",
        subject: i.subject || "",
        message: i.message,
        type: i.type || "",
        status: i.status,
        date: formatDate(i.createdAt),
      })),
      "inquiries"
    );
  };

  if (authLoading || listLoading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <p className="text-gray-400">Please log in to view inquiries.</p>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Inquiries {inquiries.length > 0 && `(${inquiries.length})`}
        </h2>
        <div className="flex gap-2">
          <button onClick={handleExport} className="btn-outline" disabled={!inquiries.length}>
            <Download className="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>

      {loadError && (
        <div className="mb-4 rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-400">
          {loadError}. If you see an index error, open the link in the browser console or check Firestore indexes.
        </div>
      )}

      {inquiries.length === 0 ? (
        <div className="card-industrial p-8 text-center text-gray-400">
          <p>No inquiries yet.</p>
          <p className="mt-2 text-sm">
            Submit a test from the website contact form. Ensure Firestore is enabled in Firebase Console.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div key={inq.id} className="card-industrial p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold">{inq.name}</h3>
                  <p className="text-sm text-gray-500">
                    {inq.email}
                    {inq.phone ? ` · ${inq.phone}` : ""}
                  </p>
                  {inq.subject && (
                    <p className="mt-1 text-sm text-[#7db4ff]">{inq.subject}</p>
                  )}
                  <p className="mt-2 text-gray-400">{inq.message}</p>
                  {inq.relatedTitle && (
                    <p className="mt-1 text-xs text-gray-500">Re: {inq.relatedTitle}</p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <select
                    value={inq.status || "new"}
                    onChange={(e) =>
                      updateStatus(inq.id!, e.target.value as Inquiry["status"])
                    }
                    className="input-field w-32 text-sm"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="closed">Closed</option>
                  </select>
                  <span className="text-xs text-gray-500">
                    {formatDate(inq.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
