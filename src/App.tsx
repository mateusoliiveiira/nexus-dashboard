import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Users from "./pages/User";
import Deposit from "./pages/deposit";
import Withdraw from "./pages/withdraw";
import Convert from "./pages/convert";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/convert" element={<Convert />} />
        <Route path="/Login" element={<Navigate to="/login" replace />} />
        
      </Routes>
    </BrowserRouter>
  );
}