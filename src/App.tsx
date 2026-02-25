import './App.css';
import Navbar from './components/Navbar/Navbar';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';
import ContactUs from './components/ContactUs/ContactUs';
import { Route, Routes, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';

// Componente para proteger la ruta
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  // Verifica si el token existe en el almacenamiento local
  const isAuthenticated = localStorage.getItem('authToken');

  // Si hay un token, permite el acceso (renderiza el componente hijo)
  // Si no hay token, redirige al usuario a la página de login
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
