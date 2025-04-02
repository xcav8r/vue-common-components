<template>
  <div class="tabs position-relative">
    <ul class="nav" :class="tabClass">
      <slot name="headers">
        <v-tab
          v-for="item of tabs"
          :key="'header-' + item.key"
          :active="item.tabNum === modelValue"
          :tab-item="item"
          :disabled="disabled || isTabDisabled(item)"
          @tab-selected="onTabSelected($event.tabNum)"
        />
      </slot>
    </ul>
    <div v-if="defaultSlots?.length > 0" class="tab-content-container w-100 h-100 overflow-hidden">
      <template v-for="(item, i) of defaultSlots" :key="'tab-content-item-' + i">
        <v-tab-content
          class="w-100 h-100"
          :active="modelValue === item.props.value.tabNum"
          :reverse="reverse"
          :duration="duration"
        >
          <v-nodes :vnodes="item" />
        </v-tab-content>
      </template>
    </div>
    <div v-else class="tab-content-container w-100 h-100 overflow-hidden">
      <template v-for="item of tabs" :key="'tab-content-item-' + item.tabNum">
        <v-tab-content class="w-100 h-100" :active="modelValue === item.tabNum" :reverse="reverse" :duration="duration">
          <slot :name="'tab-content-' + item.tabNum"></slot>
        </v-tab-content>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, useSlots } from 'vue';
import { TabItem, TabMap } from '@/types/custom-types';
import { getTabsFromMap } from '@/composables/use-tabs';
import VNodes from '@/components/v-nodes';
import VTab from './tab.vue';
import VTabContent from './tab-content.vue';

const props = defineProps({
  tabMap: {
    type: Object as PropType<TabMap>,
    required: true,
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
  reverse: {
    type: Boolean,
    required: false,
    default: false,
  },
  duration: {
    type: String,
    default: '0.5s',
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

const tabs = computed(() => getTabsFromMap(props.tabMap));

const slots: any = useSlots();
const defaultSlots = computed(() => slots.default?.call(this) || []);
</script>

<style lang="scss">
.tabs {
  .tab-item-container {
    display: flex;
  }
}
</style>
