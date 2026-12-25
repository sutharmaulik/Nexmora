"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/firebase/config";
import { COLLECTIONS, SETTINGS_DOC_ID } from "@/services/firestore";
import { uploadImage } from "@/services/storage";
import { getSettings } from "@/services/firestore";
import type { SiteSettings } from "@/utils/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings().then((s) => s && setSettings(s));
  }, []);

  const handleChange = (path: string, value: string) => {
    if (path.startsWith("seo.")) {
      const key = path.split(".")[1];
      setSettings((prev) => ({
        ...prev,
        seo: { ...prev.seo, [key]: value },
      }));
    } else if (path.startsWith("about.")) {
      const key = path.split(".")[1];
      setSettings((prev) => ({
        ...prev,
        about: { ...prev.about, [key]: value },
      }));
    } else if (path.startsWith("social.")) {
      const key = path.split(".")[1];
      setSettings((prev) => ({
        ...prev,
        socialMedia: { ...prev.socialMedia, [key]: value },
      }));
    } else {
      setSettings((prev) => ({ ...prev, [path]: value }));
    }
  };

  const handleLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file, "settings");
      setSettings((prev) => ({ ...prev, logoUrl: url }));
    } catch (err) {
      alert(err instanceof Error ? `Upload failed: ${err.message}` : "Image upload failed");
    }
  };

  const handleHero = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file, "settings");
      setSettings((prev) => ({ ...prev, heroImageUrl: url }));
    } catch (err) {
      alert(err instanceof Error ? `Upload failed: ${err.message}` : "Image upload failed");
    }
  };

  const handleSave = async () => {
    if (!db) {
      alert("Firebase is not configured. Add credentials to .env.local");
      return;
    }
    setSaving(true);
    try {
      await setDoc(doc(db, COLLECTIONS.settings, SETTINGS_DOC_ID), settings, { merge: true });
      alert("Settings saved!");
    } catch {
      alert("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h2 className="mb-6 text-2xl font-bold">Website Settings</h2>
      <div className="card-industrial space-y-4 p-6">
        <div>
          <label className="text-sm text-gray-400">Company Name</label>
          <input
            value={settings.companyName || ""}
            onChange={(e) => handleChange("companyName", e.target.value)}
            className="input-field mt-1"
          />
        </div>
        <div>
          <label className="text-sm text-gray-400">Tagline</label>
          <input
            value={settings.tagline || ""}
            onChange={(e) => handleChange("tagline", e.target.value)}
            className="input-field mt-1"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input value={settings.email || ""} onChange={(e) => handleChange("email", e.target.value)} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm text-gray-400">Phone</label>
            <input value={settings.phone || ""} onChange={(e) => handleChange("phone", e.target.value)} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm text-gray-400">WhatsApp Number</label>
            <input value={settings.whatsapp || ""} onChange={(e) => handleChange("whatsapp", e.target.value)} className="input-field mt-1" />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-400">Address</label>
          <textarea value={settings.address || ""} onChange={(e) => handleChange("address", e.target.value)} className="input-field mt-1" rows={2} />
        </div>
        <div>
          <label className="text-sm text-gray-400">Business Hours</label>
          <input value={settings.businessHours || ""} onChange={(e) => handleChange("businessHours", e.target.value)} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-400">Google Map Embed URL</label>
          <input value={settings.mapEmbedUrl || ""} onChange={(e) => handleChange("mapEmbedUrl", e.target.value)} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-400">Company Logo</label>
          <input type="file" accept="image/*" onChange={handleLogo} className="input-field mt-1" />
          {settings.logoUrl && (
            <div className="relative mt-2 h-16 w-16">
              <Image src={settings.logoUrl} alt="Logo" fill className="object-contain" />
            </div>
          )}
        </div>
        <div>
          <label className="text-sm text-gray-400">Hero Background Image</label>
          <input type="file" accept="image/*" onChange={handleHero} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-400">Company Overview</label>
          <textarea value={settings.about?.overview || ""} onChange={(e) => handleChange("about.overview", e.target.value)} className="input-field mt-1" rows={4} />
        </div>
        <div>
          <label className="text-sm text-gray-400">SEO Title</label>
          <input value={settings.seo?.title || ""} onChange={(e) => handleChange("seo.title", e.target.value)} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-400">SEO Description</label>
          <textarea value={settings.seo?.description || ""} onChange={(e) => handleChange("seo.description", e.target.value)} className="input-field mt-1" rows={2} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {(["facebook", "instagram", "linkedin", "twitter", "youtube"] as const).map((s) => (
            <div key={s}>
              <label className="text-sm capitalize text-gray-400">{s}</label>
              <input
                value={settings.socialMedia?.[s] || ""}
                onChange={(e) => handleChange(`social.${s}`, e.target.value)}
                className="input-field mt-1"
              />
            </div>
          ))}
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
