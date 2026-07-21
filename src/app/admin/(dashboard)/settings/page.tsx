"use client";

import { Field, fieldClass } from "@/components/features/admin/AdminModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";

type SettingsForm = {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
};

const empty: SettingsForm = {
  name: "",
  tagline: "",
  phone: "",
  email: "",
  address: "",
  workingHours: "",
  facebook: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  metaTitle: "",
  metaDescription: "",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SettingsForm>(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      setForm({ ...empty, ...data.settings });
    } catch {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      setForm({ ...empty, ...data.settings });
      toast.success("Settings saved");
    } catch {
      toast.error("Could not save settings");
    } finally {
      setSaving(false);
    }
  };

  const resetDefaults = async () => {
    if (!confirm("Reset settings to default values?")) return;
    setForm({
      name: "AS JOB PLACEMENT & FINANCE",
      tagline: "Your Career, Our Support",
      phone: "+91 9027898507",
      email: "placementasjob@gmail.com",
      address:
        "Mapple Complex, Office No.11, Ansari Road, Muzaffarnagar, Uttar Pradesh 251002",
      workingHours: "Mon – Sat: 10:00 AM – 7:00 PM",
      facebook: "https://www.facebook.com/share/1EeKmsyxB6/",
      instagram: "https://www.instagram.com/a_s_visa_consultancy",
      linkedin:
        "https://www.linkedin.com/in/as-job-placement-visa-advisor-bba686423",
      youtube: "",
      metaTitle: "AS JOB PLACEMENT & FINANCE | Visa, Passport & Work Permit",
      metaDescription:
        "Trusted Visa Assistance, Passport Services, Work Permits and Immigration Consultation.",
    });
    toast.success("Form reset — click Save to apply");
  };

  if (loading) {
    return <p className="text-sm text-ink/50">Loading settings...</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy dark:text-white">
            Website Settings
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Update contact info, social links, and SEO defaults.
          </p>
        </div>
        <Button variant="outline" onClick={resetDefaults}>
          Reset Defaults
        </Button>
      </div>

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        <Card hover={false}>
          <h2 className="mb-4 font-display text-lg font-semibold text-navy dark:text-white">
            Business Information
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Business Name">
              <input
                className={fieldClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field label="Tagline">
              <input
                className={fieldClass}
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </Field>
            <Field label="Phone">
              <input
                className={fieldClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                className={fieldClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>
            <Field label="Working Hours">
              <input
                className={fieldClass}
                value={form.workingHours}
                onChange={(e) =>
                  setForm({ ...form, workingHours: e.target.value })
                }
              />
            </Field>
            <div className="md:col-span-2">
              <Field label="Address">
                <textarea
                  rows={2}
                  className={fieldClass}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </Field>
            </div>
          </div>
        </Card>

        <Card hover={false}>
          <h2 className="mb-4 font-display text-lg font-semibold text-navy dark:text-white">
            Social Media
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(
              [
                ["facebook", "Facebook"],
                ["instagram", "Instagram"],
                ["linkedin", "LinkedIn"],
                ["youtube", "YouTube"],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <input
                  className={fieldClass}
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                />
              </Field>
            ))}
          </div>
        </Card>

        <Card hover={false}>
          <h2 className="mb-4 font-display text-lg font-semibold text-navy dark:text-white">
            SEO Settings
          </h2>
          <div className="space-y-4">
            <Field label="Meta Title">
              <input
                className={fieldClass}
                value={form.metaTitle}
                onChange={(e) =>
                  setForm({ ...form, metaTitle: e.target.value })
                }
              />
            </Field>
            <Field label="Meta Description">
              <textarea
                rows={3}
                className={fieldClass}
                value={form.metaDescription}
                onChange={(e) =>
                  setForm({ ...form, metaDescription: e.target.value })
                }
              />
            </Field>
          </div>
        </Card>

        <Button type="submit" variant="gold" size="lg" loading={saving}>
          Save Settings
        </Button>
      </form>
    </div>
  );
}
