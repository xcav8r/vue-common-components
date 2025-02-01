<template>
  <div class="expander" :class="{ expanded: isExpanded }">
    <button
      type="button"
      class="expander-btn d-flex align-items-center justify-content-between"
      :class="localButtonClasses"
      @click="toggle()"
    >
      <slot name="header" :expanded="isExpanded" :item="localItem"></slot>
      <slot name="header-icon">
        <i class="fas fa-chevron-down"></i>
      </slot>
    </button>
    <div class="expander-content" :class="{ expanded: isExpanded }">
      <Transition name="expand-collapse">
        <div class="expander-content-wrapper" v-show="isExpanded">
          <hr />
          <slot :item="localItem"></slot>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeMount } from 'vue';

const props = defineProps({
  item: {
    type: [Object, String],
    required: false,
  },
  modelValue: {
    type: Boolean,
  },
  startOpen: {
    type: Boolean,
    default: false,
  },
  buttonClasses: {
    type: String,
    required: false,
  },
});
const emit = defineEmits(['expanded', 'collapsed', 'update:modelValue']);

const localItem = computed<any>(() => props.item || {});
const isExpanded = ref(props.startOpen || props.modelValue);

const expand = () => {
  isExpanded.value = true;
  emit('expanded');
  emit('update:modelValue', true);
};
const collapse = () => {
  isExpanded.value = false;
  emit('collapsed');
  emit('update:modelValue', false);
};
const toggle = () => {
  if (isExpanded.value) {
    collapse();
  } else {
    expand();
  }
};
const localButtonClasses = computed(() => {
  let result = props.buttonClasses || '';
  if (isExpanded.value) {
    result += ' expanded';
  }
  return result.trim();
});
onBeforeMount(() => {
  if (props.startOpen && !props.modelValue) {
    emit('update:modelValue', true);
  }
});
defineExpose({ toggle, expand, collapse, isExpanded });
</script>

<style lang="scss">
.expander {
  .expander-btn {
    i.fas.fa-chevron-down {
      color: #555;
      transition: transform 0.3s ease-out;
    }
    &.expanded {
      i.fas.fa-chevron-down {
        transform: rotate(180deg);
      }
    }
  }

  .expander-content {
    display: grid;
    transition: all 0.5s ease-in-out;
    grid-template-rows: 0fr;
    &.expanded {
      grid-template-rows: 1fr;
    }

    .expand-collapse-enter-active,
    .expand-collapse-leave-active {
      transition: all 0.5s;
    }

    .expander-content-wrapper {
      hr {
        margin-top: 0;
      }
      overflow: hidden;
    }
  }

  border-style: solid;
  border-color: #cecece;
  border-radius: var(--bs-border-radius);
  border-width: var(--bs-border-width);
  padding: 0.5rem 0.5rem 0.5rem 0;
  .expander-btn {
    border: none !important;
    padding: 0 0 0 0.5rem;
    &.btn {
      &:hover {
        background-color: var(--bs-btn-bg);
        color: var(--bs-btn-color);
      }
    }
  }
  &.expanded {
    .expander-content {
      padding-top: 0.5rem;
      padding-bottom: 0.5rem;
    }
  }
  .expander-content-wrapper {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
}
</style>
