"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const t = useTranslations("contact");
  const [submitting, setSubmitting] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(2, t("errors.name")),
    email: z.string().trim().email(t("errors.email")),
    subject: z.string().trim().min(3, t("errors.subject")),
    message: z.string().trim().min(10, t("errors.message")),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        toast.error(data.message || t("toastError"));
        return;
      }

      toast.success(data.message || t("toastSuccess"));
      reset();
    } catch {
      toast.error(t("toastError"));
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label={t("name")}
          error={errors.name?.message}
        >
          <Input
            id="name"
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            className="h-11 rounded-xl bg-background/60 px-3.5"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
        </Field>

        <Field
          id="email"
          label={t("email")}
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className="h-11 rounded-xl bg-background/60 px-3.5"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        id="subject"
        label={t("subject")}
        error={errors.subject?.message}
      >
        <Input
          id="subject"
          placeholder={t("subjectPlaceholder")}
          className="h-11 rounded-xl bg-background/60 px-3.5"
          aria-invalid={Boolean(errors.subject)}
          {...register("subject")}
        />
      </Field>

      <Field
        id="message"
        label={t("message")}
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={6}
          placeholder={t("messagePlaceholder")}
          className="min-h-36 rounded-xl bg-background/60 px-3.5 py-3"
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        disabled={submitting}
        className="h-12 w-full rounded-full bg-accent-signal px-6 text-sm font-semibold text-ink hover:brightness-110 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t("sending")}
          </>
        ) : (
          <>
            <Send className="size-4" />
            {t("submit")}
          </>
        )}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-foreground/90">
        {label}
      </Label>
      {children}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
