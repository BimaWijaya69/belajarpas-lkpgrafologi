"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = { onSubmit: (name: string) => void; onBack: () => void };

export function LeadForm({ onSubmit, onBack }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next = {
      name: name.trim().length < 2 ? "Nama minimal 2 huruf." : "",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? ""
        : "Format email belum benar.",
    };
    setErrors(next);
    if (!next.name && !next.email) onSubmit(name.trim());
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h2 className="text-2xl font-extrabold">Satu langkah lagi!</h2>
      <p className="text-slate-600">
        Isi data untuk melihat hasil. Data tidak disimpan.
      </p>

      <div className="space-y-2">
        <Label htmlFor="name">Nama lengkap</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p role="alert" className="text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p role="alert" className="text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex justify-between gap-3">
        <Button type="button" variant="outline" onClick={onBack}>
          Sebelumnya
        </Button>
        <Button
          type="submit"
          className="bg-violet-600 text-white hover:bg-violet-700"
        >
          Lihat Hasil
        </Button>
      </div>
    </form>
  );
}
