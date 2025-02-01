<template>
  <div class="tabs position-relative">
    <ul class="nav" :class="tabClass">
      <slot name="headers">
        <Tab
          v-for="tabItem of tabs"
          :key="'header-' + tabItem.key"
          :active="tabItem.tab === modelValue"
          :tab-item="tabItem"
          :disabled="disabled || isTabDisabled(tabItem)"
          @tab-selected="onTabSelected($event.tab)"
        />
      </slot>
    </ul>
    <div class="w-100 h-100 overflow-hidden">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { TabItem } from '@/types/custom-types';
import Tab from './tab.vue';

const props = defineProps({
  tabs: {
    type: Array as PropType<TabItem[]>,
    required: false,
    default: () => [],
  },
  modelValue: {
    type: Number,
    required: true,
  },
  underline: {
    type: Boolean,
    required: false,
    default: false,
  },
  pills: {
    type: Boolean,
    required: false,
    default: false,
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
});
const emit = defineEmits(['update:modelValue']);

const tabClass = computed(() => {
  return props.underline ? 'nav-underline' : props.pills ? 'nav-pills' : 'nav-tabs';
});
const isTabDisabled = (tab: TabItem) => {
  const fn = tab?.disabled;
  return !!fn && typeof fn === 'function' && fn();
};
const onTabSelected = (tab: number) => {
  emit('update:modelValue', tab);
};
</script>
