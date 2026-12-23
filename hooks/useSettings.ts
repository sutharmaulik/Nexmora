"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/firebase/config";
import { COLLECTIONS, SETTINGS_DOC_ID } from "@/services/firestore";
import type { SiteSettings } from "@/utils/types";

const defaultSettings: SiteSettings = {
  companyName: "Nexmora Engineering",
  tagline: "Precision Metal Fabrication & Manufacturing",
  email: "nexmoraengineering@gmail.com",
  phone: "+91 96386 55738",
  whatsapp: "919638655738",
  address:
    "Palanpur: 5, Gurukrupa Society, Part-3, near Angola Road, Hanuman Tekri, Abu Highway, Palanpur 385001\n\nAhmedabad: Nexmora Engineering, S.R. Farm, 5, near Star Box Cricket, Ahmedabad, Gujarat 382501",
  businessHours: "Mon - Sat: 9:00 AM - 6:00 PM",
};

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    const ref = doc(db, COLLECTIONS.settings, SETTINGS_DOC_ID);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setSettings({ ...defaultSettings, ...snap.data() } as SiteSettings);
        }
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsub;
  }, []);

  return { settings, loading };
}
