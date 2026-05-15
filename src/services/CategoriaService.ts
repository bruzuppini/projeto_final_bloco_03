import axios from "axios";
import type { Categoria } from "../models/Categoria";

const api = axios.create({
  baseURL: 'https://projeto-final-bloco-02-a0w6.onrender.com'
})

export const getCategorias = async () => {
  return await api.get<Categoria[]>("/categorias");
};

export const getCategoriaById = async (id: number) => {
  return await api.get<Categoria>(`/categorias/${id}`);
};

export const postCategoria = async (categoria: Omit<Categoria, "id">) => {
  return await api.post("/categorias", categoria);
};

export const putCategoria = async (id: number, categoria: Omit<Categoria, "id">) => {
  return await api.put(`/categorias/${id}`, categoria);
};

export const deleteCategoria = async (id: number) => {
  return await api.delete(`/categorias/${id}`);
};