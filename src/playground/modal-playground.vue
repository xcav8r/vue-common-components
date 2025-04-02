<template>
  <div class="modal-playground">
    <v-button @click="showModal()">Show Modal</v-button>
    <v-button class="ms-3" @click="showInputModal()">Show Input Modal</v-button>
    <v-modal ref="modalRef" title="Test Modal">
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis voluptatibus omnis eius quo, perferendis nisi
        magnam. Molestias enim maxime, dignissimos inventore est accusantium veritatis eligendi quod corporis cum
        ratione distinctio?
      </p>
    </v-modal>
    <v-input-modal ref="inputModalRef" :submit-event="submitEvent" :cancel-event="cancelEvent">
      <p>
        Aliqua est velit aute anim sint sit velit laboris cupidatat duis. Ea laboris anim pariatur sit dolore
        consectetur amet officia occaecat sit elit occaecat nulla. Et incididunt id est dolore enim aliqua elit mollit
        nulla adipisicing est aliquip cillum veniam. Id nisi irure esse deserunt voluptate sit deserunt. Sit sint
        pariatur aute sint sint non commodo voluptate nulla reprehenderit.
      </p>
      <p>
        Nisi exercitation proident nulla irure exercitation nulla deserunt. Ea deserunt id anim sit quis duis. Ut minim
        esse officia pariatur eiusmod adipisicing voluptate minim eu non eu. Cupidatat esse ut qui magna enim minim do
        consectetur adipisicing excepteur excepteur enim magna qui. Consectetur cupidatat labore cupidatat proident
        minim fugiat. Ea et anim eiusmod minim excepteur consequat aliquip culpa elit. Do id deserunt laboris voluptate.
      </p>
      <p>
        Elit enim cupidatat laborum et magna veniam esse ipsum do dolore. Reprehenderit pariatur dolore sint ullamco
        aliquip officia esse non fugiat mollit incididunt ex fugiat sunt. Dolor exercitation aute in do consectetur.
        Amet aliqua deserunt excepteur sunt anim officia eu irure eu commodo consequat in. Et sunt ullamco id sit. In
        officia magna sunt minim duis cillum fugiat non sint dolor et.
      </p>
    </v-input-modal>
    <p class="mt-3">Value from input modal: {{ inputModalValue }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useInputModal } from '@/composables/use-input-modal';
import { useModal } from '@/composables/use-modal';
import VButton from '@/components/buttons/button.vue';
import VModal from '@/components/modals/modal.vue';
import VInputModal from '@/components/modals/input-modal.vue';

const inputModalValue = ref('');
const { modalRef, showModal } = useModal();

const onSubmit = (val: string) => {
  inputModalValue.value = val;
};
const onCancel = () => {
  inputModalValue.value = 'Canceled';
};
const {
  modalRef: inputModalRef,
  showModal: showInputModal,
  submitEvent,
  cancelEvent,
} = useInputModal({ onSubmit, onCancel });
</script>
