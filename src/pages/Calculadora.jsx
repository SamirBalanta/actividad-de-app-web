
import React, { useState } from 'react';

function calculadora () {
  // Estados para manejar la funcionalidad
  const [operacion, setOperacion] = useState('');
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica de cálculo
    console.log('Operación:', operacion, 'Números:', num1, num2);
  };

  return (
    <div className="container-fluid min-vh-100 bg-light d-flex align-items-center justify-content-center">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-md-8 col-lg-6 col-xl-5">
          <div className="bg-white rounded p-4">
            <h1 className="mb-4 fw-normal" style={{fontSize: '2.5rem', color: '#333'}}>Calculadora</h1>
              
              <div>
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="suma" style={{fontSize: '1.1rem', color: '#333'}}>
                      Suma
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="suma"
                      value="suma"
                      checked={operacion === 'suma'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="resta" style={{fontSize: '1.1rem', color: '#333'}}>
                      Resta
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="resta"
                      value="resta"
                      checked={operacion === 'resta'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="multiplicacion" style={{fontSize: '1.1rem', color: '#333'}}>
                      Multiplicación
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="multiplicacion"
                      value="multiplicacion"
                      checked={operacion === 'multiplicacion'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="division" style={{fontSize: '1.1rem', color: '#333'}}>
                      División
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="division"
                      value="division"
                      checked={operacion === 'division'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="seno" style={{fontSize: '1.1rem', color: '#333'}}>
                      Seno
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="seno"
                      value="seno"
                      checked={operacion === 'seno'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-3 py-2">
                    <label className="form-check-label" htmlFor="coseno" style={{fontSize: '1.1rem', color: '#333'}}>
                      Coseno
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="coseno"
                      value="coseno"
                      checked={operacion === 'coseno'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-4 py-2">
                    <label className="form-check-label" htmlFor="tangente" style={{fontSize: '1.1rem', color: '#333'}}>
                      Tangente
                    </label>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="operacion"
                      id="tangente"
                      value="tangente"
                      checked={operacion === 'tangente'}
                      onChange={(e) => setOperacion(e.target.value)}
                      style={{width: '20px', height: '20px'}}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <input
                    type="number"
                    className="form-control py-3"
                    placeholder="Primer número"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    style={{fontSize: '1.1rem', backgroundColor: '#f8f9fa', border: '2px solid #dee2e6', borderRadius: '8px'}}
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="number"
                    className="form-control py-3"
                    placeholder="Segundo número"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    style={{fontSize: '1.1rem', backgroundColor: '#f8f9fa', border: '2px solid #dee2e6', borderRadius: '8px'}}
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="text"
                    className="form-control py-3"
                    placeholder="Resultado"
                    value={resultado}
                    readOnly
                    style={{fontSize: '1.1rem', backgroundColor: '#f8f9fa', border: '2px solid #e6e4deff', borderRadius: '8px'}}
                  />
                </div>

                <div className="d-grid">
                  <button
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={handleSubmit}
                    style={{fontSize: '1.2rem', fontWeight: '500', borderRadius: '25px', backgroundColor: '#0d6efd'}}
                  >
                    Operar
                  </button>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default calculadora ;