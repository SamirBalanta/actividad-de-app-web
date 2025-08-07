const Dashboard = () => {
  return (
    <div className="container py-4">
      <h2 className="mb-4">Panel de Control</h2>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card text-bg-primary">
            <div className="card-body">
              <h5 className="card-title">Usuarios</h5>
              <p className="card-text">Total: 1,235 registrados</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-success">
            <div className="card-body">
              <h5 className="card-title">Ventas</h5>
              <p className="card-text">$24.000 este mes</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-warning">
            <div className="card-body">
              <h5 className="card-title">Alertas</h5>
              <p className="card-text">5 notificaciones pendientes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
