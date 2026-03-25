import { camisetas } from '../data/camisetas.js';

export function getAll(query) {
  let result = [...camisetas];

  if (query.color) result = result.filter(c => c.colores.includes(query.color));
  if (query.talla) result = result.filter(c => c.tallas.includes(query.talla));
  if (query.tag) result = result.filter(c => c.tags.includes(query.tag));
  
  if (query.q) {
    const search = query.q.toLowerCase();
    result = result.filter(c => 
      c.nombre.toLowerCase().includes(search) || 
      c.descripcion.toLowerCase().includes(search)
    );
  }

  if (query.sort) {
    const validSorts = ['precio_asc', 'precio_desc', 'nombre_asc', 'nombre_desc'];
    if (!validSorts.includes(query.sort)) {
      return { error: "Sort no reconocido", status: 400 };
    }

    result.sort((a, b) => {
      if (query.sort === 'precio_asc') return a.precioBase - b.precioBase;
      if (query.sort === 'precio_desc') return b.precioBase - a.precioBase;
      if (query.sort === 'nombre_asc') return a.nombre.localeCompare(b.nombre);
      if (query.sort === 'nombre_desc') return b.nombre.localeCompare(a.nombre);
    });
  }

  return { data: result };
}

export function getById(id) {
  return camisetas.find(c => c.id === id);
}