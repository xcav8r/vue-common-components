<template>
  <SlideInOut :right="reverse" exit-opposite :duration="duration">
    <div class="tab-content" v-bind="$attrs" v-show="active">
      <slot></slot>
    </div>
  </SlideInOut>
</template>

<script setup lang="ts">
import SlideInOut from '@/components/transitions/slide-in-out.vue';

defineProps({
  reverse: Boolean,
  duration: {
    type: String,
    default: '0.5s',
  },
  active: {
    type: Boolean,
    required: false,
    default: false,
  },
});

defineOptions({
  inheritAttrs: false,
});
</script>
