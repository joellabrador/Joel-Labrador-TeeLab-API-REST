import * as comandasService from '../services/comandas.service.js';

export function create(req, res) {
  const result = comandasService.create(req.body);
  if (result.error) {
    return res.status(result.status || 400).json({ message: result.error });
  }
  return res.status(201).json(result.data);
}

export function getAll(req, res) {
  res.json(comandasService.getAll());
}

export function getById(req, res) {
  const comanda = comandasService.getById(req.params.id);
  if (!comanda) return res.status(404).json({ message: "Comanda no encontrada" });
  res.json(comanda);
}