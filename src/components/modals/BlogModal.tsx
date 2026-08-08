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

// Tiptap
import { EditorContent, useEditor } from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

// Icons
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
  Quote,
  Redo2,
  Send,
  Strikethrough,
  Trash2,
  Undo2,
  Upload,
} from "lucide-react";

// shadcn/ui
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

// ============================================================
// Types
// ============================================================

// Blog data returned after form submission.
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

  onSubmit?: (data: BlogFormData, coverImage: File | null) => void;
}

// Props used by reusable editor toolbar buttons.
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

// Default blog values.
const initialForm: BlogFormData = {
  title: "",
  slug: "",
  category: "",
  readingTime: "",
  image: "",
  content: "",
};

// ============================================================
// Reusable Tiptap Toolbar Button
// ============================================================

// Uses the shadcn Button instead of a custom native button.
const ToolbarButton = ({
  children,
  onClick,
  active = false,
  disabled = false,
  title,
}: ToolbarButtonProps) => {
  return (
    <Button
      type="button"
      title={title}
      aria-pressed={active}
      variant={active ? "secondary" : "ghost"}
      size="icon-sm"
      disabled={disabled}
      onClick={onClick}
      className="
        shrink-0
        text-muted-foreground

        aria-pressed:text-blue-700
      "
    >
      {children}
    </Button>
  );
};

// ============================================================
// Toolbar Separator
// ============================================================

// Separates toolbar command groups visually.
const ToolbarSeparator = () => {
  return (
    <div
      className="
        mx-1
        h-5
        w-px
        shrink-0
        bg-border
      "
    />
  );
};

// ============================================================
// Blog Modal
// ============================================================

