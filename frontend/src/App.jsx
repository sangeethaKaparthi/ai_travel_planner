import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TripDetails from "./pages/TripDetails";
import CreateTrip from "./pages/CreateTrip";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />
        <Route path="/register" element={
           <PublicRoute>
          <Register />
          </PublicRoute>
          
          } />
        <Route path="/login" element={
          <PublicRoute>
          <Login />
          </PublicRoute>
          
          } />
        <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
            <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
            path="/trip/:id"
            element={
              <ProtectedRoute>
            <TripDetails />
            </ProtectedRoute>
          }
        />
        <Route
            path="/create-trip"
            element={
              <ProtectedRoute>
            <CreateTrip />
            </ProtectedRoute>
          
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;