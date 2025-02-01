<template>
  <SlideInOut :right="reverse" exit-opposite :duration="duration">
    <div class="tab-content" v-bind="$attrs" v-show="isCurrentTab">
      <slot></slot>
    </div>
  </SlideInOut>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { TabItem } from '@/types/custom-types';
import SlideInOut from './transitions/slide-in-out.vue';

const props = defineProps({
  reverse: Boolean,
  duration: {
    type: String,
    default: '0.5s',
  },
  tabItem: {
    type: Object as PropType<TabItem>,
    required: true,
  },
  currentTab: {
    type: Number,
    required: true,
  },
});

defineOptions({
  inheritAttrs: false,
});

const isCurrentTab = computed(() => props.tabItem.tab === props.currentTab);
</script>
