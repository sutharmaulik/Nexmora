"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createDocument, COLLECTIONS } from "@/services/firestore";
import { isConfigured } from "@/firebase/config";
import { Send, CheckCircle } from "lucide-react";
import { FirebaseError } from "firebase/app";

interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company?: string;
  service?: string;
  material?: string;
  size?: string;
  quantity?: string;
  timeline?: string;
}

interface InquiryFormProps {
  type?: "contact" | "product" | "service" | "project";
  relatedId?: string;
  relatedTitle?: string;
  defaultSubject?: string;
  rfq?: boolean;
}

function getInquiryError(err: unknown): string {
  if (err instanceof Error && err.message.includes("timed out")) {
    return err.message;
  }
  if (err instanceof Error && err.message === "Firebase is not configured") {
    return "Firebase is not configured. Contact the site administrator.";
  }
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "permission-denied":
        return "Cannot save inquiry (permission denied). Enable Firestore in Firebase Console and deploy firestore.rules.";
      case "unavailable":
        return "Database unavailable. Enable Firestore Database in Firebase Console.";
      case "failed-precondition":
        return "Database not ready. Create Firestore in Firebase Console → Build → Firestore Database.";
      default:
        return err.message;
    }
  }
  return "Failed to submit inquiry. Please try again.";
}

export function InquiryForm({
  type = "contact",
  relatedId,
  relatedTitle,
  defaultSubject = "",
  rfq = false,
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<InquiryFormData>();

  // Prefill from /contact?service=... links (read client-side to keep the form in the static HTML)
  useEffect(() => {
    if (!rfq) return;
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted) {
      setValue("service", wanted);
      setValue("subject", `Quote request: ${wanted}`);
    }
  }, [rfq, setValue]);

  const onSubmit = async (data: InquiryFormData) => {
    if (!isConfigured) {
      setError("Firebase is not configured. Cannot send inquiry.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const timeout = new Promise<never>((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(
                "Request timed out. Enable Firestore Database in Firebase Console (project: nexmora-2d307)."
              )
            ),
          12000
        )
      );

      const details = rfq
        ? ([
            ["Company", data.company],
            ["Service", data.service],
            ["Material", data.material],
            ["Size / thickness", data.size],
            ["Quantity", data.quantity],
            ["Required by", data.timeline],
          ] as const)
            .filter(([, v]) => v?.trim())
            .map(([k, v]) => `${k}: ${v!.trim()}`)
        : [];

      await Promise.race([
        createDocument(COLLECTIONS.inquiries, {
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone?.trim() || "",
          subject: data.subject?.trim() || (rfq ? `Quote request${data.service ? `: ${data.service}` : ""}` : ""),
          message: [...details, data.message.trim()].join("\n"),
          type,
          relatedId: relatedId || null,
          relatedTitle: relatedTitle || null,
          status: "new",
        }),
        timeout,
      ]);

      setSubmitted(true);
      reset();
    } catch (err) {
      console.error("Inquiry submit error:", err);
      setError(getInquiryError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="card-industrial flex flex-col items-center gap-4 p-8 text-center">
        <CheckCircle className="h-12 w-12 text-green-500" />
        <h3 className="text-xl font-semibold">Thank You!</h3>
        <p className="text-gray-400">Your inquiry has been submitted. We will contact you shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-outline text-sm">
          Send Another
        </button>
      </div>
    );
  }

  const field = (name: keyof InquiryFormData, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-gray-300">
        {label}
        {props.required && <span className="text-[#7db4ff]"> *</span>}
      </span>
      <input
        {...register(name, { required: props.required })}
        {...props}
        aria-invalid={!!errors[name]}
        className="input-field"
      />
      {errors[name] && <span role="alert" className="mt-1 block text-sm text-red-400">{label} is required.</span>}
    </label>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {field("name", "Your Name", { required: true, autoComplete: "name" })}
        {field("email", "Email", { required: true, type: "email", autoComplete: "email" })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {rfq ? field("company", "Company", { autoComplete: "organization" }) : field("subject", "Subject", { defaultValue: defaultSubject })}
        {rfq && (
          <>
            {field("service", "Service / Product Required")}
            {field("material", "Material", { placeholder: "e.g. SS 304, MS" })}
            {field("size", "Size / Thickness", { placeholder: "e.g. 2 mm, 1200 × 600" })}
            {field("quantity", "Quantity")}
            {field("timeline", "Required By")}
            {field("subject", "Subject", { defaultValue: defaultSubject })}
          </>
        )}
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-gray-300">
          {rfq ? "Requirement Details" : "Your Message"}<span className="text-[#7db4ff]"> *</span>
        </span>
        <textarea
          {...register("message", { required: true })}
          required
          rows={5}
          className="input-field resize-y"
        />
      </label>
      {rfq && <p className="text-sm text-gray-400">Have drawings? Submit this form, then email them to us with your name in the subject.</p>}
      {error && (
        <div role="alert" className="rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}
      <button type="submit" disabled={submitting} className="btn-primary w-full md:w-auto">
        <Send className="h-4 w-4" />
        {submitting ? "Sending..." : rfq ? "Request Quote" : "Submit Inquiry"}
      </button>
    </form>
  );
}
