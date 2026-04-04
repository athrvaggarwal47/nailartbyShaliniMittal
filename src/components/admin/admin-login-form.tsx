"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="glass-panel-strong mx-auto w-full max-w-md rounded-[34px] border p-8">
      <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Admin panel</p>
      <h1 className="headline mt-4 text-4xl">Secure login</h1>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
        Sign in to manage products, upload new nail sets, and review incoming orders.
      </p>
      <p className="mt-5 rounded-2xl bg-white/55 px-4 py-3 text-sm text-[var(--muted)] dark:bg-white/8">
        Admin login: <span className="font-semibold text-foreground">admin@nailartbyshalini.com</span> /
        <span className="font-semibold text-foreground"> NailArt@2024!</span>
      </p>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setError(null);

          startTransition(async () => {
            const response = await fetch("/api/admin/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(form),
            });

            const data = (await response.json()) as { error?: string };

            if (!response.ok) {
              setError(data.error ?? "Login failed.");
              return;
            }

            router.push("/admin");
            router.refresh();
          });
        }}
      >
        <input
          className="input-base"
          type="text"
          placeholder="Username or email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
        />
        <input
          className="input-base"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) =>
            setForm((current) => ({ ...current, password: event.target.value }))
          }
        />
        <button
          type="submit"
          disabled={pending}
          className="btn-primary w-full rounded-full px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Signing in..." : "Login"}
        </button>
        {error ? <p className="text-sm text-rose-600 dark:text-rose-300">{error}</p> : null}
      </form>
    </div>
  );
}
