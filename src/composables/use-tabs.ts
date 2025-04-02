import { TabItem, TabMap } from '@/types/custom-types';
import { computed, ref, nextTick } from 'vue';

export const getTabsFromMap = (tabMap: TabMap) => {
  const tabs = Object.keys(tabMap).map(x => tabMap[x]);
  tabs.sort((a, b) => (a.tabNum > b.tabNum ? 1 : a.tabNum < b.tabNum ? -1 : 0));
  return tabs;
};

export const useTabs = (initialTabOrTabMap?: number | TabMap) => {
  let initialTab = typeof initialTabOrTabMap === 'number' ? initialTabOrTabMap : 999;
  if (typeof initialTabOrTabMap === 'object') {
    for (const key in initialTabOrTabMap) {
      const t = initialTabOrTabMap[key];
      if (t.tabNum >= 0 && t.tabNum < initialTab) {
        initialTab = t.tabNum;
      }
    }
  }
  const tabRef = ref(initialTab);
  const currentTab = computed({
    get() {
      return tabRef.value;
    },
    set(val: number) {
      changeTab(val);
    },
  });
  const reverse = ref(false);

  const changeTab = (tabNum: number) => {
    reverse.value = tabNum < tabRef.value;
    nextTick(() => (tabRef.value = tabNum));
  };

  let tabNumCounter = initialTab;
  const createTab = (label: string, disabled?: () => boolean): TabItem => {
    const tabNum = tabNumCounter++;
    const key = label.toLowerCase().replace(/\s/g, '-') + '-' + tabNum;
    return {
      key,
      tabNum,
      label,
      disabled,
    };
  };

  const tabSlotName = (tabNum: number) => `tab-content-${tabNum}`;

  return {
    createTab,
    tabSlotName,
    getTabsFromMap,
    currentTab,
    reverse,
    changeTab,
  };
};
