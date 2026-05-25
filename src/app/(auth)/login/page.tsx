"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [callbackUrl, setCallbackUrl] = useState("/colleges");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setCallbackUrl(sp.get("callbackUrl") ?? "/colleges");
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const normalizedEmail = email.trim().toLowerCase();
    const res = await signIn("credentials", {
      email: normalizedEmail,
      password,
      redirect: false,
    });

    setLoading(false);
    if (res?.error) setError("Invalid email or password");
    else router.push(callbackUrl);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-white border rounded-xl p-6">
        <h1 className="text-xl font-bold">Login</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back.</p>

        <form onSubmit={onSubmit} className="space-y-3 mt-5">
          <Field label="Email">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inp} />
          </Field>
          <Field label="Password">
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={inp} />
          </Field>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <div className="relative my-5">
          <hr />
          <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white px-2 text-xs text-gray-500">or</span>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => signIn("google", { callbackUrl })}
        >
          Continue with Google
        </Button>

        <p className="text-sm text-center mt-5 text-gray-600">
          No account? <Link href="/signup" className="text-brand-600 hover:underline">Sign up</Link>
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
