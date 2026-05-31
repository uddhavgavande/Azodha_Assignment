import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./redux/store";
import { Auth } from "./pages/auth/Auth";
import { Onboarding } from "./pages/onboarding/Onboarding";
import { Home } from "./pages/home/Home";
import { ProtectedRoute } from "./utils/ProtectedRoute";

function App() {
  const auth = useSelector((state: RootState) => state.auth);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            auth.isAuthenticated ? <Navigate to="/onboarding" /> : <Auth />
          }
        />
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute requireComplete={false}>
              <Onboarding />
            </ProtectedRoute>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute requireComplete={true}>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
