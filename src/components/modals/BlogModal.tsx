"use client";

import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useState,
} from "react";
import {
  FileText,
  ImageIcon,
  Loader2,
  Send,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

import { RichTextEditor } from "@/components/admin/rich-text-editor";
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
import {
  estimateReadingTime,
  estimateWordCount,
  extractTableOfContents,
  sectionsToHtml,
  stripHtml,
} from "@/lib/html";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { addBlog, editBlog } from "@/services";
import type { Blog, BlogStatus } from "@/types/blog";

export interface BlogFormData {
  title: string;
  slug: string;
  category: string;
  description: string;
  readingTime: string;
  image: string;
  content: string;
  status: BlogStatus;
}

interface BlogModalProps {
  onClose: () => void;
  onSuccess?: (blog: Blog) => void;
  blog?: Blog | null;
}

const initialForm: BlogFormData = {
  title: "",
  slug: "",
  category: "",
  description: "",
  readingTime: "",
  image: "",
  content: "",
  status: "published",
};

function blogToForm(blog: Blog): BlogFormData {
  const html =
    blog.contentHtml?.trim() ||
    (blog.content?.length ? sectionsToHtml(blog.content) : "");

  return {
    title: blog.title,
    slug: blog.slug,
    category: blog.category,
    description: blog.description,
    readingTime: blog.readingTime,
    image: blog.image,
    content: html,
    status: blog.status ?? "published",
  };
}

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]/g, "");
}

