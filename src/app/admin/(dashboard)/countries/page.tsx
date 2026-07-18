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
import Image from "next/image";
import { FormEvent, useState } from "react";

type Country = {
  _id: string;
  slug: string;
  name: string;
  code: string;
  description: string;
  image: string;
  active: boolean;
  order: number;
};

const empty = {
  name: "",
  code: "",
  description: "",
  image: "",
  slug: "",
  active: true,
  order: 0,
};

export default function AdminCountriesPage() {
  const { items, loading, saving, deletingId, create, update, remove } =
    useAdminCrud<Country>("/api/admin/countries");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditId(null);
    setForm({ ...empty, order: items.length });
    setOpen(true);
  };

  const openEdit = (item: Country) => {
    setEditId(item._id);
    setForm({
      name: item.name,
      code: item.code,
      description: item.description,
      image: item.image,
      slug: item.slug,
      active: item.active,
      order: item.order,
    });
    setOpen(true);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = editId ? await update(editId, form) : await create(form);
    if (ok) setOpen(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy dark:text-white">
            Countries Management
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Manage destinations shown on the website.
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Country
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading && <p className="text-sm text-ink/50">Loading...</p>}
        {!loading && items.length === 0 && (
          <Card hover={false}>
            <p className="text-ink/60">No countries yet.</p>
          </Card>
        )}
        {items.map((c) => (
          <Card key={c._id} hover={false}>
            <div className="mb-3 flex items-center gap-3">
              {c.code && (
                <Image
                  src={`https://flagcdn.com/w80/${c.code}.png`}
                  alt={c.name}
                  width={40}
                  height={28}
                  className="rounded shadow"
                />
              )}
              <div>
                <h3 className="font-semibold text-navy dark:text-white">
                  {c.name}
                </h3>
                <p className="text-xs text-ink/40">
                  {c.code?.toUpperCase()} · {c.active ? "Active" : "Hidden"}
                </p>
              </div>
            </div>
            <p className="line-clamp-2 text-xs text-ink/60">{c.description}</p>
            <div className="mt-3">
              <AdminActions
                onEdit={() => openEdit(c)}
                onDelete={() => remove(c._id)}
                deleting={deletingId === c._id}
              />
            </div>
          </Card>
        ))}
      </div>

      <AdminModal
        open={open}
        onClose={() => setOpen(false)}
        title={editId ? "Edit Country" : "Add Country"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Country Name">
            <input
              required
              className={fieldClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Flag Code (e.g. ca, in)">
              <input
                required
                className={fieldClass}
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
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
          <Field label="Description">
            <textarea
              required
              rows={3}
              className={fieldClass}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </Field>
          <Field label="Image URL">
            <input
              className={fieldClass}
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
            />
          </Field>
          <Field label="Slug (optional)">
            <input
              className={fieldClass}
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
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
