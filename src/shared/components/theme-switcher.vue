<template>
  <button class="bg-transparent text-2xl text-brand-main" @click="toggleTheme()">
    <Icon :icon="theme === 'dark' ? sunIcon : moonIcon" />
  </button>
</template>

<script lang="ts" setup>
import { Icon } from '@iconify/vue';
import sunIcon from '@iconify-icons/akar-icons/sun';
import moonIcon from '@iconify-icons/akar-icons/moon';
import { useTheme } from '../composables/use-theme';

const { theme, toggleTheme } = useTheme();
</script>
