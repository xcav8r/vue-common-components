<template>
  <div ref="modal" class="modal fade" tabindex="-1" role="dialog">
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
      <div class="modal-content">
        <div class="modal-header" :class="{ 'text-center': centerTitle }">
          <button
            v-if="showClose"
            type="button"
            class="close"
            data-dismiss="modal"
            aria-label="Close"
            @click="onCancel()"
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <slot name="header">
            <h4 class="modal-title">{{ dialogTitle }}</h4>
          </slot>
        </div>
        <div class="modal-body">
          <div v-bind="$attrs" :class="{ 'text-start': !centerContent }" v-if="!!message" v-html="message"></div>
          <slot></slot>
        </div>
        <div class="modal-footer" v-if="showFooter">
          <slot name="footer">
            <v-buttons v-bind="$props" small @submit="onSubmit()" @cancel="onCancel()" />
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, ref, onMounted } from 'vue';
import { getModalProps } from '@/models/modal';
import { getModalActions } from '@/models/modal-actions';
import VButtons from '@/components/buttons/submit-cancel-buttons.vue';
import { submitCancelEventNames, getSubmitCancelEmits } from '@/models/submit-cancel';

const emits = getSubmitCancelEmits();
const props = getModalProps();

export default {
  components: { VButtons },
  emits,
  props,
  setup(props, { emit }) {
    const modal = ref<any>(null);
    const open = ref<any>(null);
    const close = ref<any>(null);
    const capitalize = (val: string | undefined) => {
      if (!!val) {
        const vals = val.split(' ');
        return vals.map(x => x.substring(0, 1).toUpperCase() + x.substring(1)).join(' ');
      }
      return '';
    };
    const dialogType = computed(() => capitalize(props.dialogType) || 'Info');

    onMounted(() => {
      const actions = getModalActions(props.showClose, modal);
      open.value = actions.open;
      close.value = actions.close;
    });

    const showFooter = computed(() => !props.hideCancel || !props.hideSubmit);
    const dialogTitle = computed(() => props.title || dialogType.value);
    const onCancel = () => {
      close.value();
      emit(submitCancelEventNames.cancel);
    };
    const onSubmit = () => {
      close.value();
      emit(submitCancelEventNames.submit);
    };
    return {
      open,
      close,
      onCancel,
      onSubmit,
      dialogTitle,
      showFooter,
      modal,
      onMounted,
    };
  },
};
</script>

<style lang="scss">
.modal {
  .modal-dialog {
    .modal-content {
      .modal-header {
        &.text-center {
          justify-content: center;
        }
      }
    }
  }
}
</style>
