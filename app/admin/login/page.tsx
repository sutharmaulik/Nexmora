"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { useAuthContext } from "@/components/admin/AuthProvider";
import { isConfigured } from "@/firebase/config";
import { FirebaseError } from "firebase/app";

function getLoginErrorMessage(err: unknown): string {
  if (err instanceof Error && err.message === "Firebase is not configured") {
    return "Firebase is not configured. Add your credentials to .env.local and restart the dev server.";
  }
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/invalid-email":
        return "Invalid email address format.";
      case "auth/user-not-found":
      case "auth/invalid-credential":
        return "No account found with this email/password. Create the user in Firebase Console → Authentication → Users.";
      case "auth/wrong-password":
        return "Incorrect password.";
      case "auth/too-many-requests":
        return "Too many attempts. Try again later.";
      case "auth/invalid-api-key":
      case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
        return "Invalid Firebase API key. Check NEXT_PUBLIC_FIREBASE_API_KEY in .env.local.";
      case "auth/configuration-not-found":
        return "Email/Password sign-in is not enabled. In Firebase Console → nexmora-2d307 → Authentication → click Get started → Sign-in method → enable Email/Password → Save. Then add a user under Users.";
      default:
        return err.message || "Login failed. Check Firebase setup.";
    }
  }
  return "Invalid email or password";
}

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, user, resetPassword } = useAuthContext();
  const [notice, setNotice] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/admin");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await login(email.trim(), password);
      router.push("/admin");
    } catch (err) {
      setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setNotice("");
    if (!email.trim()) {
      setError("Enter your admin email above, then click Forgot password.");
      return;
    }
    setLoading(true);
    // Same message whether or not the account exists, so emails cannot be probed
    const sent = "If an admin account exists for this email, a password reset link has been sent. Check your inbox and spam folder.";
    try {
      await resetPassword(email.trim());
      setNotice(sent);
    } catch (err) {
      if (err instanceof FirebaseError && err.code === "auth/user-not-found") setNotice(sent);
      else setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#071426] px-4">
      <div className="card-industrial w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 w-fit rounded-md bg-white p-3">
            <Image src="/logo-full.jpg" alt="Nexmora Engineering" width={220} height={124} priority />
          </div>
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-500">Secure access to Nexmora dashboard</p>
        </div>
        {!isConfigured && (
          <div className="mb-4 rounded-lg border border-amber-500/50 bg-amber-500/10 p-4 text-sm text-amber-200">
            <p className="font-semibold text-amber-400">Firebase not connected</p>
            <p className="mt-1 text-gray-400">
              Copy <code className="text-amber-300">.env.example</code> to{" "}
              <code className="text-amber-300">.env.local</code>, add your Firebase keys, then run{" "}
              <code className="text-amber-300">npm run dev</code> again.
            </p>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="input-field pl-10"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="input-field pl-10"
              required
            />
          </div>
          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={loading}
              className="text-sm text-[#7db4ff] hover:underline disabled:opacity-60"
            >
              Forgot password?
            </button>
          </div>
          {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
          {notice && <p role="status" className="text-sm text-green-400">{notice}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Please wait..." : "Sign In"}
          </button>
        </form>
        <Link href="/" className="mt-6 block text-center text-sm text-gray-500 hover:text-[#7db4ff]">
          ← Back to Website
        </Link>
      </div>
    </div>
  );
}
