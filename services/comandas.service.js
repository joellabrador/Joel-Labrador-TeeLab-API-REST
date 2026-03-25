import { comandas } from '../data/comandas.js';
import * as camisetasService from './camisetas.service.js';

function validarComanda(body) {
  if (!body.cliente || !body.cliente.nombre || body.cliente.nombre.length < 2) 
    return "cliente.nombre es obligatorio y debe tener al menos 2 caracteres";
  
  if (!body.cliente.email || !body.cliente.email.includes('@')) 
    return "cliente.email es obligatorio y debe tener un formato válido";
  
  if (!body.items || !Array.isArray(body.items) || body.items.length === 0) 
    return "items debe existir y tener al menos 1 elemento";

  for (const item of body.items) {
    if (!Number.isInteger(item.cantidad) || item.cantidad < 1) 
      return `La cantidad del item ${item.camisetaId} debe ser un entero >= 1`;
    
    const camiseta = camisetasService.getById(item.camisetaId);
    if (!camiseta) return `Camiseta con ID ${item.camisetaId} no existe en catálogo`;
    
    if (!camiseta.tallas.includes(item.talla)) return `La talla ${item.talla} no está disponible para ${item.camisetaId}`;
    if (!camiseta.colores.includes(item.color)) return `El color ${item.color} no está disponible para ${item.camisetaId}`;
  }

  return null;
}

export function create(body) {
  const errorValidacion = validarComanda(body);
  if (errorValidacion) return { error: errorValidacion, status: 400 };

  const idNum = comandas.length + 1;
  const idStr = "ORD-" + String(idNum).padStart(4, '0');

  const nuevaComanda = {
    id: idStr,
    fecha: new Date().toISOString(),
    estado: "recibida",
    cliente: body.cliente,
    direccion: body.direccion,
    items: [],
    total: 0
  };

  for (const item of body.items) {
    const camiseta = camisetasService.getById(item.camisetaId);
    const subtotal = camiseta.precioBase * item.cantidad;
    
    nuevaComanda.items.push({
      camisetaId: item.camisetaId,
      nombre: camiseta.nombre,
      talla: item.talla,
      color: item.color,
      cantidad: item.cantidad,
      precioUnitario: camiseta.precioBase,
      subtotal: parseFloat(subtotal.toFixed(2))
    });
    nuevaComanda.total += subtotal;
  }
  
  nuevaComanda.total = parseFloat(nuevaComanda.total.toFixed(2));
  comandas.push(nuevaComanda);

  return { data: nuevaComanda };
}

export function getAll() {
  return comandas;
}

export function getById(id) {
  return comandas.find(c => c.id === id);
}