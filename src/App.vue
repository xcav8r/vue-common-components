<template>
  <div class="container">
    <h1>Vue Test App</h1>
    <v-button @click="showModal()">Show Modal</v-button>
    <v-tabs :model-value="currentTab" underline @update:model-value="changeTab($event)" :tabs="tabs">
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.expanders" :reverse="reverse">
        <ExpanderPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.cards" :reverse="reverse">
        <CardPlayground />
      </v-tab-content>
      <v-tab-content class="w-100 h-100" :current-tab="currentTab" :tab-item="tabMap.transitions" :reverse="reverse">
        <TransitionsPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.dropdowns" :reverse="reverse">
        <DropdownPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.checkboxes" :reverse="reverse">
        <CheckboxPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.inputs" :reverse="reverse">
        <TextboxPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.progressBars" :reverse="reverse">
        <ProgressbarPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.pagination" :reverse="reverse">
        <PaginationPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.buttons" :reverse="reverse">
        <ButtonPlayground />
      </v-tab-content>
      <v-tab-content :current-tab="currentTab" :tab-item="tabMap.carousel" :reverse="reverse">
        <CarouselPlayground />
      </v-tab-content>
    </v-tabs>
    <Modal ref="modal" title="Test Modal">
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis voluptatibus omnis eius quo, perferendis nisi
        magnam. Molestias enim maxime, dignissimos inventore est accusantium veritatis eligendi quod corporis cum
        ratione distinctio?
      </p>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTabs } from './composables';
import { VTabs, VTabContent, VButton, Modal } from './components';
import ButtonPlayground from './playground/button-playground.vue';
import CardPlayground from './playground/card-playground.vue';
import CarouselPlayground from './playground/carousel-playground.vue';
import CheckboxPlayground from './playground/checkbox-playground.vue';
import DropdownPlayground from './playground/dropdown-playground.vue';
import ExpanderPlayground from './playground/expander-playground.vue';
import PaginationPlayground from './playground/pagination-playground.vue';
import ProgressbarPlayground from './playground/progressbar-playground.vue';
import TextboxPlayground from './playground/textbox-playground.vue';
import TransitionsPlayground from './playground/transitions-playground.vue';

const modal = ref<any>(null);
const { createTab, getTabsFromMap, currentTab, reverse, changeTab } = useTabs(1);
const tabMap = {
  inputs: createTab('Inputs'),
  dropdowns: createTab('Dropdowns'),
  checkboxes: createTab('Checkboxes'),
  buttons: createTab('Buttons'),
  cards: createTab('Cards'),
  expanders: createTab('Expanders'),
  progressBars: createTab('ProgressBars'),
  transitions: createTab('Transitions'),
  pagination: createTab('Pagination'),
  carousel: createTab('Carousels'),
};
const tabs = getTabsFromMap(tabMap);

const showModal = () => modal.value.open();
</script>

<style lang="scss">
html {
  position: relative;
  height: 100%;
  body {
    position: relative;
    height: 100%;
    div#app {
      position: relative;
      height: 100%;
      .container {
        position: relative;
        height: 100%;
      }
    }
  }
}

.tab-content {
  padding-top: 1rem;
}
</style>
