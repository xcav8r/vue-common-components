<template>
  <div class="accordion">
    <v-expander
      v-for="(item, i) of defaultSlots"
      :key="'expander-' + i"
      :ref="(el: any) => refs[i] = el"
      button-classes="btn btn-outline-secondary w-100"
      @expanded="onExpanded(i)"
    >
      <template #header>{{ getHeader(item, i) }}</template>
      <v-nodes :vnodes="item" />
    </v-expander>
  </div>
</template>

<script lang="ts">
import VExpander from './expander.vue';
import { useSlots } from 'vue';

export default {
  name: 'VAccordion',
  components: {
    VExpander,
    VNodes: (props: any) => {
      return props.vnodes;
    },
  },
  data() {
    return {
      refs: {} as { [key: number]: { expand: () => void; collapse: () => void } },
      defaultSlots: (useSlots().default?.call(this) as any) || [],
    };
  },
  methods: {
    getHeader(obj: any, ix: number) {
      const defaultHeader = 'Item ' + (ix + 1).toString();
      const props: any = obj?.props || { ['data-header']: defaultHeader };
      return props['data-header'] || defaultHeader;
    },
    onExpanded(ix: number) {
      for (const key in this.refs) {
        if (Number(key) !== ix) {
          this.refs[key].collapse();
        }
      }
    },
  },
};
</script>

<style lang="scss">
.accordion {
  .expander:not(:first-child) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-top-width: 0;
  }
  .expander:not(:last-child) {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
}
</style>
