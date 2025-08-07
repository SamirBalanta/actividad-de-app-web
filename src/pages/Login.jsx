// src/pages/Login.jsx

const Login = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Iniciar sesión</h2>
      <form className="mx-auto p-4 border rounded shadow" style={{ maxWidth: '400px' }}>
        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input type="email" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control" />
        </div>
        <button className="btn btn-primary w-100">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
