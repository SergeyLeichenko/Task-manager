import { defineStore } from "pinia";
import { ref, computed } from "vue";

import type { LoginPayload, User } from "@/types/auth";

import { authApi } from "@/api/auth.api";
import { useApiError } from "@/composables/useApiError";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const { error, setError, clearError } = useApiError();

  const isAuthenticated = computed(() => !!user.value);

  async function login(payload: LoginPayload) {
    clearError();

    try {
      user.value = await authApi.login(payload);
    } catch (err) {
      setError(err, "Login failed");
      throw err;
    }
  }

  async function registration(payload: LoginPayload) {
    clearError();

    try {
      user.value = await authApi.registration(payload);
    } catch (err) {
      setError(err, "Login failed");
      throw err;
    }
  }

  async function fetchUser() {
    clearError();

    try {
      user.value = await authApi.getMe();
    } catch (err) {
      setError(err, "Login failed");
      throw err;
    }
  }

  async function logout() {
    clearError();

    try {
      await authApi.logout();

      user.value = null;
    } catch (err) {
      setError(err, "Login failed");
      throw err;
    }
  }

  return {
    user,
    error,
    isAuthenticated,
    clearError,
    login,
    registration,
    fetchUser,
    logout,
  };
});
