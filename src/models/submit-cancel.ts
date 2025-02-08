export const submitCancelEventNames = {
  cancel: 'cancel',
  submit: 'submit',
};

export const getSubmitCancelEmits = (): string[] => [submitCancelEventNames.cancel, submitCancelEventNames.submit];

export const getSubmitCancelProps = () => ({
  small: {
    type: Boolean,
    default: () => false,
  },
  hideCancel: {
    type: Boolean,
    default: () => false,
  },
  hideSubmit: {
    type: Boolean,
    default: () => false,
  },
  cancelText: {
    type: String,
    default: () => 'Cancel',
  },
  submitText: {
    type: String,
    default: () => 'OK',
  },
});
