"use client";

// ============================================================
// Imports
// ============================================================

import {
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
  useEffect,
  useState,
} from "react";

import {
  FolderKanban,
  Globe,
  ImageIcon,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

// shadcn/ui components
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

// ============================================================
// Types
// ============================================================

// Final project data that will be sent to the parent component.
export interface ProjectFormData {
  title: string;
  description: string;
  image: string;
  slug: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

// Props received by the ProjectModal component.
interface ProjectModalProps {
  onClose: () => void;

  onSubmit?: (data: ProjectFormData, imageFile: File | null) => void;
}

// ============================================================
// Initial Form State
// ============================================================

// Initial values used when creating a new project.
const initialForm: ProjectFormData = {
  title: "",
  description: "",
  image: "",
  slug: "",
  technologies: [],
  demoUrl: "",
  githubUrl: "",
  featured: false,
};

// ============================================================
// Project Modal
// ============================================================

const ProjectModal = ({ onClose, onSubmit }: ProjectModalProps) => {
  // ==========================================================
  // Form State
  // ==========================================================

  // Stores all normal project fields.
  const [form, setForm] = useState<ProjectFormData>(initialForm);

  // Stores the temporary technology input.
  const [technology, setTechnology] = useState("");

  // Stores the actual selected image file.
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Stores the temporary browser preview URL.
  const [imagePreview, setImagePreview] = useState("");

  // ==========================================================
  // Cleanup Preview URL
  // ==========================================================

  // Releases the blob URL when the component unmounts
  // or when the preview URL changes.
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // ==========================================================
  // Normal Inputs
  // ==========================================================

  // Handles title, slug, description and URL inputs.
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // Image Picker
  // ==========================================================

  // Handles selecting or replacing the project image.
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Stop when no file is selected.
    if (!file) return;

    // Make sure the selected file is an image.
    if (!file.type.startsWith("image/")) {
      alert("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }

    // Limit image size to 5MB.
    if (file.size > 5 * 1024 * 1024) {
      alert("حجم تصویر نباید بیشتر از 5 مگابایت باشد.");

      return;
    }

    // Release the previous preview URL.
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    // Create a temporary preview URL.
    const previewUrl = URL.createObjectURL(file);

    // Save the actual file.
    setImageFile(file);

    // Save the preview URL.
    setImagePreview(previewUrl);

    // Store only the file name in the current form.
    setForm((prev) => ({
      ...prev,
      image: file.name,
    }));

    // Reset the file input.
    e.target.value = "";
  };

  // ==========================================================
  // Remove Image
  // ==========================================================

  // Removes the selected project image.
  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");

    setForm((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // ==========================================================
  // Technologies
  // ==========================================================

  // Adds a new technology to the technologies array.
  const addTechnology = () => {
    const value = technology.trim();

    // Ignore empty values.
    if (!value) return;

    // Prevent duplicate technologies.
    const exists = form.technologies.some(
      (item) => item.toLowerCase() === value.toLowerCase(),
    );

    if (exists) {
      setTechnology("");
      return;
    }

    // Add technology to the project.
    setForm((prev) => ({
      ...prev,
      technologies: [...prev.technologies, value],
    }));

    // Clear technology input.
    setTechnology("");
  };

  // Removes a technology from the array.
  const removeTechnology = (tech: string) => {
    setForm((prev) => ({
      ...prev,

      technologies: prev.technologies.filter((item) => item !== tech),
    }));
  };

  // Allows adding technologies using the Enter key.
  const handleTechnologyKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTechnology();
    }
  };

  // ==========================================================
  // Featured Switch
  // ==========================================================

  // Updates the featured boolean value.
  const handleFeaturedChange = (checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      featured: checked,
    }));
  };

  // ==========================================================
  // Reset Form
  // ==========================================================

  // Resets all form state to its initial values.
  const resetForm = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setForm(initialForm);
    setTechnology("");
    setImageFile(null);
    setImagePreview("");
  };

  // ==========================================================
  // Close Dialog
  // ==========================================================

  // Resets the form before closing the dialog.
  const handleClose = () => {
    resetForm();
    onClose();
  };

  // ==========================================================
  // Dialog Open State
  // ==========================================================

  // Handles closing caused by:
  // - clicking outside the dialog
  // - pressing Escape
  // - clicking the built-in shadcn close button
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };

  // ==========================================================
  // Submit Project
  // ==========================================================

  // Validates and sends the project data to the parent.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Project image is required.
    if (!imageFile) {
      alert("لطفاً تصویر پروژه را انتخاب کنید.");

      return;
    }

    // Send project data and image file.
    onSubmit?.(
      {
        ...form,

        demoUrl: form.demoUrl?.trim() || undefined,

        githubUrl: form.githubUrl?.trim() || undefined,
      },

      imageFile,
    );

    resetForm();
    onClose();
  };

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        dir="rtl"
        className="
          max-h-[94vh]
          overflow-y-auto
          border-slate-200
          p-0

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          sm:max-w-2xl
        "
      >
        {/* ==================================================
            Dialog Header
        ================================================== */}

        <DialogHeader
          className="
            sticky
            top-0
            z-20

            border-b
            border-slate-100

            bg-background/95

            px-5
            py-4

            backdrop-blur-xl

            sm:text-right
          "
        >
          <div
            className="
              flex
              items-center
              gap-2.5
            "
          >
            {/* Header icon */}

            <div
              className="
                flex
                size-9
                shrink-0
                items-center
                justify-center

                rounded-xl

                bg-blue-50
                text-blue-600
              "
            >
              <FolderKanban size={18} />
            </div>

            {/* Header text */}

            <div>
              <DialogTitle
                className="
                  text-sm
                  font-bold
                  text-slate-900
                "
              >
                تعریف پروژه جدید
              </DialogTitle>

              <DialogDescription
                className="
                  mt-1
                  text-[11px]
                "
              >
                اطلاعات پروژه را وارد کنید
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* ==================================================
            Project Form
        ================================================== */}

        <form onSubmit={handleSubmit} className="space-y-4 px-5 pb-5">
          {/* =================================================
              Title + Slug
          ================================================= */}

          <div
            className="
              grid
              grid-cols-1
              gap-3

              md:grid-cols-2
            "
          >
            {/* Project Title */}

            <div className="space-y-1.5">
              <Label htmlFor="project-title" className="text-xs">
                عنوان پروژه
              </Label>

              <Input
                id="project-title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="مثلاً وب‌سایت فروشگاهی"
                className="
                  h-9
                  bg-slate-50
                  text-xs
                "
              />
            </div>

            {/* Project Slug */}

            <div className="space-y-1.5">
              <Label htmlFor="project-slug" className="text-xs">
                Slug
              </Label>

              <Input
                id="project-slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                dir="ltr"
                placeholder="ecommerce-website"
                className="
                  h-9
                  bg-slate-50
                  text-left
                  text-xs
                "
              />
            </div>
          </div>

          {/* =================================================
              Description
          ================================================= */}

          <div className="space-y-1.5">
            <Label htmlFor="project-description" className="text-xs">
              توضیحات پروژه
            </Label>

            <Textarea
              id="project-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
              placeholder="توضیح کوتاهی درباره پروژه، هدف آن و قابلیت‌های اصلی..."
              className="
                min-h-24
                resize-none
                bg-slate-50
                text-xs
                leading-6
              "
            />
          </div>

          {/* =================================================
              Image Picker
          ================================================= */}

          <div className="space-y-1.5">
            <Label className="text-xs">تصویر پروژه</Label>

            {!imageFile ? (
              // ----------------------------------------------
              // No image selected
              // ----------------------------------------------

              <label
                htmlFor="project-image"
                className="
                  group

                  flex
                  cursor-pointer
                  items-center
                  justify-between
                  gap-3

                  rounded-xl
                  border
                  border-dashed

                  bg-muted/40

                  px-4
                  py-3

                  transition-colors

                  hover:border-blue-400
                  hover:bg-blue-50/40
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <div
                    className="
                      flex
                      size-9
                      items-center
                      justify-center

                      rounded-lg

                      border
                      bg-background

                      text-muted-foreground
                    "
                  >
                    <ImageIcon size={16} />
                  </div>

                  <div>
                    <p
                      className="
                        text-xs
                        font-medium
                      "
                    >
                      انتخاب تصویر پروژه
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-[10px]
                        text-muted-foreground
                      "
                    >
                      PNG, JPG, JPEG, WEBP — حداکثر 5MB
                    </p>
                  </div>
                </div>

                <span
                  className="
                    flex
                    items-center
                    gap-1.5

                    rounded-md
                    border

                    bg-background

                    px-2.5
                    py-1.5

                    text-[11px]
                    font-medium

                    text-blue-600
                  "
                >
                  <Upload size={13} />
                  انتخاب فایل
                </span>

                {/* Hidden native file picker */}

                <input
                  id="project-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              // ----------------------------------------------
              // Selected image
              // ----------------------------------------------

              <div
                className="
                  flex
                  items-center
                  justify-between
                  gap-3

                  rounded-xl
                  border

                  bg-muted/30

                  p-2.5
                "
              >
                {/* Image information */}

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                  "
                >
                  {/* Image preview */}

                  <div
                    className="
                      h-12
                      w-16
                      shrink-0

                      overflow-hidden
                      rounded-lg

                      border
                      bg-background
                    "
                  >
                    <img
                      src={imagePreview}
                      alt="Project preview"
                      className="
                        h-full
                        w-full
                        object-cover
                      "
                    />
                  </div>

                  {/* File information */}

                  <div className="min-w-0">
                    <p
                      className="
                        max-w-[250px]
                        truncate

                        text-xs
                        font-medium
                      "
                    >
                      {imageFile.name}
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        text-muted-foreground
                      "
                    >
                      {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                {/* Image actions */}

                <div
                  className="
                    flex
                    items-center
                    gap-1
                  "
                >
                  {/* Replace image */}

                  <label
                    htmlFor="project-image-replace"
                    className="
                      cursor-pointer

                      rounded-md

                      px-2.5
                      py-1.5

                      text-[11px]
                      font-medium
                      text-blue-600

                      transition-colors

                      hover:bg-blue-50
                    "
                  >
                    تغییر
                  </label>

                  <input
                    id="project-image-replace"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  {/* Remove image */}

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={removeImage}
                    className="
                      text-muted-foreground

                      hover:bg-red-50
                      hover:text-red-600
                    "
                  >
                    <Trash2 size={15} />

                    <span className="sr-only">حذف تصویر</span>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* =================================================
              Technologies
          ================================================= */}

          <div className="space-y-1.5">
            <Label htmlFor="technology" className="text-xs">
              تکنولوژی‌های استفاده شده
            </Label>

            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <Input
                id="technology"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                onKeyDown={handleTechnologyKeyDown}
                placeholder="مثلاً Next.js"
                className="
                  h-9
                  bg-slate-50
                  text-xs
                "
              />

              <Button
                type="button"
                size="sm"
                onClick={addTechnology}
                className="
                  h-9
                  shrink-0
                  gap-1.5
                "
              >
                <Plus size={14} />
                افزودن
              </Button>
            </div>

            {/* Selected technology badges */}

            {form.technologies.length > 0 && (
              <div
                className="
                  flex
                  flex-wrap
                  gap-1.5
                  pt-1
                "
              >
                {form.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="
                        gap-1
                        rounded-full
                        px-2.5
                        py-1
                        text-[11px]
                      "
                  >
                    {tech}

                    <button
                      type="button"
                      onClick={() => removeTechnology(tech)}
                      className="
                          rounded-full
                          p-0.5

                          text-muted-foreground

                          hover:bg-muted
                          hover:text-foreground
                        "
                    >
                      <X size={10} />

                      <span className="sr-only">حذف {tech}</span>
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* =================================================
              Demo + GitHub URLs
          ================================================= */}

          <div
            className="
              grid
              grid-cols-1
              gap-3

              md:grid-cols-2
            "
          >
            {/* Demo URL */}

            <div className="space-y-1.5">
              <Label htmlFor="demoUrl" className="text-xs">
                لینک دمو
                <span
                  className="
                    mr-1
                    font-normal
                    text-muted-foreground
                  "
                >
                  اختیاری
                </span>
              </Label>

              <div className="relative">
                <Globe
                  size={14}
                  className="
                    pointer-events-none

                    absolute
                    left-3
                    top-1/2

                    -translate-y-1/2

                    text-muted-foreground
                  "
                />

                <Input
                  id="demoUrl"
                  name="demoUrl"
                  type="url"
                  value={form.demoUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  dir="ltr"
                  className="
                    h-9
                    bg-slate-50
                    pl-9
                    text-left
                    text-xs
                  "
                />
              </div>
            </div>

            {/* GitHub URL */}

            <div className="space-y-1.5">
              <Label htmlFor="githubUrl" className="text-xs">
                لینک GitHub
                <span
                  className="
                    mr-1
                    font-normal
                    text-muted-foreground
                  "
                >
                  اختیاری
                </span>
              </Label>

              <div className="relative">
                <FaGithub
                  size={14}
                  className="
                    pointer-events-none

                    absolute
                    left-3
                    top-1/2

                    -translate-y-1/2

                    text-muted-foreground
                  "
                />

                <Input
                  id="githubUrl"
                  name="githubUrl"
                  type="url"
                  value={form.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  dir="ltr"
                  className="
                    h-9
                    bg-slate-50
                    pl-9
                    text-left
                    text-xs
                  "
                />
              </div>
            </div>
          </div>

          {/* =================================================
              Featured Project
          ================================================= */}

          <div
            className="
              flex
              items-center
              justify-between
              gap-4

              rounded-xl
              border

              bg-muted/30

              px-3.5
              py-2.5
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

                  bg-amber-50
                  text-amber-500
                "
              >
                <Star size={15} />
              </div>

              <div>
                <Label
                  htmlFor="featured"
                  className="
                    cursor-pointer
                    text-xs
                  "
                >
                  پروژه ویژه
                </Label>

                <p
                  className="
                    mt-0.5
                    text-[10px]
                    text-muted-foreground
                  "
                >
                  نمایش در بخش پروژه‌های منتخب
                </p>
              </div>
            </div>

            {/* shadcn Switch */}

            <Switch
              id="featured"
              checked={form.featured}
              onCheckedChange={handleFeaturedChange}
            />
          </div>

          {/* =================================================
              Dialog Footer
          ================================================= */}

          <DialogFooter
            className="
              gap-2

              border-t
              pt-4

              sm:flex-row-reverse
              sm:justify-start
            "
          >
            {/* Submit project */}

            <Button type="submit" size="sm" className="min-w-24">
              ایجاد پروژه
            </Button>

            {/* Cancel */}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClose}
            >
              انصراف
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
