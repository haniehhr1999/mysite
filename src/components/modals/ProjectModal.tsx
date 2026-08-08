"use client";

import { ChangeEvent, FormEvent, KeyboardEvent, useState } from "react";
import {
  X,
  Plus,
  Globe,
  Star,
  FolderKanban,
  Upload,
  ImageIcon,
  Trash2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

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

interface ProjectModalProps {
  onClose: () => void;

  onSubmit?: (
    data: ProjectFormData,
    imageFile: File | null,
  ) => void;
}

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

const ProjectModal = ({
  onClose,
  onSubmit,
}: ProjectModalProps) => {
  const [form, setForm] =
    useState<ProjectFormData>(initialForm);

  const [technology, setTechnology] = useState("");

  const [imageFile, setImageFile] =
    useState<File | null>(null);

  const [imagePreview, setImagePreview] =
    useState("");

  // ----------------------------
  // Inputs
  // ----------------------------

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ----------------------------
  // Image
  // ----------------------------

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFile(file);
    setImagePreview(previewUrl);

    setForm((prev) => ({
      ...prev,
      image: file.name,
    }));
  };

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

  // ----------------------------
  // Technologies
  // ----------------------------

  const addTechnology = () => {
    const value = technology.trim();

    if (!value) return;

    const exists = form.technologies.some(
      (item) =>
        item.toLowerCase() === value.toLowerCase(),
    );

    if (exists) {
      setTechnology("");
      return;
    }

    setForm((prev) => ({
      ...prev,
      technologies: [
        ...prev.technologies,
        value,
      ],
    }));

    setTechnology("");
  };

  const removeTechnology = (tech: string) => {
    setForm((prev) => ({
      ...prev,
      technologies:
        prev.technologies.filter(
          (item) => item !== tech,
        ),
    }));
  };

  const handleTechnologyKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTechnology();
    }
  };

  // ----------------------------
  // Reset
  // ----------------------------

  const resetForm = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setForm(initialForm);
    setTechnology("");
    setImageFile(null);
    setImagePreview("");
  };

  // ----------------------------
  // Close
  // ----------------------------

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // ----------------------------
  // Submit
  // ----------------------------

  const handleSubmit = (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!imageFile) {
      alert("لطفاً تصویر پروژه را انتخاب کنید.");
      return;
    }

    onSubmit?.(
      {
        ...form,

        demoUrl:
          form.demoUrl?.trim() || undefined,

        githubUrl:
          form.githubUrl?.trim() || undefined,
      },
      imageFile,
    );

    resetForm();
    onClose();
  };

  // ----------------------------
  // Common styles
  // ----------------------------

  const inputStyle = `
    h-10
    w-full
    rounded-lg
    border
    border-slate-200
    bg-slate-50
    px-3
    text-[13px]
    text-slate-800
    outline-none
    transition
    placeholder:text-slate-400
    focus:border-blue-400
    focus:bg-white
    focus:ring-2
    focus:ring-blue-500/10
  `;

  const labelStyle = `
    mb-1.5
    block
    text-xs
    font-semibold
    text-slate-700
  `;

  return (
    <div
      className="
        fixed inset-0 z-50
        flex
        items-center
        justify-center
        bg-slate-950/45
        px-4
        py-4
        backdrop-blur-[2px]
      "
      onMouseDown={handleClose}
    >
      {/* Modal */}
      <div
        onMouseDown={(e) =>
          e.stopPropagation()
        }
        dir="rtl"
        className="
          relative
          max-h-[94vh]
          w-full
          max-w-2xl
          overflow-y-auto

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-2xl
          shadow-slate-950/20
        "
      >
        {/* ================= Header ================= */}

        <div
          className="
            sticky top-0 z-20
            flex
            items-center
            justify-between
            border-b
            border-slate-100
            bg-white/95
            px-5
            py-3.5
            backdrop-blur-xl
          "
        >
          <div className="flex items-center gap-2.5">
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                bg-blue-50
                text-blue-600
              "
            >
              <FolderKanban size={18} />
            </div>

            <div>
              <h2
                className="
                  text-[15px]
                  font-bold
                  text-slate-900
                "
              >
                تعریف پروژه جدید
              </h2>

              <p
                className="
                  mt-0.5
                  text-[11px]
                  text-slate-400
                "
              >
                اطلاعات پروژه را وارد کنید
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              text-slate-400
              transition
              hover:bg-slate-100
              hover:text-slate-700
            "
          >
            <X size={17} />
          </button>
        </div>

        {/* ================= Form ================= */}

        <form
          onSubmit={handleSubmit}
          className="
            space-y-4
            px-5
            py-4
          "
        >
          {/* Title + Slug */}

          <div
            className="
              grid
              grid-cols-1
              gap-3
              md:grid-cols-2
            "
          >
            {/* Title */}

            <div>
              <label
                htmlFor="title"
                className={labelStyle}
              >
                عنوان پروژه
              </label>

              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="مثلاً وب‌سایت فروشگاهی"
                className={inputStyle}
              />
            </div>

            {/* Slug */}

            <div>
              <label
                htmlFor="slug"
                className={labelStyle}
              >
                Slug
              </label>

              <input
                id="slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                placeholder="ecommerce-website"
                dir="ltr"
                className={`${inputStyle} text-left`}
              />
            </div>
          </div>

          {/* ================= Description ================= */}

          <div>
            <label
              htmlFor="description"
              className={labelStyle}
            >
              توضیحات پروژه
            </label>

            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
              placeholder="توضیح کوتاهی درباره پروژه، هدف آن و قابلیت‌های اصلی..."
              className="
                w-full
                resize-none
                rounded-lg
                border
                border-slate-200
                bg-slate-50
                px-3
                py-2.5
                text-[13px]
                leading-6
                text-slate-800
                outline-none
                transition
                placeholder:text-slate-400
                focus:border-blue-400
                focus:bg-white
                focus:ring-2
                focus:ring-blue-500/10
              "
            />
          </div>

          {/* ================= Image Picker ================= */}

          <div>
            <label
              className={labelStyle}
            >
              تصویر پروژه
            </label>

            {!imageFile ? (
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
                  border-slate-300
                  bg-slate-50
                  px-4
                  py-3
                  transition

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
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      bg-white
                      text-slate-400
                      shadow-sm
                      transition
                      group-hover:text-blue-600
                    "
                  >
                    <ImageIcon size={17} />
                  </div>

                  <div>
                    <p
                      className="
                        text-xs
                        font-semibold
                        text-slate-700
                      "
                    >
                      انتخاب تصویر پروژه
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-[10px]
                        text-slate-400
                      "
                    >
                      PNG, JPG, JPEG, WEBP
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-1.5
                    rounded-lg
                    bg-white
                    px-3
                    py-2
                    text-[11px]
                    font-semibold
                    text-blue-600
                    shadow-sm
                  "
                >
                  <Upload size={14} />

                  انتخاب فایل
                </div>

                <input
                  id="project-image"
                  type="file"
                  accept="
                    image/png,
                    image/jpeg,
                    image/jpg,
                    image/webp
                  "
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div
                className="
                  flex
                  items-center
                  justify-between
                  gap-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  p-2.5
                "
              >
                {/* Preview + file info */}

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                  "
                >
                  <div
                    className="
                      h-12
                      w-16
                      shrink-0
                      overflow-hidden
                      rounded-lg
                      border
                      border-slate-200
                      bg-white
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

                  <div className="min-w-0">
                    <p
                      className="
                        max-w-[250px]
                        truncate
                        text-xs
                        font-semibold
                        text-slate-700
                      "
                    >
                      {imageFile.name}
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        text-slate-400
                      "
                    >
                      {(
                        imageFile.size /
                        1024 /
                        1024
                      ).toFixed(2)}{" "}
                      MB
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-1
                  "
                >
                  <label
                    htmlFor="project-image-replace"
                    className="
                      cursor-pointer
                      rounded-lg
                      px-2.5
                      py-2
                      text-[11px]
                      font-semibold
                      text-blue-600
                      transition
                      hover:bg-blue-50
                    "
                  >
                    تغییر
                  </label>

                  <input
                    id="project-image-replace"
                    type="file"
                    accept="
                      image/png,
                      image/jpeg,
                      image/jpg,
                      image/webp
                    "
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-lg
                      text-slate-400
                      transition
                      hover:bg-red-50
                      hover:text-red-500
                    "
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ================= Technologies ================= */}

          <div>
            <label
              htmlFor="technology"
              className={labelStyle}
            >
              تکنولوژی‌های استفاده شده
            </label>

            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <input
                id="technology"
                value={technology}
                onChange={(e) =>
                  setTechnology(
                    e.target.value,
                  )
                }
                onKeyDown={
                  handleTechnologyKeyDown
                }
                placeholder="مثلاً Next.js"
                className={inputStyle}
              />

              <button
                type="button"
                onClick={addTechnology}
                className="
                  flex
                  h-10
                  shrink-0
                  items-center
                  justify-center
                  gap-1.5
                  rounded-lg
                  bg-slate-900
                  px-3.5
                  text-[11px]
                  font-semibold
                  text-white
                  transition
                  hover:bg-slate-800
                "
              >
                <Plus size={14} />

                افزودن
              </button>
            </div>

            {form.technologies.length > 0 && (
              <div
                className="
                  mt-2
                  flex
                  flex-wrap
                  gap-1.5
                "
              >
                {form.technologies.map(
                  (tech) => (
                    <div
                      key={tech}
                      className="
                        flex
                        items-center
                        gap-1.5
                        rounded-full
                        border
                        border-blue-100
                        bg-blue-50
                        px-2.5
                        py-1
                        text-[11px]
                        font-medium
                        text-blue-700
                      "
                    >
                      {tech}

                      <button
                        type="button"
                        onClick={() =>
                          removeTechnology(
                            tech,
                          )
                        }
                        className="
                          flex
                          items-center
                          justify-center
                          rounded-full
                          hover:bg-blue-100
                        "
                      >
                        <X size={11} />
                      </button>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>

          {/* ================= URLs ================= */}

          <div
            className="
              grid
              grid-cols-1
              gap-3
              md:grid-cols-2
            "
          >
            {/* Demo */}

            <div>
              <label
                htmlFor="demoUrl"
                className={labelStyle}
              >
                لینک دمو

                <span
                  className="
                    mr-1
                    font-normal
                    text-slate-400
                  "
                >
                  اختیاری
                </span>
              </label>

              <div className="relative">
                <Globe
                  size={15}
                  className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="demoUrl"
                  name="demoUrl"
                  type="url"
                  value={form.demoUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  dir="ltr"
                  className={`
                    ${inputStyle}
                    pl-9
                    text-left
                  `}
                />
              </div>
            </div>

            {/* Github */}

            <div>
              <label
                htmlFor="githubUrl"
                className={labelStyle}
              >
                لینک GitHub

                <span
                  className="
                    mr-1
                    font-normal
                    text-slate-400
                  "
                >
                  اختیاری
                </span>
              </label>

              <div className="relative">
                <FaGithub
                  size={15}
                  className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="githubUrl"
                  name="githubUrl"
                  type="url"
                  value={form.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  dir="ltr"
                  className={`
                    ${inputStyle}
                    pl-9
                    text-left
                  `}
                />
              </div>
            </div>
          </div>

          {/* ================= Featured ================= */}

          <div
            className="
              flex
              items-center
              justify-between
              rounded-xl
              border
              border-slate-200
              bg-slate-50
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
                  h-8
                  w-8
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
                <p
                  className="
                    text-xs
                    font-semibold
                    text-slate-800
                  "
                >
                  پروژه ویژه
                </p>

                <p
                  className="
                    mt-0.5
                    text-[10px]
                    text-slate-400
                  "
                >
                  نمایش در بخش پروژه‌های منتخب
                </p>
              </div>
            </div>

            {/* Switch */}

            <button
              type="button"
              role="switch"
              aria-checked={form.featured}
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  featured:
                    !prev.featured,
                }))
              }
              className={`
                relative
                h-6
                w-11
                rounded-full
                transition-colors
                duration-200

                ${
                  form.featured
                    ? "bg-blue-600"
                    : "bg-slate-300"
                }
              `}
            >
              <span
                className={`
                  absolute
                  top-1
                  h-4
                  w-4
                  rounded-full
                  bg-white
                  shadow-sm
                  transition-all
                  duration-200

                  ${
                    form.featured
                      ? "right-6"
                      : "right-1"
                  }
                `}
              />
            </button>
          </div>

          {/* ================= Footer ================= */}

          <div
            className="
              flex
              items-center
              justify-end
              gap-2
              border-t
              border-slate-100
              pt-3
            "
          >
            <button
              type="button"
              onClick={handleClose}
              className="
                h-9
                rounded-lg
                border
                border-slate-200
                px-4
                text-[12px]
                font-semibold
                text-slate-600
                transition
                hover:bg-slate-50
                hover:text-slate-900
              "
            >
              انصراف
            </button>

            <button
              type="submit"
              className="
                h-9
                rounded-lg
                bg-blue-600
                px-5
                text-[12px]
                font-semibold
                text-white
                shadow-sm
                transition
                hover:bg-blue-700
                active:scale-[0.98]
              "
            >
              ایجاد پروژه
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;