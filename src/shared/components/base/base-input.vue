<template>
  <div class="flex flex-col">
    <label>{{ label }}</label>
    <input v-model="modelValue" class="w-full" v-bind="$attrs" :class="{ 'has-error': !!error }" />
    <span v-if="error" class="text-red-400">{{ error }}</span>
  </div>
</template>

<script lang="ts" setup>
import type { Ref } from 'vue';

defineOptions({ inheritAttrs: false });

interface IProps {
  label: string;
  error?: string | Ref<string>;
}
defineProps<IProps>();

const modelValue = defineModel<string>({ required: true });
</script>
