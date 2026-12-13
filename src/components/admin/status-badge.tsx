import { Badge } from "@/components/ui/badge";
import type { BlogStatus } from "@/types/blog";

export function StatusBadge({ status }: { status: BlogStatus }) {
  const isPublished = status === "published";

  return (
    <Badge
      variant="secondary"
      className={
        isPublished
          ? "border-transparent bg-emerald-50 text-emerald-700"
          : "border-transparent bg-amber-50 text-amber-700"
      }
    >
      {isPublished ? "منتشر شده" : "پیش‌نویس"}
    </Badge>
  );
}
