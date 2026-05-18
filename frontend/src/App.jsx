import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Diabetes from "./pages/Diabetes";
import Heart from "./pages/Heart";
import Kidney from "./pages/Kidney";
import Insurance from "./pages/Insurance";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";

function ProtectedRoute({ children }) {

  const user = localStorage.getItem("user");

  if (!user) {

    return <Navigate to="/" />;
  }

  return children;
}

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* PROTECTED ROUTES */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/diabetes"
          element={
            <ProtectedRoute>
              <Diabetes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/heart"
          element={
            <ProtectedRoute>
              <Heart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/kidney"
          element={
            <ProtectedRoute>
              <Kidney />
            </ProtectedRoute>
          }
        />

        <Route
          path="/insurance"
          element={
            <ProtectedRoute>
              <Insurance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />  
        <Route 
          path="/profile"   
          element={
            <Profile />
          } 
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;