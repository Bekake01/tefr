export const useModal = () => {
  const isOpen = useState('modal-open', () => false);
  const modalData = useState<{
    username: string;
    password: string;
  }>('modal-data', () => ({ username: '', password: '' }));

  const openModal = () => {
    isOpen.value = true;
    modalData.value = { username: '', password: '' };
  };

  const closeModal = () => {
    isOpen.value = false;
    modalData.value = { username: '', password: '' };
  };

  return {
    isOpen,
    modalData,
    openModal,
    closeModal
  };
};
