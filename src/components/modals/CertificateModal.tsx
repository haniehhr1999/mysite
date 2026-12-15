"use client";

import {
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
  useEffect,
  useState,
} from "react";
import {
  Award,
  ImageIcon,
  Loader2,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { addCertificate, editCertificate } from "@/services";
import type { Certificate } from "@/types/certificate";

export interface CertificateFormData {
  title: string;
  description: string;
  image: string;
  achievements: string[];
}

interface CertificateModalProps {
  onClose: () => void;
  onSuccess?: (certificate: Certificate) => void;
  certificate?: Certificate | null;
}

const initialForm: CertificateFormData = {
  title: "",
  description: "",
  image: "",
  achievements: [],
};

function certificateToForm(certificate: Certificate): CertificateFormData {
  return {
    title: certificate.title,
    description: certificate.description,
    image: certificate.image,
    achievements: certificate.achievements ?? [],
  };
}

const CertificateModal = ({
  onClose,
  onSuccess,
  certificate,
}: CertificateModalProps) => {
  const isEdit = Boolean(certificate);
  const [form, setForm] = useState<CertificateFormData>(
    certificate ? certificateToForm(certificate) : initialForm,
  );
  const [achievement, setAchievement] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(certificate?.image ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("حجم تصویر نباید بیشتر از 5 مگابایت باشد.");
      return;
    }

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    const preview = URL.createObjectURL(file);
    setImageFile(file);
    setImagePreview(preview);
    setForm((prev) => ({ ...prev, image: file.name }));
    e.target.value = "";
  };

  const removeImage = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");
    setForm((prev) => ({ ...prev, image: "" }));
  };

  const addAchievement = () => {
    const value = achievement.trim();
    if (!value) return;

    const exists = form.achievements.some(
      (item) => item.toLowerCase() === value.toLowerCase(),
    );

    if (exists) {
      setAchievement("");
      return;
    }

    setForm((prev) => ({
      ...prev,
      achievements: [...prev.achievements, value],
    }));
    setAchievement("");
  };

  const removeAchievement = (value: string) => {
    setForm((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((item) => item !== value),
    }));
  };

  const handleAchievementKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addAchievement();
    }
  };

  const uploadImageIfNeeded = async (): Promise<string> => {
    if (!imageFile) {
      return form.image || certificate?.image || "";
    }

    const body = new FormData();
    body.append("file", imageFile);
    const res = await fetch("/api/admin/upload-image", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { url?: string; error?: string };

    if (!res.ok || !data.url) {
      throw new Error(data.error || "آپلود تصویر گواهینامه ناموفق بود");
    }

    return data.url;
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isEdit && !imageFile && !form.image) {
      toast.error("لطفاً تصویر گواهینامه را انتخاب کنید.");
      return;
    }

    if (!form.title.trim() || !form.description.trim()) {
      toast.error("عنوان و توضیحات الزامی هستند.");
      return;
    }

    try {
      setSaving(true);
      const imageUrl = await uploadImageIfNeeded();

      if (!imageUrl) {
        toast.error("لطفاً تصویر گواهینامه را انتخاب کنید.");
        return;
      }

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        image: imageUrl,
        achievements: form.achievements,
      };

      const saved =
        isEdit && certificate
          ? await editCertificate(certificate.id, payload)
          : await addCertificate(payload);

      toast.success(isEdit ? "گواهینامه ویرایش شد" : "گواهینامه اضافه شد");
      onSuccess?.(saved);
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-h-[94vh] overflow-y-auto border-slate-200 p-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:max-w-2xl"
      >
        <DialogHeader className="sticky top-0 z-20 border-b border-slate-100 bg-background/95 px-5 py-4 backdrop-blur-xl sm:text-right">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Award size={18} />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-slate-900">
                {isEdit ? "ویرایش گواهینامه" : "افزودن گواهینامه جدید"}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[11px]">
                تصویر، عنوان، توضیحات و دستاوردها را وارد کنید
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 pb-5">
          <div className="space-y-1.5">
            <Label htmlFor="certificate-title" className="text-xs">
              عنوان گواهینامه
            </Label>
            <Input
              id="certificate-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="مثلاً گواهینامه React پیشرفته"
              className="h-9 bg-slate-50 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="certificate-description" className="text-xs">
              توضیحات
            </Label>
            <Textarea
              id="certificate-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={4}
              placeholder="توضیح کوتاه درباره گواهینامه، صادرکننده و مهارت‌های مرتبط..."
              className="min-h-24 resize-none bg-slate-50 text-xs leading-6"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">تصویر گواهینامه</Label>

            {!imagePreview ? (
              <label
                htmlFor="certificate-image"
                className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed bg-muted/40 px-4 py-3 transition-colors hover:border-teal-400 hover:bg-teal-50/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border bg-background text-muted-foreground">
                    <ImageIcon size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-medium">انتخاب تصویر گواهینامه</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      PNG, JPG, JPEG, WEBP — حداکثر 5MB
                    </p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-[11px] font-medium text-teal-700">
                  <Upload size={13} />
                  انتخاب فایل
                </span>
                <input
                  id="certificate-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/30 p-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-background">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Certificate preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="max-w-[300px] truncate text-xs font-medium">
                      {imageFile?.name || form.image}
                    </p>
                    {imageFile ? (
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="certificate-image-replace"
                    className="cursor-pointer rounded-md px-2.5 py-1.5 text-[11px] font-medium text-teal-700 transition-colors hover:bg-teal-50"
                  >
                    تغییر
                  </label>
                  <input
                    id="certificate-image-replace"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={removeImage}
                    className="text-muted-foreground hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                    <span className="sr-only">حذف تصویر</span>
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="certificate-achievement" className="text-xs">
              دستاوردها
            </Label>
            <div className="flex items-center gap-2">
              <Input
                id="certificate-achievement"
                value={achievement}
                onChange={(e) => setAchievement(e.target.value)}
                onKeyDown={handleAchievementKeyDown}
                placeholder="مثلاً تسلط بر React Hooks"
                className="h-9 bg-slate-50 text-xs"
              />
              <Button
                type="button"
                size="sm"
                onClick={addAchievement}
                className="h-9 shrink-0 gap-1.5"
              >
                <Plus size={14} />
                افزودن
              </Button>
            </div>

            {form.achievements.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {form.achievements.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="gap-1 rounded-full px-2.5 py-1 text-[11px]"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => removeAchievement(item)}
                      className="rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <X size={10} />
                      <span className="sr-only">حذف {item}</span>
                    </button>
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="pt-1 text-[10px] text-muted-foreground">
                دستاوردها اختیاری هستند؛ با Enter یا دکمه افزودن ثبت کنید.
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 border-t pt-4 sm:flex-row-reverse sm:justify-start">
            <Button type="submit" size="sm" className="gap-1.5" disabled={saving}>
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Send size={14} />
              )}
              {isEdit ? "ذخیره تغییرات" : "ایجاد گواهینامه"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={saving}
            >
              انصراف
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateModal;
