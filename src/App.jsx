import { useEffect } from 'react';
import LandingPage from './Components/LandingPage';
import CreatePostModal from './Components/CreatePostModal';
import { useModal } from './hooks/useModal';

function App() {
  const { isOpen, openModal, closeModal } = useModal();

  useEffect(() => {
    window.addEventListener('open-create-post-modal', openModal);
    return () => window.removeEventListener('open-create-post-modal', openModal);
  }, [openModal]);

  return (
    <>
      <LandingPage />
      {isOpen && <CreatePostModal onClose={closeModal} />}
    </>
  );
}

export default App;
