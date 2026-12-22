<template>
  <div class="flex items-center">
    <input v-model="modelValue" type="checkbox" v-bind="$attrs" />
    <label class="ml-2 block text-sm">
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

<script lang="ts" setup>
defineOptions({ inheritAttrs: false });

interface IProps {
  label: string;
}
defineProps<IProps>();

const modelValue = defineModel<boolean>({ required: true });
</script>
