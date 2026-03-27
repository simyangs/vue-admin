// src/stores/tabStore.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { TabItem } from '@/types';

export const useTabStore = defineStore('tab', () => {
  const tabs = ref<TabItem[]>([{ name: '대시보드', path: '/' }]);
  const activeTab = ref<string>('/');

  const addTab = (menu: TabItem) => {
    const exists = tabs.value.find((t) => t.path === menu.path);
    if (!exists) {
      tabs.value.push(menu);
    }
    activeTab.value = menu.path;
  };

  const removeTab = (path: string) => {
    tabs.value = tabs.value.filter((t) => t.path !== path);
    // 현재 탭을 닫으면 마지막 탭으로 이동
    if (activeTab.value === path && tabs.value.length > 0) {
      activeTab.value = tabs.value[tabs.value.length - 1].path;
    }
  };

  return { tabs, activeTab, addTab, removeTab };
});