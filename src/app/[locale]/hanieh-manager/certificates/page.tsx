"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Award,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

import CertificateModal from "@/components/modals/CertificateModal";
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
import { deleteCertificate, getCertificates } from "@/services";
import type { Certificate } from "@/types/certificate";

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleModal, setVisibleModal] = useState(false);
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Certificate | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadCertificates = useCallback(async () => {
    try {
      setLoading(true);
      setCertificates(await getCertificates());
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCertificates();
  }, [loadCertificates]);

  const openCreate = () => {
    setEditing(null);
    setVisibleModal(true);
  };

  const handleSuccess = (saved: Certificate) => {
    setCertificates((prev) => {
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
      await deleteCertificate(deleteTarget.id);
      setCertificates((prev) =>
        prev.filter((item) => item.id !== deleteTarget.id),
      );
      toast.success("گواهینامه حذف شد");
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
            گواهینامه‌ها را اضافه، ویرایش یا حذف کنید.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {loading ? "در حال بارگذاری..." : `${certificates.length} گواهینامه`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => void loadCertificates()}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : undefined} />
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreate}>
            <Plus size={14} />
            گواهینامه جدید
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/70 hover:bg-muted/70">
                <TableHead className="text-right text-xs">عنوان</TableHead>
                <TableHead className="text-right text-xs">توضیحات</TableHead>
                <TableHead className="text-right text-xs">دستاوردها</TableHead>
                <TableHead className="w-20 text-center text-xs">عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="py-16 text-center">
                    <Loader2 className="mx-auto size-5 animate-spin text-teal-600" />
                  </TableCell>
                </TableRow>
              ) : certificates.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-16 text-center text-sm text-muted-foreground"
                  >
                    هنوز گواهینامه‌ای ثبت نشده است.
                  </TableCell>
                </TableRow>
              ) : (
                certificates.map((certificate) => (
                  <TableRow key={certificate.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
                          {certificate.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={certificate.image}
                              alt=""
                              className="size-full object-cover"
                            />
                          ) : (
                            <Award size={14} />
                          )}
                        </div>
                        <p className="max-w-[220px] truncate text-xs font-semibold text-foreground">
                          {certificate.title}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="max-w-[280px] truncate text-xs text-muted-foreground">
                        {certificate.description}
                      </p>
                    </TableCell>
                    <TableCell>
                      <div className="flex max-w-[280px] flex-wrap gap-1">
                        {certificate.achievements.length === 0 ? (
                          <span className="text-[10px] text-muted-foreground">
                            —
                          </span>
                        ) : (
                          certificate.achievements.slice(0, 3).map((item) => (
                            <Badge
                              key={item}
                              variant="secondary"
                              className="font-normal"
                            >
                              {item}
                            </Badge>
                          ))
                        )}
                        {certificate.achievements.length > 3 ? (
                          <Badge variant="outline" className="font-normal">
                            +{certificate.achievements.length - 3}
                          </Badge>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="mx-auto inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted">
                          <MoreVertical size={16} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" dir="rtl" className="w-36">
                          <DropdownMenuItem
                            onClick={() => {
                              setEditing(certificate);
                              setVisibleModal(true);
                            }}
                          >
                            <Pencil size={14} />
                            ویرایش
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setDeleteTarget(certificate)}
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

      {visibleModal ? (
        <CertificateModal
          certificate={editing}
          onClose={() => {
            setVisibleModal(false);
            setEditing(null);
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
            <AlertDialogTitle>حذف گواهینامه</AlertDialogTitle>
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
