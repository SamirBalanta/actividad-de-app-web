import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Listado = () => {
  const estudiantes = [
    
    { id: 1, nombre: "Samir Balanta", correo: "Samir@gmail.com", programa: "Ingeniería", fecha: "1998-08-15" },
    { id: 2, nombre: "Juan Rodríguez", correo: "Juan@gmail.com", programa: "Administración", fecha: "2000-12-03" },
    { id: 3, nombre: "Ana Palacios", correo: "Ana@gmail.com", programa: "Derecho", fecha: "1999-04-22" },
    { id: 4, nombre: "Sandra Mosquera", correo: "Sandra@gmail.com", programa: "Psicología", fecha: "2001-09-10" },
    { id: 5, nombre: "Sofía Palacios", correo: "Sofia@gmail.com", programa: "Contaduría", fecha: "1997-11-28" }
  ];
   
  


  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <div className="bg-dark text-white" style={{width: '250px', minHeight: '100vh'}}>
        <div className="p-3">
          <h5 className="mb-4">Menú</h5>
          <ul className="list-unstyled">
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-house me-3"></i>
                Inicio
              </a>
            </li>
            <li className="mb-3">
              <a href="#" className="text-white text-decoration-none d-flex align-items-center">
                <i className="bi bi-table me-3"></i>
                Tabla de datos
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
            <div className="bg-secondary rounded-circle me-2" style={{width: '24px', height: '24px'}}></div>
            <h5 className="mb-0 text-dark">Dashboard Estudiantes</h5>
          </div>
          <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center text-dark fw-bold" style={{width: '40px', height: '40px'}}>
            SB
          </div>
        </div>

        {/* Table Content */}
        <div className="p-4">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-3">
              <h4 className="mb-0">Listado de Estudiantes</h4>
              <button className="btn btn-light btn-sm rounded-circle" style={{width: '35px', height: '35px'}}>
                <i className="bi bi-plus"></i>
              </button>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="px-4 py-3">#</th>
                      <th className="px-4 py-3">Nombre</th>
                      <th className="px-4 py-3">Correo</th>
                      <th className="px-4 py-3">Programa</th>
                      <th className="px-4 py-3">Fecha de nacimiento</th>
                    </tr>
                  </thead>
                  <tbody>
                    {estudiantes.map((estudiante) => (
                      <tr key={estudiante.id}>
                        <td className="px-4 py-3">{estudiante.id}</td>
                        <td className="px-4 py-3">{estudiante.nombre}</td>
                        <td className="px-4 py-3">{estudiante.correo}</td>
                        <td className="px-4 py-3">{estudiante.programa}</td>
                        <td className="px-4 py-3">{estudiante.fechaNacimiento}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer bg-white d-flex justify-content-between align-items-center px-4 py-3">
              <span className="text-muted">Mostrando 1 a 5 de 25 estudiantes</span>
              <nav>
                <ul className="pagination mb-0">
                  <li className="page-item">
                    <a className="page-link" href="#">Anterior</a>
                  </li>
                  <li className="page-item active">
                    <a className="page-link" href="#">1</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">2</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">3</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">Siguiente</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listado;