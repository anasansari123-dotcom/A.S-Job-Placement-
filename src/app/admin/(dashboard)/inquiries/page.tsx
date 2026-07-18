"use client";

import {
  AdminActions,
  AdminModal,
  Field,
  fieldClass,
} from "@/components/features/admin/AdminModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAdminCrud } from "@/hooks/useAdminCrud";
import { Plus } from "lucide-react";
import { FormEvent, useState } from "react";

type Inquiry = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service?: string;
  country?: string;
  message: string;
  status: string;
  source: string;
  createdAt: string;
};

const empty = {
  name: "",
  email: "",
  phone: "",
  service: "",
  country: "",
  message: "",
  status: "new",
  source: "inquiry",
};

export default function AdminInquiriesPage() {
  const { items, loading, saving, deletingId, create, update, remove } =
    useAdminCrud<Inquiry>("/api/admin/inquiries");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditId(null);
    setForm(empty);
    setOpen(true);
  };

  const openEdit = (item: Inquiry) => {
    setEditId(item._id);
    setForm({
      name: item.name,
      email: item.email,
      phone: item.phone,
      service: item.service || "",
      country: item.country || "",
      message: item.message,
      status: item.status,
      source: item.source,
    });
    setOpen(true);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = editId ? await update(editId, form) : await create(form);
    if (ok) setOpen(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await update(id, { status });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy dark:text-white">
            Inquiries
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Create, edit, update status, and delete inquiries.
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Inquiry
        </Button>
      </div>

      <div className="mt-8 space-y-4">
        {loading && <p className="text-sm text-ink/50">Loading inquiries...</p>}
        {!loading && items.length === 0 && (
          <Card hover={false}>
            <p className="text-ink/60">No inquiries yet.</p>
          </Card>
        )}
        {items.map((inq) => (
          <Card key={inq._id} hover={false}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold text-navy dark:text-white">
                  {inq.name}
                </p>
                <p className="text-sm text-ink/60">
                  {inq.email} · {inq.phone}
                </p>
                <p className="mt-1 text-xs text-gold">
                  {inq.service || "General"}
                  {inq.country ? ` · ${inq.country}` : ""} · {inq.source}
                  {inq.createdAt
                    ? ` · ${new Date(inq.createdAt).toLocaleString()}`
                    : ""}
                </p>
                <p className="mt-3 text-sm text-ink/75 dark:text-slate-300">
                  {inq.message}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <select
                  value={inq.status}
                  onChange={(e) => updateStatus(inq._id, e.target.value)}
                  className="rounded-lg border border-navy/15 bg-white px-3 py-2 text-sm dark:bg-navy-800"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
                <AdminActions
                  onEdit={() => openEdit(inq)}
                  onDelete={() => remove(inq._id)}
                  deleting={deletingId === inq._id}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <AdminModal
        open={open}
        onClose={() => setOpen(false)}
        title={editId ? "Edit Inquiry" : "Add Inquiry"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Name">
            <input
              required
              className={fieldClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Email">
              <input
                required
                type="email"
                className={fieldClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>
            <Field label="Phone">
              <input
                required
                className={fieldClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Service">
              <input
                className={fieldClass}
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              />
            </Field>
            <Field label="Country">
              <input
                className={fieldClass}
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Message">
            <textarea
              required
              rows={4}
              className={fieldClass}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Status">
              <select
                className={fieldClass}
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>
            </Field>
            <Field label="Source">
              <select
                className={fieldClass}
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
              >
                <option value="inquiry">Inquiry</option>
                <option value="contact">Contact</option>
                <option value="consultation">Consultation</option>
              </select>
            </Field>
          </div>
          <Button type="submit" variant="gold" className="w-full" loading={saving}>
            {editId ? "Update" : "Create"}
          </Button>
        </form>
      </AdminModal>
    </div>
  );
}
