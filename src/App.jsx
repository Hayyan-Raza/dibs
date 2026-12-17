import Navbar from './Components/Navbar';
import Feed from './Components/Feed';
import CreatePostModal from './Components/CreatePostModal';
import { useModal } from './hooks/useModal';

function App() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <Navbar onOpenModal={openModal} />
      <Feed />
      {isOpen && <CreatePostModal onClose={closeModal} />}
    </>
  );
}

export default App;
