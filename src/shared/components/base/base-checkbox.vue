<template>
  <div class="flex items-center">
    <input :id="id ?? fallbackId" v-model="modelValue" type="checkbox" v-bind="$attrs" />
    <label :for="id ?? fallbackId" class="ml-2 block text-sm">
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

<script lang="ts" setup>
import { useId } from 'vue';

defineOptions({ inheritAttrs: false });

interface IProps {
  label: string;
  id?: string;
}
defineProps<IProps>();

const modelValue = defineModel<boolean>({ required: true });
const fallbackId = useId();
</script>
