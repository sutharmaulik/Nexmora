"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  createDocument,
  updateDocument,
  deleteDocument,
} from "@/services/firestore";
import { uploadImage, uploadMultipleImages } from "@/services/storage";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import type { Status } from "@/utils/types";

interface FieldConfig {
  name: string;
  label: string;
  type?: "text" | "textarea" | "select" | "number" | "checkbox" | "file" | "multifile" | "json";
  options?: string[];
  required?: boolean;
}

interface CrudManagerProps<T extends { id?: string; title: string }> {
  collection: string;
  title: string;
  fields: FieldConfig[];
  storagePath: string;
  /** Built-in website entries that can be copied into the database for editing */
  starters?: Record<string, unknown>[];
  constraints?: Parameters<typeof useFirestoreCollection>[1];
  mapToForm?: (item: T) => Record<string, unknown>;
  mapFromForm?: (data: Record<string, unknown>) => Record<string, unknown>;
}

export function CrudManager<T extends { id?: string; title: string; status?: Status }>({
  collection,
  title,
  fields,
  storagePath,
  starters,
  constraints = [],
  mapToForm,
  mapFromForm,
}: CrudManagerProps<T>) {
  const { data, loading } = useFirestoreCollection<T>(collection, constraints);
  const [editing, setEditing] = useState<T | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>({ status: "active" });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [uploadError, setUploadError] = useState("");

  const saveError = (err: unknown) => {
    const message = err instanceof Error ? err.message : "Save failed";
    return message.includes("insufficient permissions")
      ? "Not saved: the database rules do not allow this yet. Publish the latest firestore.rules in Firebase Console → Firestore Database → Rules, then refresh this page."
      : message;
  };

  const addStarters = async () => {
    setSaving(true);
    try {
      for (const entry of starters ?? []) await createDocument(collection, entry);
    } catch (err) {
      alert(saveError(err));
    } finally {
      setSaving(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    const selectDefaults = Object.fromEntries(
      fields.filter((f) => f.type === "select").map((f) => [f.name, f.options?.[0] ?? ""])
    );
    setForm({ status: "active", title: "", description: "", ...selectDefaults });
    setUploadError("");
    setUploading({});
    setShowForm(true);
  };

  const openEdit = (item: T) => {
    setEditing(item);
    setForm(mapToForm ? mapToForm(item) : { ...item });
    setUploadError("");
    setUploading({});
    setShowForm(true);
  };

  const handleChange = (name: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = async (
    name: string,
    files: FileList | null,
    multiple = false
  ) => {
    if (!files?.length) return;
    const fileArr = Array.from(files);
    setUploadError("");
    setUploading((u) => ({ ...u, [name]: true }));
    try {
      if (multiple) {
        const urls = await uploadMultipleImages(fileArr, storagePath);
        setForm((prev) => ({
          ...prev,
          [name]: [...((prev[name] as string[]) || []), ...urls],
        }));
      } else {
        const url = await uploadImage(fileArr[0], storagePath);
        setForm((prev) => ({ ...prev, [name]: url }));
      }
    } catch (err) {
      console.error("Image upload failed:", err);
      setUploadError(
        err instanceof Error
          ? `Upload failed: ${err.message}. Ensure Firebase Storage is enabled and storage.rules are deployed.`
          : "Image upload failed"
      );
    } finally {
      setUploading((u) => ({ ...u, [name]: false }));
    }
  };

  const anyUploading = Object.values(uploading).some(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (anyUploading) {
      setUploadError("Please wait — image upload still in progress.");
      return;
    }
    setSaving(true);
    try {
      const payload = mapFromForm ? mapFromForm(form) : { ...form };
      delete payload.id;
      if (editing?.id) {
        await updateDocument(collection, editing.id, payload);
      } else {
        await createDocument(collection, payload);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      alert(saveError(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    await deleteDocument(collection, id);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        <button onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add New
        </button>
      </div>

      {!loading && data.length === 0 && starters && (
        <div className="card-industrial mb-6 p-5">
          <p className="text-sm text-gray-300">
            The website is showing built-in entries: {starters.map((s) => String(s.title)).join(", ")}.
            Add them here to edit or delete them.
          </p>
          <button onClick={addStarters} disabled={saving} className="btn-primary mt-3">
            {saving ? "Adding..." : "Add current entries for editing"}
          </button>
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#1e3a63]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0d2140] text-gray-400">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id} className="border-t border-[#1e3a63]">
                  <td className="p-4 font-medium">{item.title}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        item.status === "active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {item.status || "active"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(item)} aria-label="Edit" title="Edit" className="rounded p-2 hover:bg-[#1e3a63]">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => item.id && handleDelete(item.id)}
                        aria-label="Delete"
                        title="Delete"
                        className="rounded p-2 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form
            onSubmit={handleSubmit}
            className="card-industrial max-h-[90vh] w-full max-w-lg overflow-y-auto p-6"
          >
            <h3 className="mb-4 text-xl font-bold">{editing ? "Edit" : "Add"} {title}</h3>
            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  <label className="mb-1 block text-sm text-gray-400">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      value={String(form[field.name] ?? "")}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="input-field resize-none"
                      rows={4}
                      required={field.required}
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={String(form[field.name] ?? "")}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="input-field"
                    >
                      {field.options?.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <input
                      type="checkbox"
                      checked={!!form[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.checked)}
                      className="h-5 w-5"
                    />
                  ) : field.type === "file" || field.type === "multifile" ? (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple={field.type === "multifile"}
                        disabled={uploading[field.name]}
                        onChange={(e) =>
                          handleFile(field.name, e.target.files, field.type === "multifile")
                        }
                        className="input-field"
                      />
                      {uploading[field.name] && (
                        <p className="mt-1 text-xs text-amber-400">Uploading…</p>
                      )}
                      {field.type === "file" &&
                      typeof form[field.name] === "string" &&
                      form[field.name] !== "" ? (
                        <div className="relative mt-2 h-24 w-24">
                          <Image
                            src={form[field.name] as string}
                            alt=""
                            fill
                            className="rounded object-cover"
                            unoptimized
                          />
                        </div>
                      ) : null}
                      {field.type === "multifile" &&
                        Array.isArray(form[field.name]) && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {(form[field.name] as string[]).map((url, idx) => (
                              <div key={idx} className="relative h-20 w-20">
                                <Image
                                  src={url}
                                  alt=""
                                  fill
                                  className="rounded object-cover"
                                  unoptimized
                                />
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  ) : field.type === "json" ? (
                    <textarea
                      value={
                        typeof form[field.name] === "object"
                          ? JSON.stringify(form[field.name], null, 2)
                          : String(form[field.name] ?? "{}")
                      }
                      onChange={(e) => {
                        try {
                          handleChange(field.name, JSON.parse(e.target.value));
                        } catch {
                          handleChange(field.name, e.target.value);
                        }
                      }}
                      className="input-field font-mono text-xs"
                      rows={4}
                    />
                  ) : (
                    <input
                      type={field.type === "number" ? "number" : "text"}
                      value={String(form[field.name] ?? "")}
                      onChange={(e) =>
                        handleChange(
                          field.name,
                          field.type === "number" ? Number(e.target.value) : e.target.value
                        )
                      }
                      className="input-field"
                      required={field.required}
                    />
                  )}
                </div>
              ))}
              <select
                value={String(form.status ?? "active")}
                onChange={(e) => handleChange("status", e.target.value)}
                className="input-field"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            {uploadError && (
              <div className="mt-4 rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
                {uploadError}
              </div>
            )}
            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                disabled={saving || anyUploading}
                className="btn-primary flex-1"
              >
                {saving ? "Saving..." : anyUploading ? "Uploading..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-outline flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
