"use client";

import { MessageCircle } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  const { settings } = useSettings();
  const number = settings.whatsapp?.replace(/\D/g, "") || "";
  if (!number) return null;

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${encodeURIComponent("Hello, I would like to inquire about your manufacturing services.")}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  );
}
