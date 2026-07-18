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

type Service = {
  _id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  active: boolean;
  order: number;
};

const empty = {
  title: "",
  description: "",
  icon: "Globe2",
  href: "",
  slug: "",
  active: true,
  order: 0,
};

export default function AdminServicesPage() {
  const { items, loading, saving, deletingId, create, update, remove } =
    useAdminCrud<Service>("/api/admin/services");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditId(null);
    setForm({ ...empty, order: items.length });
    setOpen(true);
  };

  const openEdit = (item: Service) => {
    setEditId(item._id);
    setForm({
      title: item.title,
      description: item.description,
      icon: item.icon,
      href: item.href,
      slug: item.slug,
      active: item.active,
      order: item.order,
    });
    setOpen(true);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = editId
      ? await update(editId, form)
      : await create(form);
    if (ok) setOpen(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy dark:text-white">
            Services Management
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Create, edit, and delete website services.
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Service
        </Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {loading && <p className="text-sm text-ink/50">Loading...</p>}
        {!loading && items.length === 0 && (
          <Card hover={false}>
            <p className="text-ink/60">No services yet. Add your first service.</p>
          </Card>
        )}
        {items.map((s) => (
          <Card key={s._id} hover={false}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-gold">Order #{s.order}</p>
                <h3 className="font-display text-lg font-semibold text-navy dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-ink/65 dark:text-slate-300">
                  {s.description}
                </p>
                <p className="mt-2 text-xs text-ink/40">
                  {s.slug} · {s.icon} · {s.active ? "Active" : "Hidden"}
                </p>
              </div>
              <AdminActions
                onEdit={() => openEdit(s)}
                onDelete={() => remove(s._id)}
                deleting={deletingId === s._id}
              />
            </div>
          </Card>
        ))}
      </div>

      <AdminModal
        open={open}
        onClose={() => setOpen(false)}
        title={editId ? "Edit Service" : "Add Service"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Title">
            <input
              required
              className={fieldClass}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </Field>
          <Field label="Description">
            <textarea
              required
              rows={3}
              className={fieldClass}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Icon (Lucide name)">
              <input
                className={fieldClass}
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
              />
            </Field>
            <Field label="Order">
              <input
                type="number"
                className={fieldClass}
                value={form.order}
                onChange={(e) =>
                  setForm({ ...form, order: Number(e.target.value) })
                }
              />
            </Field>
          </div>
          <Field label="Slug (optional)">
            <input
              className={fieldClass}
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </Field>
          <Field label="Link / Href">
            <input
              className={fieldClass}
              value={form.href}
              onChange={(e) => setForm({ ...form, href: e.target.value })}
            />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            Active
          </label>
          <Button type="submit" variant="gold" className="w-full" loading={saving}>
            {editId ? "Update" : "Create"}
          </Button>
        </form>
      </AdminModal>
    </div>
  );
}
