import React, { useState } from 'react';
import { Container, Card, Stack, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Calculadora() {
  const [operation, setOperation] = useState('');
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const operations = [
    'Suma',
    'Resta',
    'Multiplicación',
    'División',
    'Seno',
    'Coseno',
    'Tangente'
  ];

  const calcular = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let res = '';

    switch (operation) {
      case 'suma':
        res = a + b;
        break;
      case 'resta':
        res = a - b;
        break;
      case 'multiplicación':
        res = a * b;
        break;
      case 'división':
        res = b !== 0 ? a / b : 'Error (división por 0)';
        break;
      case 'seno':
        res = Math.sin(a);
        break;
      case 'coseno':
        res = Math.cos(a);
        break;
      case 'tangente':
        res = Math.tan(a);
        break;
      default:
        res = 'Seleccione una operación';
    }

    setResultado(res);
  };

  return (
    <div style={{ backgroundColor: '#e9ecef', minHeight: '100vh', padding: '2rem 0' }}>
      <Container style={{ maxWidth: '500px' }}>
        <Card className="shadow-lg border-0" style={{ backgroundColor: '#f8f9fa' }}>
          
          <Card.Header 
            className="text-center py-4 bg-primary text-white"
            style={{ borderRadius: '0.5rem 0.5rem 0 0' }}
          >
            <h3 className="mb-0 fw-bold">Calculadora</h3>
          </Card.Header>

          <Card.Body className="p-4">
            <Stack gap={4}>
              
              {/* Radio buttons para operaciones */}
              <Stack gap={3}>
                {operations.map((op, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center">
                    <Form.Label className="fw-semibold text-dark mb-0" style={{ fontSize: '1.1rem' }}>
                      {op}
                    </Form.Label>
                    <Form.Check
                      type="radio"
                      name="operation"
                      value={op.toLowerCase()}
                      onChange={(e) => setOperation(e.target.value)}
                      checked={operation === op.toLowerCase()}
                    />
                  </div>
                ))}
              </Stack>

              {/* Campos de entrada */}
              <Stack gap={3}>
                <Form.Group>
                  <Form.Control
                    type="number"
                    placeholder="Primer número"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    className="py-3"
                  />
                </Form.Group>

                {/* Para trigonometría solo usa num1 */}
                {operation !== 'seno' && operation !== 'coseno' && operation !== 'tangente' && (
                  <Form.Group>
                    <Form.Control
                      type="number"
                      placeholder="Segundo número"
                      value={num2}
                      onChange={(e) => setNum2(e.target.value)}
                      className="py-3"
                    />
                  </Form.Group>
                )}

                <Form.Group>
                  <Form.Control
                    type="text"
                    placeholder="Resultado"
                    readOnly
                    value={resultado}
                    className="py-3"
                    style={{ backgroundColor: '#f8f9fa', color: '#6c757d' }}
                  />
                </Form.Group>
              </Stack>

              {/* Botón */}
              <div className="text-center pt-3">
                <Button
                  variant="primary"
                  size="lg"
                  className="px-5 py-3 fw-semibold"
                  onClick={calcular}
                >
                  Operar
                </Button>
              </div>

            </Stack>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}