const BlogModal = ({ onClose, onSuccess, blog }: BlogModalProps) => {
  const isEdit = Boolean(blog);
  const [form, setForm] = useState<BlogFormData>(
    blog ? blogToForm(blog) : initialForm,
  );
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState(blog?.image ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(blog));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      if (coverPreview.startsWith("blob:")) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const next = { ...prev, [name]: value };

      if (name === "title" && !slugTouched) {
        next.slug = slugify(value);
      }

      return next;
    });
  };

  const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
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

    if (coverPreview.startsWith("blob:")) {
      URL.revokeObjectURL(coverPreview);
    }

    const preview = URL.createObjectURL(file);
    setCoverImage(file);
    setCoverPreview(preview);
    setForm((prev) => ({ ...prev, image: file.name }));
    e.target.value = "";
  };

  const removeCoverImage = () => {
    if (coverPreview.startsWith("blob:")) {
      URL.revokeObjectURL(coverPreview);
    }

    setCoverImage(null);
    setCoverPreview("");
    setForm((prev) => ({ ...prev, image: "" }));
  };

  const uploadCoverIfNeeded = async (): Promise<string> => {
    if (!coverImage) {
      return form.image || blog?.image || "/images/hanieh.png";
    }

    const body = new FormData();
    body.append("file", coverImage);
    const res = await fetch("/api/admin/upload-image", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { url?: string; error?: string };

    if (!res.ok || !data.url) {
      throw new Error(data.error || "آپلود تصویر کاور ناموفق بود");
    }

    return data.url;
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (stripHtml(form.content).length < 10) {
      toast.error("لطفاً متن مقاله را کامل‌تر بنویسید.");
      return;
    }

    if (!isEdit && !coverImage && !form.image) {
      toast.error("لطفاً تصویر اصلی مقاله را انتخاب کنید.");
      return;
    }

    try {
      setSaving(true);
      const imageUrl = await uploadCoverIfNeeded();
      const contentHtml = form.content;
      const readingTime =
        form.readingTime.trim() || estimateReadingTime(contentHtml);

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        category: form.category.trim() || "عمومی",
        description:
          form.description.trim() ||
          stripHtml(contentHtml).slice(0, 160),
        image: imageUrl,
        date: blog?.date ?? new Date().toLocaleDateString("fa-IR"),
        readingTime,
        words: estimateWordCount(contentHtml),
        contentHtml,
        content: [],
        tableOfContents: extractTableOfContents(contentHtml),
        status: form.status,
        author: blog?.author ?? {
          name: "حانیه رحیم",
          avatar: "/images/hanieh.png",
          bio: "حانیه رحیم — توسعه‌دهنده فرانت‌اند متخصص React، Next.js و TypeScript.",
        },
      };

      const saved = isEdit && blog
        ? await editBlog(blog.id, payload)
        : await addBlog(payload);

      toast.success(isEdit ? "مقاله ویرایش شد" : "مقاله منتشر شد");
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
        className="max-h-[95vh] overflow-y-auto p-0 sm:max-w-5xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <DialogHeader className="sticky top-0 z-30 border-b bg-background/95 px-5 py-4 backdrop-blur-xl sm:text-right">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-signal/15 text-accent-signal">
              <FileText size={18} />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold">
                {isEdit ? "ویرایش مقاله" : "افزودن مقاله جدید"}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[11px]">
                با ادیتور حرفه‌ای بنویسید؛ هدینگ، رنگ، لینک، تراز و تصویر داخل متن
                پشتیبانی می‌شود.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 pb-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="blog-title" className="text-xs">
                عنوان مقاله
              </Label>
              <Input
                id="blog-title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="مثلاً آموزش Next.js از صفر"
                className="h-9 bg-muted/40 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="blog-slug" className="text-xs">
                Slug
              </Label>
              <Input
                id="blog-slug"
                name="slug"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  handleChange(e);
                }}
                required
                dir="ltr"
                placeholder="learn-nextjs"
                className="h-9 bg-muted/40 text-left text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="blog-description" className="text-xs">
              خلاصه کوتاه
            </Label>
            <Input
              id="blog-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="یک جمله برای کارت بلاگ و سئو"
              className="h-9 bg-muted/40 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="blog-category" className="text-xs">
                دسته‌بندی
              </Label>
              <Input
                id="blog-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                placeholder="مثلاً Next.js"
                className="h-9 bg-muted/40 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="readingTime" className="text-xs">
                زمان مطالعه
              </Label>
              <Input
                id="readingTime"
                name="readingTime"
                value={form.readingTime}
                onChange={handleChange}
                placeholder="خودکار محاسبه می‌شود"
                className="h-9 bg-muted/40 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="blog-status" className="text-xs">
                وضعیت
              </Label>
              <select
                id="blog-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="flex h-9 w-full rounded-lg border border-border bg-muted/40 px-3 text-xs outline-none"
              >
                <option value="published">منتشر شده</option>
                <option value="draft">پیش‌نویس</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">تصویر اصلی مقاله</Label>

            {!coverPreview ? (
              <label
                htmlFor="blog-cover"
                className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed bg-muted/40 px-4 py-3 transition-colors hover:border-accent-signal hover:bg-accent-signal/5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border bg-background text-muted-foreground">
                    <ImageIcon size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-medium">تصویر اصلی مقاله</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      PNG, JPG, JPEG, WEBP — حداکثر 5MB
                    </p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-[11px] font-medium text-accent-signal">
                  <Upload size={13} />
                  انتخاب فایل
                </span>
                <input
                  id="blog-cover"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={handleCoverImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/30 p-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-background">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverPreview}
                      alt="Blog cover preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="max-w-[300px] truncate text-xs font-medium">
                      {coverImage?.name || form.image}
                    </p>
                    {coverImage ? (
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {(coverImage.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="blog-cover-replace"
                    className="cursor-pointer rounded-md px-2 py-1.5 text-[11px] text-accent-signal hover:bg-accent-signal/10"
                  >
                    تغییر
                    <input
                      id="blog-cover-replace"
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/avif"
                      onChange={handleCoverImageChange}
                      className="hidden"
                    />
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={removeCoverImage}
                    className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 size={15} />
                    <span className="sr-only">حذف تصویر</span>
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">متن مقاله</Label>
            <RichTextEditor
              value={form.content}
              onChange={(html) =>
                setForm((prev) => ({ ...prev, content: html }))
              }
              minHeightClassName="min-h-[380px]"
              disabled={saving}
            />
          </div>

          <DialogFooter className="gap-2 border-t pt-4 sm:flex-row-reverse sm:justify-start">
            <Button type="submit" size="sm" className="gap-1.5" disabled={saving}>
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Send size={14} />
              )}
              {isEdit ? "ذخیره تغییرات" : "انتشار مقاله"}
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

export default BlogModal;
