import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Listado from "./pages/Listado";
import Calculadora from "./pages/Calculadora";
import Registro from "./pages/Registro";

const App = () => {
  return (
    <div>
     
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#0f4879ff" }}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">sam banners</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              
              
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/Dashboard">Dashboard</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/listado">Listado</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/registro">Registro</Link>
              </li>
            
              <li className="nav-item">
                <Link className="nav-link" to="/calculadora">Calculadora</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/Dashboard" element={<Dashboard/>} />
          <Route path="/Registro" element={<Registro />} />
          <Route path="/listado" element={<Listado />} />
          <Route path="/login" element={<Login />} />
          <Route path="/calculadora" element={<Calculadora />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;


Dashboard