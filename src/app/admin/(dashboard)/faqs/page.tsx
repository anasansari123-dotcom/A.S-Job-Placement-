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

type Faq = {
  _id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  active: boolean;
};

const empty = {
  category: "General",
  question: "",
  answer: "",
  order: 0,
  active: true,
};

export default function AdminFaqsPage() {
  const { items, loading, saving, deletingId, create, update, remove } =
    useAdminCrud<Faq>("/api/admin/faqs");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditId(null);
    setForm({ ...empty, order: items.length });
    setOpen(true);
  };

  const openEdit = (item: Faq) => {
    setEditId(item._id);
    setForm({
      category: item.category,
      question: item.question,
      answer: item.answer,
      order: item.order,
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
            FAQ Management
          </h1>
          <p className="mt-1 text-ink/60 dark:text-slate-400">
            Create, edit, and delete frequently asked questions.
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add FAQ
        </Button>
      </div>

      <div className="mt-8 space-y-3">
        {loading && <p className="text-sm text-ink/50">Loading...</p>}
        {!loading && items.length === 0 && (
          <Card hover={false}>
            <p className="text-ink/60">No FAQs yet.</p>
          </Card>
        )}
        {items.map((f, i) => (
          <Card key={f._id} hover={false}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="rounded-full bg-navy/5 px-2 py-0.5 text-xs font-medium text-navy dark:bg-white/10 dark:text-white">
                  {f.category}
                </span>
                <h3 className="mt-2 font-semibold text-navy dark:text-white">
                  {i + 1}. {f.question}
                </h3>
                <p className="mt-1 text-sm text-ink/65 dark:text-slate-300">
                  {f.answer}
                </p>
              </div>
              <AdminActions
                onEdit={() => openEdit(f)}
                onDelete={() => remove(f._id)}
                deleting={deletingId === f._id}
              />
            </div>
          </Card>
        ))}
      </div>

      <AdminModal
        open={open}
        onClose={() => setOpen(false)}
        title={editId ? "Edit FAQ" : "Add FAQ"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Category">
              <input
                required
                className={fieldClass}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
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
          <Field label="Question">
            <input
              required
              className={fieldClass}
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
            />
          </Field>
          <Field label="Answer">
            <textarea
              required
              rows={4}
              className={fieldClass}
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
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