const BlogModal = ({ onClose, onSubmit }: BlogModalProps) => {
  // ==========================================================
  // Form State
  // ==========================================================

  // Stores title, slug, category, reading time and editor HTML.
  const [form, setForm] = useState<BlogFormData>(initialForm);

  // Stores the actual selected cover file.
  const [coverImage, setCoverImage] = useState<File | null>(null);

  // Stores a temporary URL for displaying the cover preview.
  const [coverPreview, setCoverPreview] = useState("");

  // Reference to the hidden image picker used by Tiptap.
  const editorImageInputRef = useRef<HTMLInputElement>(null);

  // ==========================================================
  // Tiptap Editor
  // ==========================================================

  // Initializes Tiptap.
  const editor = useEditor({
    extensions: [
      // Provides basic editor features such as:
      // bold, italic, headings, lists, code blocks,
      // blockquotes, history and links.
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

      // Enables images inside article content.
      Image.configure({
        inline: false,

        // This is currently used for frontend development.
        // In production, editor images should normally
        // be uploaded to your backend or CDN.
        allowBase64: true,
      }),

      // Adds placeholder text to an empty editor.
      Placeholder.configure({
        placeholder: "متن مقاله را اینجا بنویسید...",
      }),
    ],

    // Initial editor value.
    content: "",

    // Required for safe usage with Next.js SSR / App Router.
    immediatelyRender: false,

    // Adds simple attributes to the ProseMirror root.
    editorProps: {
      attributes: {
        dir: "rtl",

        // Keep this as one simple CSS token.
        class: "blog-editor",
      },
    },

    // Synchronizes Tiptap HTML with React form state.
    onUpdate: ({ editor }) => {
      setForm((prev) => ({
        ...prev,
        content: editor.getHTML(),
      }));
    },
  });

  // ==========================================================
  // Preview URL Cleanup
  // ==========================================================

  // Releases the browser blob URL when needed.
  useEffect(() => {
    return () => {
      if (coverPreview) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  // ==========================================================
  // Normal Inputs
  // ==========================================================

  // Updates title, slug, category and reading time.
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // Cover Image
  // ==========================================================

  // Handles the main blog cover image.
  const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Stop when no file is selected.
    if (!file) return;

    // Only allow image files.
    if (!file.type.startsWith("image/")) {
      alert("لطفاً یک فایل تصویری انتخاب کنید.");

      return;
    }

    // Limit cover size to 5MB.
    if (file.size > 5 * 1024 * 1024) {
      alert("حجم تصویر نباید بیشتر از 5 مگابایت باشد.");

      return;
    }

    // Release old preview URL.
    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    // Create a new browser preview URL.
    const preview = URL.createObjectURL(file);

    setCoverImage(file);
    setCoverPreview(preview);

    // Store the selected filename.
    setForm((prev) => ({
      ...prev,
      image: file.name,
    }));

    // Reset native picker value.
    e.target.value = "";
  };

  // ==========================================================
  // Remove Cover
  // ==========================================================

  // Removes the current blog cover.
  const removeCoverImage = () => {
    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    setCoverImage(null);
    setCoverPreview("");

    setForm((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // ==========================================================
  // Editor Image
  // ==========================================================

  // Inserts a selected image directly into Tiptap.
  const handleEditorImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Both the file and editor are required.
    if (!file || !editor) return;

    // Validate file type.
    if (!file.type.startsWith("image/")) {
      alert("لطفاً یک فایل تصویری انتخاب کنید.");

      return;
    }

    // Validate file size.
    if (file.size > 5 * 1024 * 1024) {
      alert("حجم تصویر نباید بیشتر از 5 مگابایت باشد.");

      return;
    }

    // Convert the file to Base64 for the current frontend-only flow.
    const reader = new FileReader();

    reader.onload = () => {
      const src = reader.result;

      if (typeof src !== "string") {
        return;
      }

      // Insert the image at the current editor position.
      editor
        .chain()
        .focus()
        .setImage({
          src,
          alt: file.name,
        })
        .run();
    };

    reader.readAsDataURL(file);

    // Allow selecting the same file again later.
    e.target.value = "";
  };

  // ==========================================================
  // Link
  // ==========================================================

  // Adds, edits or removes a link from selected editor text.
  const handleLink = () => {
    if (!editor) return;

    // Read the current selected link when available.
    const previousUrl = editor.getAttributes("link").href as string | undefined;

    // Ask the user for a URL.
    const url = window.prompt(
      "آدرس لینک را وارد کنید:",
      previousUrl ?? "https://",
    );

    // User cancelled the prompt.
    if (url === null) return;

    // Empty input removes the current link.
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();

      return;
    }

    // Add or update the link.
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

  // Clears the entire blog form.
  const resetForm = () => {
    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    setForm(initialForm);
    setCoverImage(null);
    setCoverPreview("");

    // Clear Tiptap content.
    editor?.commands.clearContent();
  };

  // ==========================================================
  // Close Dialog
  // ==========================================================

  // Resets everything before closing.
  const handleClose = () => {
    resetForm();
    onClose();
  };

  // ==========================================================
  // Dialog State
  // ==========================================================

  // Receives close events from shadcn Dialog.
  // This includes Escape, backdrop click and the close button.
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };

  // ==========================================================
  // Submit Blog
  // ==========================================================

  // Validates and sends the final blog data.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Editor must be initialized.
    if (!editor) return;

    // Article content cannot be empty.
    if (editor.isEmpty) {
      alert("لطفاً متن مقاله را وارد کنید.");

      return;
    }

    // Main cover image is required.
    if (!coverImage) {
      alert("لطفاً تصویر اصلی مقاله را انتخاب کنید.");

      return;
    }

    // Create final blog data.
    const blogData: BlogFormData = {
      ...form,

      // Always read the latest HTML from Tiptap.
      content: editor.getHTML(),
    };

    // Send blog data and cover file to the parent.
    onSubmit?.(blogData, coverImage);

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
          max-h-[95vh]

          overflow-y-auto

          p-0

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          sm:max-w-5xl
        "
      >
        {/* ==================================================
            Dialog Header
        ================================================== */}

        <DialogHeader
          className="
            sticky
            top-0
            z-30

            border-b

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
              <FileText size={18} />
            </div>

            {/* Header text */}

            <div>
              <DialogTitle
                className="
                  text-sm
                  font-bold
                "
              >
                افزودن مقاله جدید
              </DialogTitle>

              <DialogDescription
                className="
                  mt-1
                  text-[11px]
                "
              >
                اطلاعات و محتوای مقاله را وارد کنید
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* ==================================================
            Blog Form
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
            {/* Blog title */}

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
                className="
                  h-9
                  bg-slate-50
                  text-xs
                "
              />
            </div>

            {/* Blog slug */}

            <div className="space-y-1.5">
              <Label htmlFor="blog-slug" className="text-xs">
                Slug
              </Label>

              <Input
                id="blog-slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                dir="ltr"
                placeholder="learn-nextjs"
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
                className="
                  h-9
                  bg-slate-50
                  text-xs
                "
              />
            </div>

            {/* Reading time */}

            <div className="space-y-1.5">
              <Label htmlFor="readingTime" className="text-xs">
                زمان مطالعه
              </Label>

              <Input
                id="readingTime"
                name="readingTime"
                value={form.readingTime}
                onChange={handleChange}
                required
                placeholder="مثلاً 8 دقیقه"
                className="
                  h-9
                  bg-slate-50
                  text-xs
                "
              />
            </div>
          </div>

          {/* =================================================
              Cover Image
          ================================================= */}

          <div className="space-y-1.5">
            <Label className="text-xs">تصویر اصلی مقاله</Label>

            {!coverImage ? (
              // ----------------------------------------------
              // Empty cover state
              // ----------------------------------------------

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
                      تصویر اصلی مقاله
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

                <input
                  id="blog-cover"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleCoverImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              // ----------------------------------------------
              // Selected cover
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
                {/* Preview information */}

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                  "
                >
                  {/* Preview image */}

                  <div
                    className="
                      h-14
                      w-20
                      shrink-0

                      overflow-hidden
                      rounded-lg

                      border
                      bg-background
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

                  {/* File details */}

                  <div className="min-w-0">
                    <p
                      className="
                        max-w-[300px]
                        truncate

                        text-xs
                        font-medium
                      "
                    >
                      {coverImage.name}
                    </p>

                    <p
                      className="
                        mt-1

                        text-[10px]
                        text-muted-foreground
                      "
                    >
                      {(coverImage.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                {/* Delete cover */}

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={removeCoverImage}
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
            )}
          </div>

          {/* =================================================
              Tiptap Editor
          ================================================= */}

          <div className="space-y-1.5">
            <Label className="text-xs">متن مقاله</Label>

            <div
              className="
                overflow-hidden

                rounded-xl
                border

                bg-background

                transition

                focus-within:border-blue-400
                focus-within:ring-2
                focus-within:ring-blue-500/10
              "
            >
              {/* ===============================================
                  Tiptap Toolbar
              =============================================== */}

              <div
                dir="ltr"
                className="
                  flex
                  items-center
                  gap-0.5

                  overflow-x-auto

                  border-b

                  bg-muted/40

                  px-2
                  py-1.5

                  [scrollbar-width:none]
                  [-ms-overflow-style:none]
                  [&::-webkit-scrollbar]:hidden
                "
              >
                {/* ---------------------------------------------
                    Bold
                --------------------------------------------- */}

                <ToolbarButton
                  title="Bold"
                  active={editor?.isActive("bold") ?? false}
                  disabled={!editor}
                  onClick={() => editor?.chain().focus().toggleBold().run()}
                >
                  <Bold size={15} />
                </ToolbarButton>

                {/* Italic */}

                <ToolbarButton
                  title="Italic"
                  active={editor?.isActive("italic") ?? false}
                  disabled={!editor}
                  onClick={() => editor?.chain().focus().toggleItalic().run()}
                >
                  <Italic size={15} />
                </ToolbarButton>

                {/* Strike */}

                <ToolbarButton
                  title="Strike"
                  active={editor?.isActive("strike") ?? false}
                  disabled={!editor}
                  onClick={() => editor?.chain().focus().toggleStrike().run()}
                >
                  <Strikethrough size={15} />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* ---------------------------------------------
                    Headings
                --------------------------------------------- */}

                <ToolbarButton
                  title="Heading 1"
                  active={
                    editor?.isActive("heading", {
                      level: 1,
                    }) ?? false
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
                    editor?.isActive("heading", {
                      level: 2,
                    }) ?? false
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
                    editor?.isActive("heading", {
                      level: 3,
                    }) ?? false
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

                {/* ---------------------------------------------
                    Lists
                --------------------------------------------- */}

                <ToolbarButton
                  title="Bullet List"
                  active={editor?.isActive("bulletList") ?? false}
                  disabled={!editor}
                  onClick={() =>
                    editor?.chain().focus().toggleBulletList().run()
                  }
                >
                  <List size={16} />
                </ToolbarButton>

                <ToolbarButton
                  title="Ordered List"
                  active={editor?.isActive("orderedList") ?? false}
                  disabled={!editor}
                  onClick={() =>
                    editor?.chain().focus().toggleOrderedList().run()
                  }
                >
                  <ListOrdered size={16} />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* ---------------------------------------------
                    Quote
                --------------------------------------------- */}

                <ToolbarButton
                  title="Blockquote"
                  active={editor?.isActive("blockquote") ?? false}
                  disabled={!editor}
                  onClick={() =>
                    editor?.chain().focus().toggleBlockquote().run()
                  }
                >
                  <Quote size={15} />
                </ToolbarButton>

                {/* Code block */}

                <ToolbarButton
                  title="Code Block"
                  active={editor?.isActive("codeBlock") ?? false}
                  disabled={!editor}
                  onClick={() =>
                    editor?.chain().focus().toggleCodeBlock().run()
                  }
                >
                  <Code2 size={15} />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* ---------------------------------------------
                    Link
                --------------------------------------------- */}

                <ToolbarButton
                  title="Add Link"
                  active={editor?.isActive("link") ?? false}
                  disabled={!editor}
                  onClick={handleLink}
                >
                  <Link2 size={15} />
                </ToolbarButton>

                {/* ---------------------------------------------
                    Editor Image
                --------------------------------------------- */}

                <ToolbarButton
                  title="Insert Image"
                  disabled={!editor}
                  onClick={() => editorImageInputRef.current?.click()}
                >
                  <ImageIcon size={15} />
                </ToolbarButton>

                {/* Hidden image picker for editor content */}

                <input
                  ref={editorImageInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleEditorImageChange}
                  className="hidden"
                />

                <ToolbarSeparator />

                {/* ---------------------------------------------
                    Undo
                --------------------------------------------- */}

                <ToolbarButton
                  title="Undo"
                  disabled={!editor || !editor.can().undo()}
                  onClick={() => editor?.chain().focus().undo().run()}
                >
                  <Undo2 size={15} />
                </ToolbarButton>

                {/* Redo */}

                <ToolbarButton
                  title="Redo"
                  disabled={!editor || !editor.can().redo()}
                  onClick={() => editor?.chain().focus().redo().run()}
                >
                  <Redo2 size={15} />
                </ToolbarButton>
              </div>

              {/* ===============================================
                  Tiptap Editable Content
              =============================================== */}

              <EditorContent editor={editor} />
            </div>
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
            {/* Publish blog */}

            <Button type="submit" size="sm" className="gap-1.5">
              <Send size={14} />
              انتشار مقاله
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

export default BlogModal;
