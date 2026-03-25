import request from 'supertest';
import app from '../server.js';

describe('Tests de la API de Camisetas (Punto 6)', () => {

  // 1. POST comanda OK
  it('Debería crear una comanda correctamente y devolver Status 201', async () => {
    const res = await request(app)
      .post('/api/comandas')
      .send({
        cliente: { nombre: "Joel", email: "joel@mail.com" },
        direccion: { calle: "Calle Falsa 123", cp: "08000", ciudad: "Barcelona" },
        items: [
          { camisetaId: "TSH01", talla: "M", color: "negro", cantidad: 1 }
        ]
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.estado).toBe('recibida');
  });

  // 2. POST comanda con camisetaId inválido -> 400
  it('Debería fallar con Status 400 si el camisetaId es inventado', async () => {
    const res = await request(app)
      .post('/api/comandas')
      .send({
        cliente: { nombre: "Joel", email: "joel@mail.com" },
        direccion: { calle: "Calle Falsa 123", cp: "08000", ciudad: "Barcelona" },
        items: [
          { camisetaId: "INVENTADA", talla: "M", color: "negro", cantidad: 1 }
        ]
      });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.message).toMatch(/no existe/); // Comprueba que el mensaje de error hable de que no existe
  });

  // 3. GET comanda inexistente -> 404
  it('Debería devolver Status 404 al buscar una comanda que no existe', async () => {
    const res = await request(app).get('/api/comandas/ORD-9999');
    
    expect(res.statusCode).toEqual(404);
  });

});