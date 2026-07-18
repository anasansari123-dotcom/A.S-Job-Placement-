"use client";

import { COUNTRIES, SERVICES } from "@/lib/constants";
import { inquirySchema, type InquiryFormValues } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Option = { slug: string; title?: string; name?: string };

export function InquiryForm({
  defaultService,
  compact,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  const [services, setServices] = useState<Option[]>(
    SERVICES.map((s) => ({ slug: s.slug, title: s.title }))
  );
  const [countries, setCountries] = useState<Option[]>(
    COUNTRIES.map((c) => ({ slug: c.slug, name: c.name }))
  );

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        if (data.services?.length) setServices(data.services);
        if (data.countries?.length) setCountries(data.countries);
      })
      .catch(() => {});
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { service: defaultService || "" },
  });

  const onSubmit = async (data: InquiryFormValues) => {
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Inquiry submitted! We will contact you soon.");
      reset();
    } catch {
      toast.error("Something went wrong. Please call us directly.");
    }
  };

  return (
    <form
      id="inquiry"
      onSubmit={handleSubmit(onSubmit)}
      className={compact ? "space-y-3" : "space-y-4"}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="name"
          label="Full Name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          id="phone"
          label="Phone"
          placeholder="+91 XXXXX XXXXX"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
            Service
          </label>
          <select
            className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
            {...register("service")}
          >
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title || s.name}>
                {s.title || s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
            Country
          </label>
          <select
            className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
            {...register("country")}
          >
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.name || c.title}>
                {c.name || c.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Textarea
        id="message"
        label="Message"
        placeholder="Tell us about your requirements..."
        error={errors.message?.message}
        {...register("message")}
      />
      <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="w-full">
        Submit Inquiry
      </Button>
    </form>
  );
}
