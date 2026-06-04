"use client";

import { signIn } from "next-auth/react";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "loading" | "sent" | "error";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    const res = await signIn("resend", {
      email,
      redirect: false,
    });

    if (res?.error) {
      setStatus("error");
    } else {
      setStatus("sent");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <div className="w-9 h-9 rounded-lg bg-foreground mb-6" />
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-foreground opacity-50">
            Enter your email to sign in or create an account.
          </p>
        </div>

        {status === "sent" ? (
          <div className="rounded-xl border border-(--foreground)/10 bg-(--foreground)/5 px-5 py-4">
            <p className="text-sm font-medium text-foreground">
              Check your inbox
            </p>
            <p className="mt-1 text-sm text-foreground opacity-50">
              We sent a sign-in link to{" "}
              <span className="font-medium opacity-100">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setEmail("");
              }}
              className="mt-4 text-xs text-foreground opacity-40 hover:opacity-70 transition-opacity"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              ref={inputRef}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-(--foreground)/15 bg-(--foreground)/5 px-4 py-2.5 text-sm text-foreground placeholder:text-(--foreground)/30 outline-none focus:border-(--foreground)/40 transition-colors"
            />

            {status === "error" && (
              <p className="text-xs text-red-500">
                Something went wrong. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading" || !email}
              className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending…" : "Continue with email"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
