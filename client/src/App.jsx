import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';
import MainLayout from './components/shared/MainLayout';
import AppLayout from './components/shared/AppLayout';
import ProtectedRoute from './components/shared/ProtectedRoute';
import Board from './pages/Board';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Profile from './pages/Profile';

function AuthRedirect({ children }) {
  const { token } = useAuth();
  if (token) {
    return <Navigate to="/board" replace />;
  }
  return children;
}

export default function App() {
  return (
    <ModalProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/board" element={<AppLayout />}>
              <Route index element={<Board />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ModalProvider>
  );
}
