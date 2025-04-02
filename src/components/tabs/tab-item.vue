<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { TabItem } from '@/types/custom-types';

defineProps({
  value: {
    type: Object as PropType<TabItem>,
    required: true,
  },
});
</script>
