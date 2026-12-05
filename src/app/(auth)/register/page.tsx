"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useState } from "react";
import { registerSchema, type RegisterInput } from "@/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoogleButton } from "@/components/auth/google-button";

function safeNextPath(raw: string | null): string | null {
  if (!raw) return null;
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return null;
}

function RegisterPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterInput) {
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) { setError(json.error?.message ?? "Registration failed"); return; }
    router.push(nextPath ?? "/dashboard");
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center">
        <h2 className="text-3xl font-black tracking-tight" style={{ color: "#08254B" }}>Create your account</h2>
        <p className="text-gray-500 text-sm font-medium">Join UrRoute and start earning rewards</p>
      </div>

      <GoogleButton redirectTo={nextPath ?? "/dashboard"} />

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">or register with email</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-gray-700 font-bold">Full name</Label>
          <Input
            id="fullName"
            {...register("fullName")}
            placeholder="Ada Lovelace"
            className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
          />
          {errors.fullName && (
            <p className="text-xs font-semibold text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-700 font-bold">Email</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="ada@example.com"
            className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
          />
          {errors.email && (
            <p className="text-xs font-semibold text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-gray-700 font-bold">Phone <span className="text-gray-400 font-medium">(optional)</span></Label>
          <Input
            id="phone"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
          />
          {errors.phone && (
            <p className="text-xs font-semibold text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-gray-700 font-bold">Password</Label>
          <Input
            id="password"
            type="password"
            {...register("password")}
            placeholder="Min. 8 characters"
            className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
          />
          {errors.password && (
            <p className="text-xs font-semibold text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="referralCode" className="text-gray-700 font-bold">Referral code <span className="text-gray-400 font-medium">(optional)</span></Label>
          <Input
            id="referralCode"
            {...register("referralCode")}
            placeholder="ABCD12"
            className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
          />
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600 font-semibold mt-2">
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full h-12 font-black rounded-xl shadow-md hover:shadow-lg transition-all mt-6"
          style={{ backgroundColor: "#F6B21A", color: "#08254B" }}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <div className="pt-2 flex justify-between">
        <p className="text-sm font-medium text-gray-500">
          Running a fleet?{" "}
          <Link href="/register/operator" className="font-bold hover:underline transition-all" style={{ color: "#08254B" }}>
            Register as Operator
          </Link>
        </p>
        <p className="text-sm font-medium text-gray-500">
          Have an account?{" "}
          <Link href={nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login"} className="font-bold hover:underline transition-all" style={{ color: "#08254B" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-gray-500">Loading…</div>}>
      <RegisterPageInner />
    </Suspense>
  );
}
