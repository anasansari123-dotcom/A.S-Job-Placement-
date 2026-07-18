"use client";

import { Card } from "@/components/ui/Card";
import {
  FileQuestion,
  Globe2,
  Mail,
  MessageSquareQuote,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type Stats = {
  inquiries: number;
  unreadInquiries: number;
  services: number;
  testimonials: number;
  faqs: number;
  countries: number;
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(() =>
        setStats({
          inquiries: 0,
          unreadInquiries: 0,
          services: 0,
          testimonials: 0,
          faqs: 0,
          countries: 0,
        })
      );
  }, []);

  const cards = [
    {
      label: "Total Inquiries",
      value: stats?.inquiries ?? "—",
      icon: Mail,
      href: "/admin/inquiries",
      color: "text-gold",
    },
    {
      label: "Unread",
      value: stats?.unreadInquiries ?? "—",
      icon: Users,
      href: "/admin/inquiries",
      color: "text-red-500",
    },
    {
      label: "Services",
      value: stats?.services ?? "—",
      icon: Sparkles,
      href: "/admin/services",
      color: "text-navy",
    },
    {
      label: "Countries",
      value: stats?.countries ?? "—",
      icon: Globe2,
      href: "/admin/countries",
      color: "text-navy",
    },
    {
      label: "Testimonials",
      value: stats?.testimonials ?? "—",
      icon: MessageSquareQuote,
      href: "/admin/testimonials",
      color: "text-navy",
    },
    {
      label: "FAQs",
      value: stats?.faqs ?? "—",
      icon: FileQuestion,
      href: "/admin/faqs",
      color: "text-navy",
    },
  ];

  const quickCreate = [
    { href: "/admin/inquiries", label: "Inquiry" },
    { href: "/admin/services", label: "Service" },
    { href: "/admin/countries", label: "Country" },
    { href: "/admin/testimonials", label: "Testimonial" },
    { href: "/admin/faqs", label: "FAQ" },
    { href: "/admin/settings", label: "Settings" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-navy dark:text-white">
        Dashboard Analytics
      </h1>
      <p className="mt-1 text-ink/60 dark:text-slate-400">
        Live counts from MongoDB. Open any module to create, edit, or delete.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href}>
            <Card className="h-full">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-ink/60 dark:text-slate-400">
                    {c.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-navy dark:text-white">
                    {c.value}
                  </p>
                </div>
                <c.icon className={`h-8 w-8 ${c.color}`} />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-8" hover={false}>
        <h2 className="font-display text-xl font-semibold text-navy dark:text-white">
          Manage Content (CRUD)
        </h2>
        <p className="mt-1 text-sm text-ink/60">
          Jump to any module — each supports Create, Read, Update, Delete.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {quickCreate.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-400"
            >
              <Plus className="h-4 w-4 text-gold" />
              {a.label}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
