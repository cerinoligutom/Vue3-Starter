<template>
  <button class="rounded-md bg-brand-main px-spacer py-2 text-on-brand-main focus:ring-3 focus:ring-brand-main/50">
    <slot></slot>
  </button>
</template>

<style scoped>
@reference '@/assets/styles/global.css';

button {
  &:disabled {
    @apply cursor-not-allowed bg-background text-on-background;
  }
}
</style>
