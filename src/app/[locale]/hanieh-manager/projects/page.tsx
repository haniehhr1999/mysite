"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  BriefcaseBusiness,
  Eye,
  MoreVertical,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import ProjectModal, {
  ProjectFormData,
} from "@/components/modals/ProjectModal";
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
import type { BlogStatus } from "@/types/blog";

interface ProjectItem {
  id: number;
  title: string;
  technologies: string[];
  date: string;
  featured: boolean;
  status: BlogStatus;
}

const initialProjects: ProjectItem[] = [
  {
    id: 1,
    title: "وب‌سایت شخصی",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    date: "1405/05/18",
    featured: true,
    status: "published",
  },
  {
    id: 2,
    title: "پنل مدیریت فروشگاه",
    technologies: ["React", "TanStack Query"],
    date: "1405/05/14",
    featured: false,
    status: "draft",
  },
  {
    id: 3,
    title: "وب‌سایت ثبت شرکت",
    technologies: ["Next.js", "Tailwind"],
    date: "1405/05/10",
    featured: true,
    status: "published",
  },
];

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [visibleProject, setVisibleProject] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);

  const handleCreate = (data: ProjectFormData) => {
    setProjects((prev) => [
      {
        id: Date.now(),
        title: data.title,
        technologies: data.technologies,
        featured: data.featured,
        date: new Date().toLocaleDateString("fa-IR"),
        status: "published",
      },
      ...prev,
    ]);
    toast.success("پروژه اضافه شد");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            پروژه‌های پورتفولیو را اینجا مدیریت کنید.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{projects.length} پروژه</p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          onClick={() => setVisibleProject(true)}
        >
          <Plus size={14} />
          پروژه جدید
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/70 hover:bg-muted/70">
                <TableHead className="text-right text-xs">عنوان</TableHead>
                <TableHead className="text-right text-xs">تکنولوژی</TableHead>
                <TableHead className="text-right text-xs">تاریخ</TableHead>
                <TableHead className="text-right text-xs">وضعیت</TableHead>
                <TableHead className="w-20 text-center text-xs">عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <BriefcaseBusiness size={14} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          {project.title}
                        </p>
                        {project.featured ? (
                          <span className="text-[10px] text-amber-600">ویژه</span>
                        ) : null}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-normal"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell
                    dir="ltr"
                    className="text-right text-xs text-muted-foreground"
                  >
                    {project.date}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={project.status} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="mx-auto inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted">
                        <MoreVertical size={16} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" dir="rtl" className="w-36">
                        <DropdownMenuItem>
                          <Eye size={14} />
                          مشاهده
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil size={14} />
                          ویرایش
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setDeleteTarget(project)}
                          className="text-red-600 focus:bg-red-50 focus:text-red-600"
                        >
                          <Trash2 size={14} />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {visibleProject ? (
        <ProjectModal
          onClose={() => setVisibleProject(false)}
          onSubmit={(data) => handleCreate(data)}
        />
      ) : null}

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader className="sm:text-right">
            <AlertDialogTitle>حذف پروژه</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از حذف «{deleteTarget?.title}» مطمئن هستید؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:flex-row-reverse">
            <AlertDialogAction
              onClick={() => {
                if (!deleteTarget) return;
                setProjects((prev) =>
                  prev.filter((item) => item.id !== deleteTarget.id),
                );
                setDeleteTarget(null);
                toast.success("پروژه حذف شد");
              }}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              حذف
            </AlertDialogAction>
            <AlertDialogCancel>انصراف</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
