"use client";

// ============================================================
// Imports
// ============================================================

import {
  ChangeEvent,
  FormEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

import {
  Bold,
  Code2,
  FileText,
  Heading1,
  Heading2,
  Heading3,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Plus,
  Quote,
  Redo2,
  Send,
  Strikethrough,
  Trash2,
  Undo2,
  Upload,
  X,
} from "lucide-react";

// ============================================================
// Types
// ============================================================

// Data structure that will be sent when the blog form is submitted.
export interface BlogFormData {
  title: string;
  slug: string;
  category: string;
  readingTime: string;
  image: string;
  content: string;
}

// Props received by the BlogModal component.
interface BlogModalProps {
  onClose: () => void;

  onSubmit?: (
    data: BlogFormData,
    coverImage: File | null,
  ) => void;
}

// Props used by each toolbar button.
interface ToolbarButtonProps {
  children: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
}

// ============================================================
// Initial Form State
// ============================================================

// Initial values used when the modal is opened or reset.
const initialForm: BlogFormData = {
  title: "",
  slug: "",
  category: "",
  readingTime: "",
  image: "",
  content: "",
};

// ============================================================
// Reusable Toolbar Button
// ============================================================

// A small reusable button used inside the Tiptap toolbar.
const ToolbarButton = ({
  children,
  onClick,
  active = false,
  disabled = false,
  title,
}: ToolbarButtonProps) => {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`
        flex
        h-8
        w-8
        shrink-0
        items-center
        justify-center
        rounded-md
        transition

        ${
          active
            ? "bg-blue-100 text-blue-700"
            : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        }

        disabled:pointer-events-none
        disabled:opacity-30
      `}
    >
      {children}
    </button>
  );
};

// ============================================================
// Toolbar Separator
// ============================================================

// A visual separator used between toolbar button groups.
const ToolbarSeparator = () => {
  return (
    <div
      className="
        mx-1
        h-5
        w-px
        shrink-0
        bg-slate-200
      "
    />
  );
};

// ============================================================
// Blog Modal Component
// ============================================================

