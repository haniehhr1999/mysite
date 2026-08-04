import axios from "axios";

import type { ApiErrorResponse } from "@/types/api";

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return (
      error.response?.data?.message ??
      "دریافت اطلاعات از سرور با مشکل مواجه شد."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "خطای ناشناخته‌ای رخ داده است.";
}
