<template>
  <component :is="layout" />
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from './shared/composables/use-language';
import { useTheme } from './shared/composables/use-theme';
import { LayoutName } from './shared/constants/layout-name';

// Called here so the saved language and theme apply to every page, not only those with a switcher.
useLanguage();
useTheme();

const route = useRoute();
const layout = computed(() => {
  if (route.meta.layout) {
    return route.meta.layout;
  }

  return route.path === '/' ? LayoutName.NO_LAYOUT : LayoutName.DEFAULT_LAYOUT;
});
</script>
