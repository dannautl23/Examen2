import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../interfaces/producto';
import { Categoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);
  textoBusqueda = signal('');
  categoriaSeleccionada = signal<number | null>(null);

  productosFiltrados = computed(() => {
    const texto = this.textoBusqueda().toLowerCase();
    const categoria = this.categoriaSeleccionada();

    return this.productos().filter(p =>
      p.nombre.toLowerCase().includes(texto) &&
      (categoria === null || p.categoriaId === categoria)
    );
  });

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productoService.obtenerProductos().subscribe(data => this.productos.set(data));
    this.productoService.obtenerCategorias().subscribe(data => this.categorias.set(data));
  }
}
