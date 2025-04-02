<template>
  <div class="container">
    <h1 class="mt-3">Vue Test App</h1>
    <v-tabs class="w-100 h-50" underline v-model="currentTab" :reverse="reverse" :tab-map="tabMap">
      <v-tab-item :value="tabMap.inputs">
        <TextboxPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.dropdowns">
        <DropdownPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.checkboxes">
        <CheckboxPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.buttons">
        <ButtonPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.cards">
        <CardPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.expanders">
        <ExpanderPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.progressBars">
        <ProgressbarPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.transitions">
        <TransitionsPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.pagination">
        <PaginationPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.carousel">
        <CarouselPlayground />
      </v-tab-item>
      <v-tab-item :value="tabMap.modals">
        <ModalPlayground />
      </v-tab-item>
    </v-tabs>
    <hr />
    <v-tabs class="w-100" v-model="currentTab2" :reverse="reverse2" :tab-map="tabMap">
      <template #[tabSlotName(tabMap.inputs.tabNum)]>
        <TextboxPlayground />
      </template>
      <template #[tabSlotName(tabMap.dropdowns.tabNum)]>
        <DropdownPlayground />
      </template>
      <template #[tabSlotName(tabMap.checkboxes.tabNum)]>
        <CheckboxPlayground />
      </template>
      <template #[tabSlotName(tabMap.buttons.tabNum)]>
        <ButtonPlayground />
      </template>
      <template #[tabSlotName(tabMap.cards.tabNum)]>
        <CardPlayground />
      </template>
      <template #[tabSlotName(tabMap.expanders.tabNum)]>
        <ExpanderPlayground />
      </template>
      <template #[tabSlotName(tabMap.progressBars.tabNum)]>
        <ProgressbarPlayground />
      </template>
      <template #[tabSlotName(tabMap.transitions.tabNum)]>
        <TransitionsPlayground />
      </template>
      <template #[tabSlotName(tabMap.pagination.tabNum)]>
        <PaginationPlayground />
      </template>
      <template #[tabSlotName(tabMap.carousel.tabNum)]>
        <CarouselPlayground />
      </template>
      <template #[tabSlotName(tabMap.modals.tabNum)]>
        <ModalPlayground />
      </template>
    </v-tabs>
  </div>
</template>

<script setup lang="ts">
import { useTabs } from './composables';
import { VTabs, VTabItem } from './components';
import ButtonPlayground from './playground/button-playground.vue';
import CardPlayground from './playground/card-playground.vue';
import CarouselPlayground from './playground/carousel-playground.vue';
import CheckboxPlayground from './playground/checkbox-playground.vue';
import DropdownPlayground from './playground/dropdown-playground.vue';
import ExpanderPlayground from './playground/expander-playground.vue';
import ModalPlayground from './playground/modal-playground.vue';
import PaginationPlayground from './playground/pagination-playground.vue';
import ProgressbarPlayground from './playground/progressbar-playground.vue';
import TextboxPlayground from './playground/textbox-playground.vue';
import TransitionsPlayground from './playground/transitions-playground.vue';

const { createTab, currentTab, reverse } = useTabs(1);
const { currentTab: currentTab2, tabSlotName, reverse: reverse2 } = useTabs();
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
  modals: createTab('Modals'),
};
</script>

<style lang="scss">
@import './styles/variables';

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
