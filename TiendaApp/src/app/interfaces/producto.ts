import { Categoria } from './categoria';

export interface Producto {
  productoId: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  imagen?: string;
  categoriaId: number;
  categoria?: Categoria;
}
