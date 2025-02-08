<template>
  <Modal ref="modal" v-bind="{ ...$props, ...$attrs }">
    <template v-slot:default>
      <form class="m-3">
        <v-text-input
          ref="textInput"
          v-model="inputText"
          :type="type"
          :label="label"
          :placeholder="placeholder"
          @keydown.enter="onSubmit"
        />
      </form>
    </template>
    <template v-slot:footer>
      <v-buttons v-bind="$props" @submit="onSubmit" @cancel="onCancel" />
    </template>
  </Modal>
</template>

<script lang="ts">
import { ref } from 'vue';
import { useEventBus } from '@/composables/use-event-bus';
import { getInputModalProps } from '@/models/input-modal';
import { submitCancelEventNames, getSubmitCancelEmits } from '@/models/submit-cancel';
import VButtons from '@/components/buttons/submit-cancel-buttons.vue';
import VTextInput from '@/components/inputs/text-input.vue';
import Modal from './modal.vue';

const emits = getSubmitCancelEmits();
const props = getInputModalProps();

export default {
  components: { Modal, VTextInput, VButtons },
  emits,
  props,
  setup(props, { emit }) {
    const inputText = ref('');
    const modal = ref<any>(null);
    const textInput = ref<any>(null);

    const { emit: busEmit } = useEventBus();
    const open = () => {
      modal.value?.open();
      setTimeout(() => textInput.value?.focus(), 500);
    };
    const close = () => {
      modal.value?.close();
      const val = inputText.value;
      inputText.value = '';
      return val;
    };
    const onCancel = () => {
      close();
      emit(submitCancelEventNames.cancel);
      if (!!props.cancelEvent) {
        busEmit(props.cancelEvent);
      }
    };
    const onSubmit = () => {
      const val = close();
      emit(submitCancelEventNames.submit, val);
      if (!!props.submitEvent) {
        busEmit(props.submitEvent, val);
      }
    };
    return { open, close, onCancel, onSubmit, inputText, modal, textInput };
  },
};
</script>
