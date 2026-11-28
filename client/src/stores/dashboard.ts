import { defineStore } from "pinia";
import { ref } from "vue";

import { dashboardApi } from "@/api";

// Types
import type { Overview } from "@/types/dashboard/overview";

export const useDashboard = defineStore("dashboard", () => {
  const overviewList = ref<Overview[]>();
  const error = ref<string | null>(null);

  async function getOverviewList() {
    error.value = null;

    try {
      overviewList.value =  await dashboardApi.getOverviews(); 
    } catch(err) {
      error.value = err instanceof Error ? err.message : "Overview list not found";
    }
  }

  return {
    overviewList,
    error,
    getOverviewList,
  };
});
