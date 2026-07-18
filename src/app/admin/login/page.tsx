"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SITE } from "@/lib/constants";
import { loginSchema, type LoginFormValues } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Login failed");
      toast.success("Welcome back!");
      router.push("/admin");
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-gradient p-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 shadow-soft-lg dark:bg-navy-800">
        <div className="mb-8 text-center">
          <Image
            src="/images/logo.png"
            alt={SITE.name}
            width={72}
            height={72}
            className="mx-auto rounded-full ring-2 ring-gold/40"
          />
          <h1 className="mt-4 font-display text-2xl font-bold text-navy dark:text-white">
            Admin Login
          </h1>
          <p className="mt-1 text-sm text-ink/60 dark:text-slate-400">
            {SITE.shortName} Dashboard
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="admin@asjobplacement.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button
            type="submit"
            variant="gold"
            className="w-full"
            loading={isSubmitting}
          >
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
