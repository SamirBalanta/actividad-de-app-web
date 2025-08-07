import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Registro = () => {
  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <div className="bg-primary text-white" style={{width: '300px', minHeight: '100vh'}}>
        <div className="p-4">
          <h4 className="mb-4">Menú</h4>
          <ul className="list-unstyled">
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-person me-3"></i>
                Inicio
              </a>
            </li>
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-people me-3"></i>
                Estudiantes
              </a>
            </li>
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-calendar3 me-3"></i>
                Cursos
              </a>
            </li>
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-gear me-3"></i>
                Configuración
              </a>
            </li>
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-box-arrow-right me-3"></i>
                Cerrar sesión
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 bg-light">
        {/* Header */}
        <div className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <div className="bg-success rounded-circle me-2" style={{width: '24px', height: '24px'}}></div>
            <h5 className="mb-0 text-muted">Mi Dashboard</h5>
          </div>
          <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}}>
            <i className="bi bi-person text-white"></i>
            <span className="text-white fw-bold">SB</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-4">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-header bg-primary text-white text-center py-3">
                  <h4 className="mb-0">Formulario de Registro</h4>
                </div>
                <div className="card-body p-4">
                  <div>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Nombre completo</label>
                      <input 
                        type="text" 
                        className="form-control form-control-lg" 
                        defaultValue="Juan Pérez"
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label fw-bold">Correo electrónico</label>
                      <input 
                        type="email" 
                        className="form-control form-control-lg" 
                        defaultValue="juan@example.com"
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label fw-bold">Programa académico</label>
                      <select className="form-select form-select-lg">
                        <option>Seleccione uno</option>
                        <option value="ingenieria">Ingeniería</option>
                        <option value="administracion">Administración</option>
                        <option value="derecho">Derecho</option>
                        <option value="contaduria">Contaduría</option>
                      </select>
                    </div>
                    
                    <div className="mb-4">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                        <label className="form-check-label">
                          Acepto los términos y condiciones
                        </label>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button type="button" className="btn btn-success btn-lg px-5 py-2">
                        Registrarse
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registro;