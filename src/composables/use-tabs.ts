import { TabItem } from '@/types/custom-types';
import { computed, ref, nextTick } from 'vue';

export const useTabs = (initialTab: number) => {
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

  const changeTab = (tab: number) => {
    reverse.value = tab < tabRef.value;
    nextTick(() => (tabRef.value = tab));
  };

  let tabNum = initialTab;
  const createTab = (label: string, disabled?: () => boolean): TabItem => {
    const tab = tabNum++;
    const key = label.toLowerCase().replace(/\s/g, '-') + '-' + tab;
    return {
      key,
      tab,
      label,
      disabled,
    };
  };

  const getTabsFromMap = (tabMap: { [key: string]: TabItem }) => {
    const tabs = Object.keys(tabMap).map(x => tabMap[x]);
    tabs.sort((a, b) => (a.tab > b.tab ? 1 : a.tab < b.tab ? -1 : 0));
    return tabs;
  };

  return {
    createTab,
    getTabsFromMap,
    currentTab,
    reverse,
    changeTab,
  };
};