const BlogModal = ({
  onClose,
  onSubmit,
}: BlogModalProps) => {
  // ==========================================================
  // Form State
  // ==========================================================

  // Stores normal blog fields such as title, slug and category.
  const [form, setForm] =
    useState<BlogFormData>(initialForm);

  // Stores the selected cover image file.
  const [coverImage, setCoverImage] =
    useState<File | null>(null);

  // Stores a temporary browser URL used to preview the cover image.
  const [coverPreview, setCoverPreview] =
    useState("");

  // Reference used to open the hidden image input inside the editor.
  const editorImageInputRef =
    useRef<HTMLInputElement>(null);

  // ==========================================================
  // Tiptap Editor
  // ==========================================================

  // Initializes the Tiptap editor.
  const editor = useEditor({
    extensions: [
      // StarterKit provides common editor features such as
      // bold, italic, strike, headings, lists, blockquote,
      // code block, undo, redo and link support.
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },

        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
        },
      }),

      // Enables images inside the article content.
      Image.configure({
        inline: false,

        // Base64 is enabled only for the current frontend implementation.
        // In production, images should normally be uploaded to a server/CDN.
        allowBase64: true,
      }),

      // Displays placeholder text when the editor is empty.
      Placeholder.configure({
        placeholder:
          "متن مقاله را اینجا بنویسید...",
      }),
    ],

    // Initial editor content.
    content: "",

    // Prevents SSR / hydration problems in Next.js App Router.
    immediatelyRender: false,

    // DOM attributes applied to the ProseMirror editor element.
    editorProps: {
      attributes: {
        dir: "rtl",

        // IMPORTANT:
        // Only one simple CSS class is used here.
        // This avoids the DOMTokenList error caused by passing
        // multiline class strings directly to Tiptap.
        class: "blog-editor",
      },
    },

    // Runs every time the editor content changes.
    onUpdate: ({ editor }) => {
      setForm((prev) => ({
        ...prev,
        content: editor.getHTML(),
      }));
    },
  });

  // ==========================================================
  // Lock Background Scroll
  // ==========================================================

  // Prevents the page behind the modal from scrolling.
  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  // ==========================================================
  // Cover Preview Cleanup
  // ==========================================================

  // Releases old blob URLs to avoid unnecessary memory usage.
  useEffect(() => {
    return () => {
      if (coverPreview) {
        URL.revokeObjectURL(
          coverPreview,
        );
      }
    };
  }, [coverPreview]);

  // ==========================================================
  // Normal Input Handler
  // ==========================================================

  // Updates title, slug, category and reading time fields.
  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // Cover Image Handler
  // ==========================================================

  // Handles selecting the main blog cover image.
  const handleCoverImageChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    // Stop when no file has been selected.
    if (!file) return;

    // Reject non-image files.
    if (!file.type.startsWith("image/")) {
      alert(
        "لطفاً یک فایل تصویری انتخاب کنید.",
      );

      return;
    }

    // Reject very large images.
    if (file.size > 5 * 1024 * 1024) {
      alert(
        "حجم تصویر نباید بیشتر از 5 مگابایت باشد.",
      );

      return;
    }

    // Remove the previous temporary preview URL.
    if (coverPreview) {
      URL.revokeObjectURL(
        coverPreview,
      );
    }

    // Create a temporary browser URL for image preview.
    const preview =
      URL.createObjectURL(file);

    // Save the actual File object.
    setCoverImage(file);

    // Save preview URL.
    setCoverPreview(preview);

    // Save only the file name in the form for now.
    setForm((prev) => ({
      ...prev,
      image: file.name,
    }));
  };

  // ==========================================================
  // Remove Cover Image
  // ==========================================================

  // Removes the currently selected cover image.
  const removeCoverImage = () => {
    if (coverPreview) {
      URL.revokeObjectURL(
        coverPreview,
      );
    }

    setCoverImage(null);

    setCoverPreview("");

    setForm((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // ==========================================================
  // Editor Image Handler
  // ==========================================================

  // Inserts an image directly inside the article editor.
  const handleEditorImageChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    // Editor and file must both exist.
    if (!file || !editor) return;

    // Reject non-image files.
    if (!file.type.startsWith("image/")) {
      alert(
        "لطفاً یک فایل تصویری انتخاب کنید.",
      );

      return;
    }

    // Reject very large images.
    if (file.size > 5 * 1024 * 1024) {
      alert(
        "حجم تصویر نباید بیشتر از 5 مگابایت باشد.",
      );

      return;
    }

    // FileReader converts the selected image to Base64.
    const reader = new FileReader();

    // Runs after the file has been converted.
    reader.onload = () => {
      const src = reader.result;

      if (typeof src !== "string") {
        return;
      }

      // Inserts the image into the current editor cursor position.
      editor
        .chain()
        .focus()
        .setImage({
          src,
          alt: file.name,
        })
        .run();
    };

    // Starts reading the image as Base64.
    reader.readAsDataURL(file);

    // Resets the file input so the same image can be selected again.
    e.target.value = "";
  };

  // ==========================================================
  // Link Handler
  // ==========================================================

  // Adds, updates or removes a hyperlink from selected text.
  const handleLink = () => {
    if (!editor) return;

    // Gets the current link URL when the selected text already has a link.
    const previousUrl =
      editor.getAttributes("link")
        .href as string | undefined;

    // Opens a simple browser prompt to get the URL.
    const url = window.prompt(
      "آدرس لینک را وارد کنید:",
      previousUrl ?? "https://",
    );

    // User clicked Cancel.
    if (url === null) return;

    // Empty input means remove the current link.
    if (url.trim() === "") {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();

      return;
    }

    // Adds or updates the link on the selected text.
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({
        href: url.trim(),
        target: "_blank",
      })
      .run();
  };

  // ==========================================================
  // Reset Form
  // ==========================================================

  // Clears all fields, images and editor content.
  const resetForm = () => {
    if (coverPreview) {
      URL.revokeObjectURL(
        coverPreview,
      );
    }

    setForm(initialForm);

    setCoverImage(null);

    setCoverPreview("");

    editor?.commands.clearContent();
  };

  // ==========================================================
  // Close Modal
  // ==========================================================

  // Resets the form and closes the modal.
  const handleClose = () => {
    resetForm();

    onClose();
  };

  // ==========================================================
  // Submit Blog
  // ==========================================================

  // Validates the form and returns the final blog data.
  const handleSubmit = (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    // Stop when the editor is not ready.
    if (!editor) return;

    // Prevent publishing an empty article.
    if (editor.isEmpty) {
      alert(
        "لطفاً متن مقاله را وارد کنید.",
      );

      return;
    }

    // Require a cover image.
    if (!coverImage) {
      alert(
        "لطفاً تصویر اصلی مقاله را انتخاب کنید.",
      );

      return;
    }

    // Build the final blog object.
    const blogData: BlogFormData = {
      ...form,

      // Always get the latest HTML directly from Tiptap.
      content: editor.getHTML(),
    };

    // Send the blog data and actual cover file to the parent component.
    onSubmit?.(
      blogData,
      coverImage,
    );

    // Clear everything after successful submission.
    resetForm();

    // Close the modal.
    onClose();
  };

  // ==========================================================
  // Shared Tailwind Styles
  // ==========================================================

  // Shared style used by all normal text inputs.
  const inputClass = `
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

  // Shared style used by all field labels.
  const labelClass = `
    mb-1.5
    block
    text-xs
    font-semibold
    text-slate-700
  `;

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <div
      // Clicking on the dark backdrop closes the modal.
      onMouseDown={handleClose}
      className="
        fixed
        inset-0
        z-50

        flex
        items-center
        justify-center

        bg-slate-950/45
        px-4
        py-4

        backdrop-blur-[2px]
      "
    >
      {/* ====================================================
          Modal Container
      ==================================================== */}

      <div
        dir="rtl"
        // Prevents clicks inside the modal from closing it.
        onMouseDown={(e) =>
          e.stopPropagation()
        }
        className="
          relative

          max-h-[95vh]
          w-full
          max-w-5xl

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
        {/* ==================================================
            Header
        ================================================== */}

        <div
          className="
            sticky
            top-0
            z-30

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
          {/* Header title */}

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
                h-9
                w-9
                items-center
                justify-center

                rounded-xl

                bg-blue-50
                text-blue-600
              "
            >
              <FileText size={18} />
            </div>

            <div>
              <h2
                className="
                  text-[15px]
                  font-bold
                  text-slate-900
                "
              >
                افزودن مقاله جدید
              </h2>

              <p
                className="
                  mt-0.5
                  text-[11px]
                  text-slate-400
                "
              >
                اطلاعات و محتوای مقاله را وارد کنید
              </p>
            </div>
          </div>

          {/* Close button */}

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

        {/* ==================================================
            Form
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="
            space-y-4
            px-5
            py-4
          "
        >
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
            {/* Blog title */}

            <div>
              <label
                htmlFor="title"
                className={labelClass}
              >
                عنوان مقاله
              </label>

              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="مثلاً آموزش Next.js از صفر"
                className={inputClass}
              />
            </div>

            {/* Blog slug */}

            <div>
              <label
                htmlFor="slug"
                className={labelClass}
              >
                Slug
              </label>

              <input
                id="slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                dir="ltr"
                placeholder="learn-nextjs"
                className={`
                  ${inputClass}
                  text-left
                `}
              />
            </div>
          </div>

          {/* =================================================
              Category + Reading Time
          ================================================= */}

          <div
            className="
              grid
              grid-cols-1
              gap-3

              md:grid-cols-2
            "
          >
            {/* Category */}

            <div>
              <label
                htmlFor="category"
                className={labelClass}
              >
                دسته‌بندی
              </label>

              <input
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                placeholder="مثلاً Next.js"
                className={inputClass}
              />
            </div>

            {/* Reading time */}

            <div>
              <label
                htmlFor="readingTime"
                className={labelClass}
              >
                زمان مطالعه
              </label>

              <input
                id="readingTime"
                name="readingTime"
                value={form.readingTime}
                onChange={handleChange}
                required
                placeholder="مثلاً 8 دقیقه"
                className={inputClass}
              />
            </div>
          </div>

          {/* =================================================
              Cover Image Picker
          ================================================= */}

          <div>
            <label className={labelClass}>
              تصویر اصلی مقاله
            </label>

            {!coverImage ? (
              // ------------------------------------------------
              // Empty cover image state
              // ------------------------------------------------

              <label
                htmlFor="blog-cover"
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
                    <ImageIcon
                      size={17}
                    />
                  </div>

                  <div>
                    <p
                      className="
                        text-xs
                        font-semibold
                        text-slate-700
                      "
                    >
                      تصویر اصلی مقاله
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-[10px]
                        text-slate-400
                      "
                    >
                      PNG, JPG, JPEG,
                      WEBP — Max 5MB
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

                {/* Hidden real file input */}

                <input
                  id="blog-cover"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={
                    handleCoverImageChange
                  }
                  className="hidden"
                />
              </label>
            ) : (
              // ------------------------------------------------
              // Selected cover image state
              // ------------------------------------------------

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
                {/* Image preview and file information */}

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
                      h-14
                      w-20
                      shrink-0

                      overflow-hidden
                      rounded-lg

                      border
                      border-slate-200

                      bg-white
                    "
                  >
                    <img
                      src={coverPreview}
                      alt="Blog cover preview"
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
                        max-w-[300px]
                        truncate

                        text-xs
                        font-semibold
                        text-slate-700
                      "
                    >
                      {coverImage.name}
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        text-slate-400
                      "
                    >
                      {(
                        coverImage.size /
                        1024 /
                        1024
                      ).toFixed(2)}{" "}
                      MB
                    </p>
                  </div>
                </div>

                {/* Remove cover image button */}

                <button
                  type="button"
                  onClick={removeCoverImage}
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
            )}
          </div>

          {/* =================================================
              Tiptap Editor
          ================================================= */}

          <div>
            <label className={labelClass}>
              متن مقاله
            </label>

            <div
              className="
                overflow-hidden

                rounded-xl

                border
                border-slate-200

                bg-white

                transition

                focus-within:border-blue-400
                focus-within:ring-2
                focus-within:ring-blue-500/10
              "
            >
              {/* =============================================
                  Editor Toolbar
              ============================================= */}

              <div
                dir="ltr"
                className="
                  flex
                  items-center
                  gap-0.5

                  overflow-x-auto

                  border-b
                  border-slate-200

                  bg-slate-50/80

                  px-2
                  py-2

                  [scrollbar-width:none]
                  [-ms-overflow-style:none]
                  [&::-webkit-scrollbar]:hidden
                "
              >
                {/* -------------------------------------------
                    Text Formatting
                ------------------------------------------- */}

                <ToolbarButton
                  title="Bold"
                  active={
                    editor?.isActive(
                      "bold",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleBold()
                      .run()
                  }
                >
                  <Bold size={15} />
                </ToolbarButton>

                <ToolbarButton
                  title="Italic"
                  active={
                    editor?.isActive(
                      "italic",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleItalic()
                      .run()
                  }
                >
                  <Italic size={15} />
                </ToolbarButton>

                <ToolbarButton
                  title="Strike"
                  active={
                    editor?.isActive(
                      "strike",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleStrike()
                      .run()
                  }
                >
                  <Strikethrough
                    size={15}
                  />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* -------------------------------------------
                    Headings
                ------------------------------------------- */}

                <ToolbarButton
                  title="Heading 1"
                  active={
                    editor?.isActive(
                      "heading",
                      {
                        level: 1,
                      },
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleHeading({
                        level: 1,
                      })
                      .run()
                  }
                >
                  <Heading1 size={16} />
                </ToolbarButton>

                <ToolbarButton
                  title="Heading 2"
                  active={
                    editor?.isActive(
                      "heading",
                      {
                        level: 2,
                      },
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleHeading({
                        level: 2,
                      })
                      .run()
                  }
                >
                  <Heading2 size={16} />
                </ToolbarButton>

                <ToolbarButton
                  title="Heading 3"
                  active={
                    editor?.isActive(
                      "heading",
                      {
                        level: 3,
                      },
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleHeading({
                        level: 3,
                      })
                      .run()
                  }
                >
                  <Heading3 size={16} />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* -------------------------------------------
                    Lists
                ------------------------------------------- */}

                <ToolbarButton
                  title="Bullet List"
                  active={
                    editor?.isActive(
                      "bulletList",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleBulletList()
                      .run()
                  }
                >
                  <List size={16} />
                </ToolbarButton>

                <ToolbarButton
                  title="Ordered List"
                  active={
                    editor?.isActive(
                      "orderedList",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleOrderedList()
                      .run()
                  }
                >
                  <ListOrdered
                    size={16}
                  />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* -------------------------------------------
                    Blockquote
                ------------------------------------------- */}

                <ToolbarButton
                  title="Blockquote"
                  active={
                    editor?.isActive(
                      "blockquote",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleBlockquote()
                      .run()
                  }
                >
                  <Quote size={15} />
                </ToolbarButton>

                {/* -------------------------------------------
                    Code Block
                ------------------------------------------- */}

                <ToolbarButton
                  title="Code Block"
                  active={
                    editor?.isActive(
                      "codeBlock",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .toggleCodeBlock()
                      .run()
                  }
                >
                  <Code2 size={15} />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* -------------------------------------------
                    Link
                ------------------------------------------- */}

                <ToolbarButton
                  title="Add Link"
                  active={
                    editor?.isActive(
                      "link",
                    ) ?? false
                  }
                  disabled={!editor}
                  onClick={handleLink}
                >
                  <Link2 size={15} />
                </ToolbarButton>

                {/* -------------------------------------------
                    Insert Image
                ------------------------------------------- */}

                <ToolbarButton
                  title="Insert Image"
                  disabled={!editor}
                  onClick={() =>
                    editorImageInputRef.current?.click()
                  }
                >
                  <ImageIcon
                    size={15}
                  />
                </ToolbarButton>

                {/* Hidden file input used for images inside the editor */}

                <input
                  ref={
                    editorImageInputRef
                  }
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={
                    handleEditorImageChange
                  }
                  className="hidden"
                />

                <ToolbarSeparator />

                {/* -------------------------------------------
                    Undo / Redo
                ------------------------------------------- */}

                <ToolbarButton
                  title="Undo"
                  disabled={
                    !editor ||
                    !editor.can().undo()
                  }
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .undo()
                      .run()
                  }
                >
                  <Undo2 size={15} />
                </ToolbarButton>

                <ToolbarButton
                  title="Redo"
                  disabled={
                    !editor ||
                    !editor.can().redo()
                  }
                  onClick={() =>
                    editor
                      ?.chain()
                      .focus()
                      .redo()
                      .run()
                  }
                >
                  <Redo2 size={15} />
                </ToolbarButton>
              </div>

              {/* =============================================
                  Editor Content Area
              ============================================= */}

              <EditorContent
                editor={editor}
              />
            </div>
          </div>

          {/* =================================================
              Footer Buttons
          ================================================= */}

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
            {/* Cancel button */}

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

            {/* Publish button */}

            <button
              type="submit"
              className="
                flex
                h-9
                items-center
                justify-center
                gap-1.5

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
              <Send size={14} />

              انتشار مقاله
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogModal;