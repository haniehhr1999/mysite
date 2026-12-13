"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Ban,
  Baseline,
  Bold,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TEXT_COLORS = [
  { label: "جوهر", value: "#1e293b" },
  { label: "خاکستری", value: "#64748b" },
  { label: "سیگنال", value: "#0d9488" },
  { label: "نارنجی", value: "#ea580c" },
  { label: "کهربایی", value: "#d97706" },
  { label: "سبز", value: "#16a34a" },
  { label: "فیروزه‌ای", value: "#0891b2" },
  { label: "آبی", value: "#2563eb" },
  { label: "نیلی", value: "#4f46e5" },
  { label: "بنفش", value: "#9333ea" },
  { label: "صورتی", value: "#db2777" },
  { label: "قهوه‌ای", value: "#92400e" },
] as const;

type HeadingLevel = 1 | 2 | 3 | 4;

function applyHeadingToSelection(editor: Editor, level: HeadingLevel) {
  if (editor.isActive("heading", { level })) {
    editor.chain().focus().setParagraph().run();
    return;
  }

  const { state } = editor;
  const { from, to, empty } = state.selection;

  if (empty) {
    editor.chain().focus().toggleHeading({ level }).run();
    return;
  }

  const $from = state.doc.resolve(from);
  const $to = state.doc.resolve(to);
  const headingType = state.schema.nodes.heading;
  const paragraphType = state.schema.nodes.paragraph;

  if (!headingType || !paragraphType) {
    editor.chain().focus().toggleHeading({ level }).run();
    return;
  }

  if ($from.sameParent($to) && $from.parent.isTextblock) {
    const parent = $from.parent;
    const parentPos = $from.before();
    const parentStart = $from.start();
    const startOffset = from - parentStart;
    const endOffset = to - parentStart;

    if (startOffset === 0 && endOffset === parent.content.size) {
      editor.chain().focus().setHeading({ level }).run();
      return;
    }

    editor
      .chain()
      .focus()
      .command(({ tr, dispatch }) => {
        if (!dispatch) return true;

        const before = parent.cut(0, startOffset);
        const middle = parent.cut(startOffset, endOffset);
        const after = parent.cut(endOffset, parent.content.size);

        const nodes = [];
        if (before.content.size > 0) {
          nodes.push(paragraphType.create(null, before.content));
        }
        nodes.push(headingType.create({ level }, middle.content));
        if (after.content.size > 0) {
          nodes.push(paragraphType.create(null, after.content));
        }

        const blockFrom = parentPos;
        const blockTo = parentPos + parent.nodeSize;
        tr.replaceWith(blockFrom, blockTo, nodes);
        dispatch(tr.scrollIntoView());
        return true;
      })
      .run();
    return;
  }

  editor.chain().focus().setHeading({ level }).run();
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition",
        "hover:bg-muted hover:text-foreground",
        "disabled:pointer-events-none disabled:opacity-40",
        active && "bg-accent-signal/20 text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <span className="mx-0.5 h-5 w-px shrink-0 bg-border" />;
}

type RichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  minHeightClassName?: string;
};

export function RichTextEditor({
  value,
  onChange,
  placeholder = "متن مقاله را بنویسید… از هدینگ‌ها برای ساختار سئو استفاده کنید.",
  disabled,
  className,
  minHeightClassName = "min-h-[320px]",
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorPickerRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  const [uploading, setUploading] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!colorOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!colorPickerRef.current?.contains(e.target as Node)) {
        setColorOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [colorOpen]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4] },
        link: false,
      }),
      TextStyle,
      Color,
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["right", "center", "left", "justify"],
        defaultAlignment: "right",
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "font-bold text-accent-signal underline underline-offset-2",
          rel: "noopener noreferrer nofollow",
          target: "_blank",
        },
      }),
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: "my-4 h-auto max-w-full rounded-xl",
        },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    editable: !disabled,
    editorProps: {
      attributes: {
        class: cn(
          "blog-editor tiptap max-w-none px-4 py-3 text-right outline-none",
          "[&_h1]:mb-3 [&_h1]:mt-4 [&_h1]:text-2xl [&_h1]:font-bold",
          "[&_h2]:mb-2.5 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-bold",
          "[&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-semibold",
          "[&_h4]:mb-2 [&_h4]:mt-3 [&_h4]:text-base [&_h4]:font-semibold",
          "[&_p]:mb-3 [&_p]:leading-8 [&_p]:text-muted-foreground",
          "[&_a]:font-bold [&_a]:text-accent-signal [&_a]:underline",
          "[&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl",
          "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:ps-5",
          "[&_ol]:my-3 [&_ol]:list-decimal [&_ol]:ps-5",
          "[&_blockquote]:my-3 [&_blockquote]:rounded-e-lg [&_blockquote]:border-s-4 [&_blockquote]:border-accent-signal [&_blockquote]:bg-accent-signal/10 [&_blockquote]:px-4 [&_blockquote]:py-2",
        ),
        dir: "rtl",
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChangeRef.current(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor || editor.isFocused) return;
    const current = editor.getHTML();
    if ((value || "") !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [disabled, editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("آدرس لینک را وارد کنید", prev || "https://");
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  }, [editor]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !editor) return;

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("حجم تصویر کمتر از ۵ مگابایت باشد.");
      return;
    }

    try {
      setUploading(true);
      setUploadError("");
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload-image", {
        method: "POST",
        body,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "خطا در آپلود تصویر");
      }
      editor.chain().focus().setImage({ src: data.url, alt: file.name }).run();
    } catch (err: unknown) {
      // Fallback to base64 if upload endpoint fails.
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          editor
            .chain()
            .focus()
            .setImage({ src: reader.result, alt: file.name })
            .run();
          setUploadError("");
        }
      };
      reader.onerror = () => {
        const message =
          err instanceof Error ? err.message : "خطا در آپلود تصویر داخل متن";
        setUploadError(message);
      };
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
    }
  };

  if (!editor) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-border bg-muted/40 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-background",
        className,
      )}
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 border-b border-border bg-muted/80 p-1.5 backdrop-blur">
        <ToolbarButton
          title="عنوان H1"
          active={editor.isActive("heading", { level: 1 })}
          disabled={disabled}
          onClick={() => applyHeadingToSelection(editor, 1)}
        >
          <Heading1 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="عنوان H2"
          active={editor.isActive("heading", { level: 2 })}
          disabled={disabled}
          onClick={() => applyHeadingToSelection(editor, 2)}
        >
          <Heading2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="عنوان H3"
          active={editor.isActive("heading", { level: 3 })}
          disabled={disabled}
          onClick={() => applyHeadingToSelection(editor, 3)}
        >
          <Heading3 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="عنوان H4"
          active={editor.isActive("heading", { level: 4 })}
          disabled={disabled}
          onClick={() => applyHeadingToSelection(editor, 4)}
        >
          <Heading4 className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="ضخیم"
          active={editor.isActive("bold")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="کج"
          active={editor.isActive("italic")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="زیرخط"
          active={editor.isActive("underline")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="خط‌خورده"
          active={editor.isActive("strike")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="کد"
          active={editor.isActive("code")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleCode().run()}
        >
          <Code2 className="size-4" />
        </ToolbarButton>

        <div ref={colorPickerRef} className="relative">
          <ToolbarButton
            title="رنگ متن"
            active={colorOpen || !!editor.getAttributes("textStyle").color}
            disabled={disabled}
            onClick={() => setColorOpen((v) => !v)}
          >
            <span className="relative inline-flex flex-col items-center">
              <Baseline className="size-4" />
              <span
                className="mt-0.5 h-0.5 w-3.5 rounded-full"
                style={{
                  backgroundColor:
                    (editor.getAttributes("textStyle").color as string) ||
                    "#1e293b",
                }}
              />
            </span>
          </ToolbarButton>

          {colorOpen ? (
            <div
              className="absolute top-full right-0 z-30 mt-1 w-52 rounded-xl border border-border bg-background p-2 shadow-lg"
              onMouseDown={(e) => e.preventDefault()}
            >
              <p className="mb-2 px-1 text-[11px] font-medium text-muted-foreground">
                رنگ متن انتخاب‌شده
              </p>
              <div className="grid grid-cols-6 gap-1.5">
                {TEXT_COLORS.map((c) => {
                  const active =
                    editor.getAttributes("textStyle").color === c.value;
                  return (
                    <button
                      key={c.value}
                      type="button"
                      title={c.label}
                      disabled={disabled}
                      className={cn(
                        "h-7 w-7 rounded-lg border border-border transition hover:scale-105",
                        active && "ring-2 ring-accent-signal ring-offset-1",
                      )}
                      style={{ backgroundColor: c.value }}
                      onClick={() => {
                        editor.chain().focus().setColor(c.value).run();
                        setColorOpen(false);
                      }}
                    />
                  );
                })}
              </div>
              <div className="mt-2 flex items-center gap-2 border-t border-border pt-2">
                <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg px-1 py-1 text-[11px] text-muted-foreground hover:bg-muted">
                  <input
                    type="color"
                    className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    value={
                      (editor.getAttributes("textStyle").color as string) ||
                      "#1e293b"
                    }
                    onChange={(e) => {
                      editor.chain().focus().setColor(e.target.value).run();
                    }}
                  />
                  رنگ دلخواه
                </label>
                <button
                  type="button"
                  title="حذف رنگ"
                  disabled={disabled}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground"
                  onClick={() => {
                    editor.chain().focus().unsetColor().run();
                    setColorOpen(false);
                  }}
                >
                  <Ban className="size-3.5" />
                  حذف
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <ToolbarDivider />

        <ToolbarButton
          title="لیست نقطه‌ای"
          active={editor.isActive("bulletList")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="لیست شماره‌دار"
          active={editor.isActive("orderedList")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="نقل‌قول"
          active={editor.isActive("blockquote")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="خط جداکننده"
          disabled={disabled}
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="راست‌چین"
          active={editor.isActive({ textAlign: "right" })}
          disabled={disabled}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="وسط‌چین"
          active={editor.isActive({ textAlign: "center" })}
          disabled={disabled}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="چپ‌چین"
          active={editor.isActive({ textAlign: "left" })}
          disabled={disabled}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="تراز دوطرفه"
          active={editor.isActive({ textAlign: "justify" })}
          disabled={disabled}
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        >
          <AlignJustify className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="لینک"
          active={editor.isActive("link")}
          disabled={disabled}
          onClick={setLink}
        >
          <Link2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="افزودن تصویر داخل متن"
          disabled={disabled || uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ImageIcon className="size-4" />
          )}
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="بازگردانی"
          disabled={disabled || !editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="جلو"
          disabled={disabled || !editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2 className="size-4" />
        </ToolbarButton>

        <div className="ms-auto hidden sm:block">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 text-[11px] text-muted-foreground"
            disabled={disabled}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() =>
              editor.chain().focus().clearNodes().unsetAllMarks().run()
            }
          >
            پاک‌سازی فرمت
          </Button>
        </div>
      </div>

      <div className={cn(minHeightClassName, "[&_.ProseMirror]:outline-none")}>
        <EditorContent editor={editor} className={minHeightClassName} />
      </div>

      <div className="border-t border-border bg-muted/50 px-3 py-1.5 text-[10px] text-muted-foreground">
        متن موردنظر را سلکت کنید، بعد H2/H3 بزنید تا فقط همان بخش عنوان شود.
        Enter خط جدید می‌سازد.
      </div>

      {uploadError ? (
        <p className="border-t border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {uploadError}
        </p>
      ) : null}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  );
}
