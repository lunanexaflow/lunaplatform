import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Layout from "./components/Layout.jsx";


import Robots from "./pages/Robots.jsx";

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem("luna_auth");
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="robots" element={<Robots />} />
          <Route path="settings" element={<div className="p-8 text-gray-400">Settings Coming Soon...</div>} />
        </Route>


      </Routes>
    </BrowserRouter>
  );
}
