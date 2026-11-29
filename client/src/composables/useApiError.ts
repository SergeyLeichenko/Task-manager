import { ref } from "vue";
import { HttpError } from "@/api/http";

export type ApiErrors = Record<string, string>;

export function useApiError() {
  const error = ref<ApiErrors>({});

  function setError(err: any, fallbackMessage = "Something went wrong") {
    if (err instanceof HttpError && err.data && typeof err.data === "object") {
      error.value = err.data;
    } else if (err instanceof Error) {
      error.value = { general: err.message };
    } else {
      error.value = { general: fallbackMessage };
    }
  }

  function clearError(field?: string) {
    if (field) {
      delete error.value[field];
    } else {
      error.value = {};
    }
  }

  return {
    error,
    setError,
    clearError,
  };
}
