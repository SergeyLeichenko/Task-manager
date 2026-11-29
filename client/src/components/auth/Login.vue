<script setup lang="ts">
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useAuthStore } from "@/stores/auth";

// Types
import type { LoginPayload } from "@/types/auth";

// Props
const props = withDefaults(
  defineProps<{
    tab?: string;
  }>(),
  {
    tab: "login",
  },
);

// Data
const router = useRouter();
const authStore = useAuthStore();

const { error: errors } = storeToRefs(authStore);

const form = reactive<LoginPayload>({
  first_name: "",
  last_name: "",
  email: "",
  password: "",
});
const loading = ref(false);

// Computed
const buttonSubmit = computed(() => {
  return props.tab !== "login" ? "Registration" : "Login";
});

// Methods
async function handleLogin() {
  errors.value = {};
  loading.value = true;

  try {
    if (props.tab === "login") {
      await authStore.login({
        email: form.email,
        password: form.password,
      });
    } else {
      await authStore.registration(form);
    }

    await router.push({ name: "dashboard" });
  } catch(error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login-page">
    <form class="login-form" @submit.prevent="handleLogin">
      <h1>Welcome back</h1>
      <p>Sign in to your account</p>

      <div v-if="props.tab !== 'login'" class="form-group">
        <label for="first-name">First name</label>
        <input
          id="first-name"
          v-model="form.first_name"
          type="text"
          placeholder="Enter your first name"
          required
          :class="{ invalid: errors?.first_name }"
          @input="authStore.clearError('first_name')"
        />
        <small class="error" v-if="errors?.first_name">{{ errors?.first_name }}</small>
      </div>

      <div v-if="props.tab !== 'login'" class="form-group">
        <label for="last-name">Last name</label>
        <input
          id="last-name"
          v-model="form.last_name"
          type="text"
          placeholder="Enter your last name"
          required
          :class="{ invalid: errors?.last_name }"
          @input="authStore.clearError('last_name')"
        />
        <small class="error" v-if="errors?.last_name">{{ errors?.last_name }}</small>
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="Enter your email"
          required
          :class="{ invalid: errors?.email }"
          @input="authStore.clearError('email')"
        />
        <small class="error" v-if="errors?.email">{{ errors?.email }}</small>
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          placeholder="Enter your password"
          required
          :class="{ invalid: errors?.password }"
          @input="authStore.clearError('password')"
        />
        <small class="error" v-if="errors?.password">{{ errors?.password }}</small>
      </div>

      <p v-if="errors.general || errors.message" class="error">
        {{ errors.general || errors.message }}
      </p>

      <button type="submit" :disabled="loading">
        {{ loading ? "Signing in..." : buttonSubmit }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: var(--default-bg);
}

.login-form {
  width: 100%;
  max-width: 400px;
  padding: 30px;
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 12px;
}

h1 {
  margin-bottom: 8px;
  color: var(--black);
}

.login-form > p {
  margin-bottom: 24px;
  color: var(--gray);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

label {
  font-size: 13px;
  color: var(--black);
}

input {
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 7px;
  outline: none;
}

input:focus {
  border-color: var(--blue);
}

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 7px;
  background: var(--blue);
  color: white;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  margin-bottom: 12px;
  color: var(--red) !important;
  font-size: 13px;
  font-weight: 500;
}

.invalid {
  border: 1px solid var(--red);
}
</style>
