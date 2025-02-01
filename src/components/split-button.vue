<template>
  <div class="btn-group">
    <button
      type="button"
      class="btn"
      :class="buttonClassesObj"
      :disabled="isButtonDisabled"
      @click="emit('click', $event)"
    >
      <slot name="label">{{ label }}</slot>
    </button>
    <button
      type="button"
      class="btn dropdown-toggle dropdown-toggle-split"
      :class="splitButtonClassesObj"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      :disabled="isSplitButtonDisabled"
    >
      <span class="visually-hidden">Toggle Dropdown</span>
    </button>
    <ul class="dropdown-menu">
      <li v-for="option of options" :key="option.key">
        <hr class="dropdown-divider" v-if="option.separator" />
        <a
          class="dropdown-item"
          :disabled="isDisabled(option)"
          href="#"
          v-else
          @click="emit('option-selected', option)"
          >{{ option.text }}</a
        >
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { SelectOption } from '@/types/custom-types';

const props = defineProps({
  buttonClasses: {
    type: String,
    default: 'btn-primary',
  },
  splitButtonClasses: {
    type: String,
    default: 'btn-primary',
  },
  label: String,
  options: {
    type: Array as PropType<SelectOption[]>,
    required: true,
  },
  buttonDisabled: {
    type: Boolean,
    default: false,
  },
  splitButtonDisabled: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  large: {
    type: Boolean,
    default: false,
  },
  small: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click', 'option-selected']);

const isButtonDisabled = computed(() => props.buttonDisabled || props.disabled);
const isSplitButtonDisabled = computed(() => props.splitButtonDisabled || props.disabled);
const buttonClassesObj = computed(() => {
  const classes: any = {};
  (props.buttonClasses || '').split(' ').forEach(x => (classes[x] = true));
  if (isButtonDisabled.value) {
    classes['disabled'] = true;
  }
  if (props.large) {
    classes['btn-lg'] = true;
  }
  if (props.small) {
    classes['btn-sm'] = true;
  }
  return classes;
});
const splitButtonClassesObj = computed(() => {
  const classes: any = {};
  (props.splitButtonClasses || '').split(' ').forEach(x => (classes[x] = true));
  if (isSplitButtonDisabled.value) {
    classes['disabled'] = true;
  }
  if (props.large) {
    classes['btn-lg'] = true;
  }
  if (props.small) {
    classes['btn-sm'] = true;
  }
  return classes;
});
const isDisabled = (item: SelectOption) => {
  return !!item.disabled && typeof item.disabled === 'function' && item.disabled();
};
</script>
