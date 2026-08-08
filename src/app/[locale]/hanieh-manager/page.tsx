"use client";

// ============================================================
// Imports
// ============================================================

import { useState } from "react";

import BlogModal, {
  BlogFormData,
} from "@/components/modals/BlogModal";

import ProjectModal, {
  ProjectFormData,
} from "@/components/modals/ProjectModal";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
  BookOpen,
  BriefcaseBusiness,
  Eye,
  FilePlus2,
  FolderKanban,
  MoreVertical,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

// ============================================================
// Types
// ============================================================

type ContentStatus = "published" | "draft";

interface BlogItem {
  id: number;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  status: ContentStatus;
}

interface ProjectItem {
  id: number;
  title: string;
  technologies: string[];
  date: string;
  featured: boolean;
  status: ContentStatus;
}

type DeleteTarget =
  | {
      type: "blog";
      id: number;
      title: string;
    }
  | {
      type: "project";
      id: number;
      title: string;
    }
  | null;

// ============================================================
// Static Blog Data
// ============================================================

const initialBlogs: BlogItem[] = [
  {
    id: 1,
    title: "آموزش Next.js از صفر",
    category: "Next.js",
    date: "1405/05/18",
    readingTime: "8 دقیقه",
    status: "published",
  },
  {
    id: 2,
    title: "آشنایی با React Hooks",
    category: "React",
    date: "1405/05/16",
    readingTime: "6 دقیقه",
    status: "draft",
  },
  {
    id: 3,
    title: "مفهوم Server Components",
    category: "Next.js",
    date: "1405/05/12",
    readingTime: "10 دقیقه",
    status: "published",
  },
  {
    id: 4,
    title: "بهینه‌سازی Performance در React",
    category: "Performance",
    date: "1405/05/08",
    readingTime: "12 دقیقه",
    status: "published",
  },
];

// ============================================================
// Static Project Data
// ============================================================

const initialProjects: ProjectItem[] = [
  {
    id: 1,
    title: "وب‌سایت شخصی",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind",
    ],
    date: "1405/05/18",
    featured: true,
    status: "published",
  },
  {
    id: 2,
    title: "پنل مدیریت فروشگاه",
    technologies: [
      "React",
      "TanStack Query",
    ],
    date: "1405/05/14",
    featured: false,
    status: "draft",
  },
  {
    id: 3,
    title: "وب‌سایت ثبت شرکت",
    technologies: [
      "Next.js",
      "Tailwind",
    ],
    date: "1405/05/10",
    featured: true,
    status: "published",
  },
];

// ============================================================
// Create Page
// ============================================================

