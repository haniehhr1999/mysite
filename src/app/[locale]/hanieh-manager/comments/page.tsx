"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import {
  Eye,
  Loader2,
  MessageCircle,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { deleteComment, getComments } from "@/services";
import type { AdminComment } from "@/types/blog";

export default function AdminCommentsPage() {
  const locale = useLocale();
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<AdminComment | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadComments = useCallback(async () => {
    try {
      setLoading(true);
      setComments(await getComments());
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadComments();
  }, [loadComments]);

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);
      await deleteComment(deleteTarget.blogId, deleteTarget.id);
      setComments((prev) =>
        prev.filter(
          (item) =>
            !(
              item.id === deleteTarget.id &&
              item.blogId === deleteTarget.blogId
            ),
        ),
      );
      toast.success("کامنت حذف شد");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            نظرات مقالات را ببینید و در صورت نیاز حذف کنید.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {loading ? "در حال بارگذاری..." : `${comments.length} کامنت`}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={() => void loadComments()}
          disabled={loading}
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : undefined} />
          بروزرسانی
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center rounded-2xl border border-dashed border-border bg-card py-20">
          <Loader2 className="size-5 animate-spin text-teal-600" />
        </div>
      ) : comments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <MessageCircle className="mx-auto size-8 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">هنوز کامنتی ثبت نشده است.</p>
        </div>
      ) : (
        <ul className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {comments.map((comment, index) => (
            <li
              key={`${comment.blogId}-${comment.id}`}
              className={
                index === 0
                  ? "flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
                  : "flex flex-col gap-4 border-t border-border p-5 sm:flex-row sm:items-start sm:justify-between"
              }
            >
              <div className="flex min-w-0 gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={comment.avatar || "/images/hanieh.png"}
                  alt=""
                  className="size-10 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {comment.name}
                    </p>
                    <span className="text-[10px] text-muted-foreground" dir="ltr">
                      {comment.date}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-teal-700">
                    روی مقاله: {comment.blogTitle}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {comment.text}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 gap-2 sm:flex-col">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    window.open(
                      `/${locale}/blogs/${comment.blogSlug}`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  <Eye size={14} />
                  مشاهده مقاله
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={() => setDeleteTarget(comment)}
                >
                  <Trash2 size={14} />
                  حذف
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !deleting) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader className="sm:text-right">
            <AlertDialogTitle>حذف کامنت</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از حذف نظر «{deleteTarget?.name}» مطمئن هستید؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:flex-row-reverse">
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                void handleDelete();
              }}
              disabled={deleting}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {deleting ? <Loader2 className="size-4 animate-spin" /> : "حذف"}
            </AlertDialogAction>
            <AlertDialogCancel disabled={deleting}>انصراف</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
