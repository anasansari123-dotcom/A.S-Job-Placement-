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
import { Plus, Star } from "lucide-react";
import Image from "next/image";
import { FormEvent, useState } from "react";

type Testimonial = {
  _id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
  active: boolean;
};

const empty = {
  name: "",
  role: "",
  rating: 5,
  comment: "",
  image: "",
  active: true,
};

export default function AdminTestimonialsPage() {
  const { items, loading, saving, deletingId, create, update, remove } =
    useAdminCrud<Testimonial>("/api/admin/testimonials");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditId(null);
    setForm(empty);
    setOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditId(item._id);
    setForm({
      name: item.name,
      role: item.role,
      rating: item.rating,
      comment: item.comment,
      image: item.image,
      active: item.active,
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
            Testimonials
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Manage client reviews shown on the website.
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Review
        </Button>
      </div>

      <div className="mt-8 space-y-4">
        {loading && <p className="text-sm text-ink/50">Loading...</p>}
        {!loading && items.length === 0 && (
          <Card hover={false}>
            <p className="text-ink/60">No testimonials yet.</p>
          </Card>
        )}
        {items.map((t) => (
          <Card key={t._id} hover={false} className="flex flex-wrap gap-4">
            <Image
              src={t.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"}
              alt={t.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-1 font-semibold text-navy dark:text-white">
                {t.name}{" "}
                <span className="font-normal text-gold">· {t.role}</span>
              </p>
              <p className="mt-1 text-sm text-ink/65 dark:text-slate-300">
                {t.comment}
              </p>
            </div>
            <AdminActions
              onEdit={() => openEdit(t)}
              onDelete={() => remove(t._id)}
              deleting={deletingId === t._id}
            />
          </Card>
        ))}
      </div>

      <AdminModal
        open={open}
        onClose={() => setOpen(false)}
        title={editId ? "Edit Testimonial" : "Add Testimonial"}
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
          <Field label="Role / Service">
            <input
              required
              className={fieldClass}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </Field>
          <Field label="Rating (1-5)">
            <input
              type="number"
              min={1}
              max={5}
              className={fieldClass}
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
            />
          </Field>
          <Field label="Comment">
            <textarea
              required
              rows={4}
              className={fieldClass}
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
            />
          </Field>
          <Field label="Photo URL">
            <input
              className={fieldClass}
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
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
