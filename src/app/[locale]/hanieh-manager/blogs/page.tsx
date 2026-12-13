"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import {
  BookOpen,
  Eye,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

import BlogModal from "@/components/modals/BlogModal";
import { StatusBadge } from "@/components/admin/status-badge";
import { Badge } from "@/components/ui/badge";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { deleteBlog, getBlogs } from "@/services";
import type { Blog } from "@/types/blog";

export default function AdminBlogsPage() {
  const locale = useLocale();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleBlog, setVisibleBlog] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Blog | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setBlogs(await getBlogs());
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBlogs();
  }, [loadBlogs]);

  const openCreate = () => {
    setEditingBlog(null);
    setVisibleBlog(true);
  };

  const handleSuccess = (saved: Blog) => {
    setBlogs((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      if (exists) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [saved, ...prev];
    });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);
      await deleteBlog(deleteTarget.id);
      setBlogs((prev) => prev.filter((blog) => blog.id !== deleteTarget.id));
      toast.success("مقاله حذف شد");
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
            مقاله بنویسید، ویرایش کنید یا حذف کنید.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {loading ? "در حال بارگذاری..." : `${blogs.length} مقاله`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => void loadBlogs()}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : undefined} />
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreate}>
            <Plus size={14} />
            مقاله جدید
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/70 hover:bg-muted/70">
                <TableHead className="text-right text-xs">عنوان</TableHead>
                <TableHead className="text-right text-xs">دسته‌بندی</TableHead>
                <TableHead className="text-right text-xs">زمان مطالعه</TableHead>
                <TableHead className="text-right text-xs">تاریخ</TableHead>
                <TableHead className="text-right text-xs">وضعیت</TableHead>
                <TableHead className="w-20 text-center text-xs">عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-16 text-center">
                    <Loader2 className="mx-auto size-5 animate-spin text-teal-600" />
                  </TableCell>
                </TableRow>
              ) : blogs.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-16 text-center text-sm text-muted-foreground"
                  >
                    هنوز مقاله‌ای ثبت نشده است.
                  </TableCell>
                </TableRow>
              ) : (
                blogs.map((blog) => (
                  <TableRow key={blog.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
                          {blog.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={blog.image}
                              alt=""
                              className="size-full object-cover"
                            />
                          ) : (
                            <BookOpen size={14} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="max-w-[280px] truncate text-xs font-semibold text-foreground">
                            {blog.title}
                          </p>
                          <p
                            className="mt-0.5 max-w-[280px] truncate text-[10px] text-muted-foreground"
                            dir="ltr"
                          >
                            /{locale}/blogs/{blog.slug}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">
                        {blog.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {blog.readingTime}
                    </TableCell>
                    <TableCell
                      dir="ltr"
                      className="text-right text-xs text-muted-foreground"
                    >
                      {blog.date}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={blog.status ?? "published"} />
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="mx-auto inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted">
                          <MoreVertical size={16} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" dir="rtl" className="w-36">
                          <DropdownMenuItem
                            onClick={() =>
                              window.open(
                                `/${locale}/blogs/${blog.slug}`,
                                "_blank",
                                "noopener,noreferrer",
                              )
                            }
                          >
                            <Eye size={14} />
                            مشاهده
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingBlog(blog);
                              setVisibleBlog(true);
                            }}
                          >
                            <Pencil size={14} />
                            ویرایش
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setDeleteTarget(blog)}
                            className="text-red-600 focus:bg-red-50 focus:text-red-600"
                          >
                            <Trash2 size={14} />
                            حذف
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {visibleBlog ? (
        <BlogModal
          blog={editingBlog}
          onClose={() => {
            setVisibleBlog(false);
            setEditingBlog(null);
          }}
          onSuccess={handleSuccess}
        />
      ) : null}

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !deleting) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader className="sm:text-right">
            <AlertDialogTitle>حذف مقاله</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از حذف «{deleteTarget?.title}» مطمئن هستید؟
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
