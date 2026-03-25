import * as camisetasService from '../services/camisetas.service.js';

export function getAll(req, res) {
  const result = camisetasService.getAll(req.query);
  if (result.error) return res.status(result.status).json({ message: result.error });
  res.json(result.data);
}

export function getById(req, res) {
  const camiseta = camisetasService.getById(req.params.id);
  if (!camiseta) return res.status(404).json({ error: "Camiseta no encontrada" });
  res.json(camiseta);
}