const CreatePage = () => {
  // ==========================================================
  // Modal States
  // ==========================================================

  const [
    visibleProject,
    setVisibleProject,
  ] = useState(false);

  const [
    visibleBlog,
    setVisibleBlog,
  ] = useState(false);

  // ==========================================================
  // Table Data States
  // ==========================================================

  // Data is currently local/static.
  // Later these states can be replaced with API data.
  const [blogs, setBlogs] =
    useState<BlogItem[]>(initialBlogs);

  const [projects, setProjects] =
    useState<ProjectItem[]>(
      initialProjects,
    );

  // ==========================================================
  // Delete Dialog State
  // ==========================================================

  const [
    deleteTarget,
    setDeleteTarget,
  ] = useState<DeleteTarget>(null);

  // ==========================================================
  // Open Blog Modal
  // ==========================================================

  const openDialogBlog = () => {
    setVisibleBlog(true);
  };

  // ==========================================================
  // Open Project Modal
  // ==========================================================

  const openDialogProject = () => {
    setVisibleProject(true);
  };

  // ==========================================================
  // Create Blog
  // ==========================================================

  // For now, the created blog is added only to local state.
  // Later this function can call your POST API.
  const handleCreateBlog = (
    data: BlogFormData,
    _coverImage: File | null,
  ) => {
    const newBlog: BlogItem = {
      id: Date.now(),
      title: data.title,
      category: data.category,
      readingTime: data.readingTime,

      // Temporary static date.
      // Later this should come from the backend.
      date: "1405/05/18",

      status: "published",
    };

    setBlogs((prev) => [
      newBlog,
      ...prev,
    ]);
  };

  // ==========================================================
  // Create Project
  // ==========================================================

  // For now, the created project is added only to local state.
  const handleCreateProject = (
    data: ProjectFormData,
    _imageFile: File | null,
  ) => {
    const newProject: ProjectItem = {
      id: Date.now(),
      title: data.title,

      technologies:
        data.technologies,

      featured: data.featured,

      date: "1405/05/18",

      status: "published",
    };

    setProjects((prev) => [
      newProject,
      ...prev,
    ]);
  };

  // ==========================================================
  // Open Delete Confirmation
  // ==========================================================

  const openDeleteBlog = (
    blog: BlogItem,
  ) => {
    setDeleteTarget({
      type: "blog",
      id: blog.id,
      title: blog.title,
    });
  };

  const openDeleteProject = (
    project: ProjectItem,
  ) => {
    setDeleteTarget({
      type: "project",
      id: project.id,
      title: project.title,
    });
  };

  // ==========================================================
  // Confirm Delete
  // ==========================================================

  const handleDelete = () => {
    if (!deleteTarget) return;

    // Delete blog from local state.
    if (
      deleteTarget.type === "blog"
    ) {
      setBlogs((prev) =>
        prev.filter(
          (blog) =>
            blog.id !==
            deleteTarget.id,
        ),
      );
    }

    // Delete project from local state.
    if (
      deleteTarget.type ===
      "project"
    ) {
      setProjects((prev) =>
        prev.filter(
          (project) =>
            project.id !==
            deleteTarget.id,
        ),
      );
    }

    // Close confirmation dialog.
    setDeleteTarget(null);
  };

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-slate-50
        px-4
        py-8
        md:px-8
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          space-y-8
        "
      >
        {/* ==================================================
            Page Header
        ================================================== */}

        <section
          className="
            flex
            flex-col
            gap-4

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          {/* Header text */}

          <div>
            <div
              className="
                mb-1
                flex
                items-center
                gap-2
              "
            >
              <div
                className="
                  flex
                  size-9
                  items-center
                  justify-center

                  rounded-lg

                  bg-blue-50
                  text-blue-600
                "
              >
                <FilePlus2
                  size={18}
                />
              </div>

              <h1
                className="
                  text-xl
                  font-bold
                  text-slate-900
                "
              >
                مدیریت محتوا
              </h1>
            </div>

            <p
              className="
                mr-11
                text-xs
                text-muted-foreground
              "
            >
              مقالات و پروژه‌های سایت را
              از این قسمت مدیریت کنید.
            </p>
          </div>

          {/* Create buttons */}

          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <Button
              onClick={
                openDialogBlog
              }
              variant="outline"
              size="sm"
              className="
                gap-1.5

                border-blue-600
                text-blue-600

                hover:bg-blue-50
                hover:text-blue-700
              "
            >
              <BookOpen
                size={15}
              />

              ساخت مقاله
            </Button>

            <Button
              onClick={
                openDialogProject
              }
              size="sm"
              className="
                gap-1.5
                bg-blue-600

                hover:bg-blue-700
              "
            >
              <Plus size={15} />

              ساخت پروژه
            </Button>
          </div>
        </section>

        {/* ==================================================
            Blogs Table
        ================================================== */}

        <section
          className="
            overflow-hidden

            rounded-xl

            border

            bg-white

            shadow-sm
            shadow-slate-200/40
          "
        >
          {/* Table Header */}

          <div
            className="
              flex
              items-center
              justify-between

              border-b

              px-5
              py-4
            "
          >
            <div
              className="
                flex
                items-center
                gap-2.5
              "
            >
              <div
                className="
                  flex
                  size-8
                  items-center
                  justify-center

                  rounded-lg

                  bg-blue-50
                  text-blue-600
                "
              >
                <BookOpen
                  size={15}
                />
              </div>

              <div>
                <h2
                  className="
                    text-sm
                    font-bold
                    text-slate-900
                  "
                >
                  مقالات
                </h2>

                <p
                  className="
                    mt-0.5
                    text-[10px]
                    text-muted-foreground
                  "
                >
                  {blogs.length} مقاله
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={
                openDialogBlog
              }
              className="
                gap-1
                text-xs
                text-blue-600
              "
            >
              <Plus size={14} />

              مقاله جدید
            </Button>
          </div>

          {/* Blog Table */}

          <div
            className="
              overflow-x-auto

              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            <Table>
              <TableHeader>
                <TableRow
                  className="
                    bg-slate-50/70

                    hover:bg-slate-50/70
                  "
                >
                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    عنوان
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    دسته‌بندی
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    زمان مطالعه
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    تاریخ
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    وضعیت
                  </TableHead>

                  <TableHead
                    className="
                      w-20
                      text-center
                      text-xs
                    "
                  >
                    عملیات
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {blogs.map((blog) => (
                  <TableRow
                    key={blog.id}
                    className="
                      group

                      transition-colors
                    "
                  >
                    {/* Title */}

                    <TableCell>
                      <div
                        className="
                          flex
                          items-center
                          gap-2.5
                        "
                      >
                        <div
                          className="
                            flex
                            size-8
                            shrink-0
                            items-center
                            justify-center

                            rounded-lg

                            bg-slate-50
                            text-slate-400
                          "
                        >
                          <BookOpen
                            size={14}
                          />
                        </div>

                        <p
                          className="
                            max-w-[280px]
                            truncate

                            text-xs
                            font-semibold
                            text-slate-800
                          "
                        >
                          {blog.title}
                        </p>
                      </div>
                    </TableCell>

                    {/* Category */}

                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="
                          font-normal
                        "
                      >
                        {blog.category}
                      </Badge>
                    </TableCell>

                    {/* Reading Time */}

                    <TableCell
                      className="
                        text-xs
                        text-muted-foreground
                      "
                    >
                      {blog.readingTime}
                    </TableCell>

                    {/* Date */}

                    <TableCell
                      dir="ltr"
                      className="
                        text-right
                        text-xs
                        text-muted-foreground
                      "
                    >
                      {blog.date}
                    </TableCell>

                    {/* Status */}

                    <TableCell>
                      <StatusBadge
                        status={
                          blog.status
                        }
                      />
                    </TableCell>

                    {/* Actions */}

                    <TableCell>
                      <BlogActions
                        blog={blog}
                        onDelete={() =>
                          openDeleteBlog(
                            blog,
                          )
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        {/* ==================================================
            Projects Table
        ================================================== */}

        <section
          className="
            overflow-hidden

            rounded-xl

            border

            bg-white

            shadow-sm
            shadow-slate-200/40
          "
        >
          {/* Header */}

          <div
            className="
              flex
              items-center
              justify-between

              border-b

              px-5
              py-4
            "
          >
            <div
              className="
                flex
                items-center
                gap-2.5
              "
            >
              <div
                className="
                  flex
                  size-8
                  items-center
                  justify-center

                  rounded-lg

                  bg-violet-50
                  text-violet-600
                "
              >
                <FolderKanban
                  size={15}
                />
              </div>

              <div>
                <h2
                  className="
                    text-sm
                    font-bold
                    text-slate-900
                  "
                >
                  پروژه‌ها
                </h2>

                <p
                  className="
                    mt-0.5
                    text-[10px]
                    text-muted-foreground
                  "
                >
                  {projects.length} پروژه
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={
                openDialogProject
              }
              className="
                gap-1
                text-xs
                text-blue-600
              "
            >
              <Plus size={14} />

              پروژه جدید
            </Button>
          </div>

          {/* Project Table */}

          <div
            className="
              overflow-x-auto

              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            <Table>
              <TableHeader>
                <TableRow
                  className="
                    bg-slate-50/70

                    hover:bg-slate-50/70
                  "
                >
                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    عنوان
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    تکنولوژی‌ها
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    تاریخ
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    ویژه
                  </TableHead>

                  <TableHead
                    className="
                      text-right
                      text-xs
                    "
                  >
                    وضعیت
                  </TableHead>

                  <TableHead
                    className="
                      w-20
                      text-center
                      text-xs
                    "
                  >
                    عملیات
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {projects.map(
                  (project) => (
                    <TableRow
                      key={project.id}
                    >
                      {/* Project title */}

                      <TableCell>
                        <div
                          className="
                            flex
                            items-center
                            gap-2.5
                          "
                        >
                          <div
                            className="
                              flex
                              size-8
                              shrink-0
                              items-center
                              justify-center

                              rounded-lg

                              bg-slate-50
                              text-slate-400
                            "
                          >
                            <BriefcaseBusiness
                              size={14}
                            />
                          </div>

                          <p
                            className="
                              max-w-[250px]
                              truncate

                              text-xs
                              font-semibold
                              text-slate-800
                            "
                          >
                            {
                              project.title
                            }
                          </p>
                        </div>
                      </TableCell>

                      {/* Technologies */}

                      <TableCell>
                        <div
                          className="
                            flex
                            max-w-[320px]
                            flex-wrap
                            gap-1
                          "
                        >
                          {project.technologies.map(
                            (tech) => (
                              <Badge
                                key={
                                  tech
                                }
                                variant="outline"
                                className="
                                  px-2
                                  py-0.5

                                  text-[10px]
                                  font-normal
                                "
                              >
                                {tech}
                              </Badge>
                            ),
                          )}
                        </div>
                      </TableCell>

                      {/* Date */}

                      <TableCell
                        dir="ltr"
                        className="
                          text-right
                          text-xs
                          text-muted-foreground
                        "
                      >
                        {project.date}
                      </TableCell>

                      {/* Featured */}

                      <TableCell>
                        {project.featured ? (
                          <Badge
                            className="
                              border-amber-200
                              bg-amber-50

                              text-amber-700

                              hover:bg-amber-50
                            "
                          >
                            ویژه
                          </Badge>
                        ) : (
                          <span
                            className="
                              text-xs
                              text-muted-foreground
                            "
                          >
                            معمولی
                          </span>
                        )}
                      </TableCell>

                      {/* Status */}

                      <TableCell>
                        <StatusBadge
                          status={
                            project.status
                          }
                        />
                      </TableCell>

                      {/* Actions */}

                      <TableCell>
                        <ProjectActions
                          project={
                            project
                          }
                          onDelete={() =>
                            openDeleteProject(
                              project,
                            )
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ),
                )}
              </TableBody>
            </Table>
          </div>
        </section>
      </div>

      {/* ====================================================
          Project Modal
      ==================================================== */}

      {visibleProject && (
        <ProjectModal
          onClose={() =>
            setVisibleProject(false)
          }
          onSubmit={
            handleCreateProject
          }
        />
      )}

      {/* ====================================================
          Blog Modal
      ==================================================== */}

      {visibleBlog && (
        <BlogModal
          onClose={() =>
            setVisibleBlog(false)
          }
          onSubmit={
            handleCreateBlog
          }
        />
      )}

      {/* ====================================================
          Delete Confirmation Dialog
      ==================================================== */}

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null);
          }
        }}
      >
        <AlertDialogContent
          dir="rtl"
          className="sm:max-w-md"
        >
          <AlertDialogHeader
            className="text-right"
          >
            <AlertDialogTitle>
              حذف{" "}
              {deleteTarget?.type ===
              "blog"
                ? "مقاله"
                : "پروژه"}
            </AlertDialogTitle>

            <AlertDialogDescription>
              آیا از حذف «
              <strong>
                {deleteTarget?.title}
              </strong>
              » مطمئن هستید؟ این عملیات
              قابل بازگشت نیست.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter
            className="
              gap-2

              sm:flex-row-reverse
              sm:justify-start
            "
          >
            <AlertDialogAction
              onClick={
                handleDelete
              }
              className="
                bg-red-600
                text-white

                hover:bg-red-700
              "
            >
              حذف
            </AlertDialogAction>

            <AlertDialogCancel>
              انصراف
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
};

// ============================================================
// Status Badge
// ============================================================

// Displays the status of blogs and projects.
const StatusBadge = ({
  status,
}: {
  status: ContentStatus;
}) => {
  if (status === "published") {
    return (
      <Badge
        variant="outline"
        className="
          border-emerald-200
          bg-emerald-50

          text-emerald-700
        "
      >
        <span
          className="
            ml-1.5
            size-1.5
            rounded-full
            bg-emerald-500
          "
        />

        منتشر شده
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className="
        border-amber-200
        bg-amber-50

        text-amber-700
      "
    >
      <span
        className="
          ml-1.5
          size-1.5
          rounded-full
          bg-amber-500
        "
      />

      پیش‌نویس
    </Badge>
  );
};

// ============================================================
// Blog Actions
// ============================================================

interface BlogActionsProps {
  blog: BlogItem;
  onDelete: () => void;
}

const BlogActions = ({
  blog,
  onDelete,
}: BlogActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
      >
        <Button
          variant="ghost"
          size="icon-sm"
          className="
            mx-auto
            text-muted-foreground
          "
        >
          <MoreVertical
            size={16}
          />

          <span className="sr-only">
            عملیات {blog.title}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        dir="rtl"
        className="w-36"
      >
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
          onClick={onDelete}
          className="
            text-red-600

            focus:bg-red-50
            focus:text-red-600
          "
        >
          <Trash2 size={14} />

          حذف
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ============================================================
// Project Actions
// ============================================================

interface ProjectActionsProps {
  project: ProjectItem;
  onDelete: () => void;
}

const ProjectActions = ({
  project,
  onDelete,
}: ProjectActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
      >
        <Button
          variant="ghost"
          size="icon-sm"
          className="
            mx-auto
            text-muted-foreground
          "
        >
          <MoreVertical
            size={16}
          />

          <span className="sr-only">
            عملیات {project.title}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        dir="rtl"
        className="w-36"
      >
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
          onClick={onDelete}
          className="
            text-red-600

            focus:bg-red-50
            focus:text-red-600
          "
        >
          <Trash2 size={14} />

          حذف
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CreatePage;