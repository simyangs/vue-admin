<template>
  <aside class="side-bar">
    <div class="logo">VUE ADMIN</div>
    <nav>
      <div 
        v-for="menu in menuList" 
        :key="menu.path" 
        class="menu-item"
        @click="selectMenu(menu)"
      >
        {{ menu.name }}
      </div>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { useTabStore } from '@/stores/tabStore';
import type { TabItem } from '@/types';

const tabStore = useTabStore();

const menuList: TabItem[] = [
  { name: '대시보드', path: '/' },
  { name: '사용자 관리', path: '/users' },
  { name: '시스템 설정', path: '/settings' },
];

const selectMenu = (menu: TabItem) => {
  tabStore.addTab(menu);
};
</script>