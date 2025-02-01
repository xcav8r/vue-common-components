<template>
  <div class="card">
    <div class="row g-0">
      <div class="col-md-4" v-if="canShowResponsiveImg">
        <img :src="imageSrc" class="img-fluid rounded-start" />
      </div>
      <img
        v-if="!!imageSrc && (imageOverlay || imageTop)"
        :src="imageSrc"
        :class="{ 'card-img': imageOverlay, 'card-img-top': imageTop }"
      />
      <div
        :class="{
          'card-img-overlay': imageOverlay,
          'col-md-8': canShowResponsiveImg,
          'col-md-12': !canShowResponsiveImg,
        }"
      >
        <slot name="header">
          <div v-if="!!header" class="card-header">{{ header }}</div>
        </slot>
        <div class="card-body">
          <div class="card-title">
            <slot name="title"
              ><h5>{{ title }}</h5></slot
            >
          </div>
          <slot></slot>
        </div>
        <img :src="imageSrc" class="card-img-bottom" v-if="!!imageSrc && imageBottom" />
        <slot name="footer">
          <div v-if="!!footer" class="card-footer">{{ footer }}</div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  imageSrc: String,
  header: String,
  title: String,
  footer: String,
  imageTop: Boolean,
  imageBottom: Boolean,
  imageOverlay: Boolean,
});

const canShowResponsiveImg = computed(
  () => !!props.imageSrc && !props.imageOverlay && !props.imageBottom && !props.imageTop
);
</script>
