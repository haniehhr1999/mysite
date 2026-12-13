"use client";

import { FormEvent, Suspense, useState } from "react";
import { useLocale } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, LockKeyhole } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

function AdminLoginForm() {
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !data.success) {
        throw new Error(data.message || "رمز عبور نادرست است");
      }

      toast.success("وارد شدید");
      const next = searchParams.get("next");
      const fallback = `/${locale}/hanieh-manager`;
      router.replace(next && next.includes("/hanieh-manager") ? next : fallback);
      router.refresh();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <LockKeyhole className="size-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground">ورود به پنل ادمین</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            برای دسترسی، رمز عبور را وارد کنید.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="admin-password" className="text-xs">
            رمز عبور
          </Label>
          <Input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
            placeholder="••••••"
            className="h-10 bg-muted/40"
          />
        </div>

        <Button type="submit" className="w-full gap-1.5" disabled={loading}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : null}
          ورود
        </Button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div
      dir="rtl"
      className="admin-panel flex min-h-screen items-center justify-center bg-muted/40 px-4"
    >
      <Suspense
        fallback={
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            در حال آماده‌سازی...
          </div>
        }
      >
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
