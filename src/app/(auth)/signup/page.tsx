"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: normalizedName, email: normalizedEmail, password }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? "Signup failed");
      setLoading(false);
      return;
    }

    const login = await signIn("credentials", {
      email: normalizedEmail,
      password,
      redirect: false,
    });

    setLoading(false);
    if (login?.error || !login?.ok) {
      setError("Signup succeeded, but automatic login failed. Please sign in manually.");
      return;
    }

    router.push("/colleges");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-white border rounded-xl p-6">
        <h1 className="text-xl font-bold">Create an account</h1>
        <p className="text-sm text-gray-500 mt-1">It only takes a minute.</p>

        <form onSubmit={onSubmit} className="space-y-3 mt-5">
          <Field label="Name">
            <input required value={name} onChange={(e) => setName(e.target.value)} className={inp} />
          </Field>
          <Field label="Email">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inp} />
          </Field>
          <Field label="Password (min 8 chars)">
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={inp} />
          </Field>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating…" : "Sign up"}
          </Button>
        </form>

        <p className="text-sm text-center mt-5 text-gray-600">
          Already have an account? <Link href="/login" className="text-brand-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

const inp = "h-10 w-full px-3 rounded-md border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-gray-600">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
