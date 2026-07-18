"use client";

import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  FileQuestion,
  Globe2,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import toast from "react-hot-toast";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/countries", label: "Countries", icon: Globe2 },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/faqs", label: "FAQs", icon: FileQuestion },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("Logged out");
    router.push("/admin/login");
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-surface dark:bg-navy-900">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 transform border-r border-navy/10 bg-navy text-white transition lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="text-sm font-bold">AS Admin</p>
            <p className="text-[10px] text-gold">{SITE.shortName}</p>
          </div>
        </div>
        <nav className="space-y-1 p-4">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  active
                    ? "bg-gold text-navy"
                    : "text-white/80 hover:bg-white/5 hover:text-gold"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
          <button
            onClick={logout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </nav>
      </aside>

      {open && (
        <button
          className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-navy/10 bg-white/90 px-4 backdrop-blur dark:bg-navy-800/90 lg:px-8">
          <button
            className="rounded-lg p-2 text-navy lg:hidden dark:text-white"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            {open ? <X /> : <Menu />}
          </button>
          <p className="font-display font-semibold text-navy dark:text-white">
            Admin Dashboard
          </p>
          <Link
            href="/"
            className="text-sm font-medium text-gold hover:underline"
            target="_blank"
          >
            View Site
          </Link>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
