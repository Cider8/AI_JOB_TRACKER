import { Outlet } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import Navbar from './Navbar';
import Footer from './Footer';
import Modal from './Modal';
import Login from '../../pages/Login';
import Register from '../../pages/Register';

export default function MainLayout() {
  const {
    showLoginModal,
    showRegisterModal,
    openLoginModal,
    closeLoginModal,
    openRegisterModal,
    closeRegisterModal
  } = useModal();

  const handleLoginSuccess = () => {
    closeLoginModal();
  };

  const handleRegisterSuccess = () => {
    closeRegisterModal();
  };

  const switchToRegister = () => {
    closeLoginModal();
    openRegisterModal();
  };

  const switchToLogin = () => {
    closeRegisterModal();
    openLoginModal();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar onLoginClick={openLoginModal} onRegisterClick={openRegisterModal} />
      <div className="flex-1 body_container">
        <Outlet />
      </div>
      <Footer />

      <Modal isOpen={showLoginModal} onClose={closeLoginModal}>
        <Login onSuccess={handleLoginSuccess} onSwitchToRegister={switchToRegister} />
      </Modal>
      <Modal isOpen={showRegisterModal} onClose={closeRegisterModal}>
        <Register onSuccess={handleRegisterSuccess} onSwitchToLogin={switchToLogin} />
      </Modal>
    </div>
  );
}
