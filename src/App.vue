<template>
  <div class="admin-layout">
    <SideMenu />

    <main class="main-area">
      <header class="tab-bar">
        <div 
          v-for="tab in tabStore.tabs" 
          :key="tab.path"
          class="tab-item"
          :class="{ active: tabStore.activeTab === tab.path }"
          @click="tabStore.activeTab = tab.path"
        >
          {{ tab.name }}
          <span 
            v-if="tab.path !== '/'" 
            class="btn-close" 
            @click.stop="tabStore.removeTab(tab.path)"
          >✕</span>
        </div>
      </header>

      <section class="content-view">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <keep-alive>
              <component :is="Component" :key="$route.fullPath" />
            </keep-alive>
          </transition>
        </router-view>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useRouter } from 'vue-router';
import { useTabStore } from '@/stores/tabStore';
import SideMenu from '@/components/layout/SideMenu.vue';

const tabStore = useTabStore();
const router = useRouter();

// 탭 상태와 URL 주소 동기화
watch(() => tabStore.activeTab, (newPath) => {
  router.push(newPath);
});
</script>

<style src="@/assets/css/layout.css"></style>