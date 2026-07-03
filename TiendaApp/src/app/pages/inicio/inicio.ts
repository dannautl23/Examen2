import { Component, OnInit, OnDestroy, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ProductoService } from "../../services/producto";
import { Producto } from "../../interfaces/producto";

@Component({
  selector: "app-inicio",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./inicio.html",
  styleUrl: "./inicio.css",
})
export class Inicio implements OnInit, OnDestroy {
  productosDestacados: Producto[] = [];

  imagenesPromos = [
    "/images/promo1.png",
    "/images/promo2.png",
    "/images/promo3.png",
  ];

  indiceActivo = signal(0);
  private intervalo?: ReturnType<typeof setInterval>;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productoService.obtenerProductos().subscribe((data) => {
      this.productosDestacados = this.unoPorCategoria(data, 4);
    });

    this.intervalo = setInterval(() => this.siguiente(), 4000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalo);
  }

  siguiente(): void {
    this.indiceActivo.update((i) => (i + 1) % this.imagenesPromos.length);
  }

  anterior(): void {
    this.indiceActivo.update(
      (i) => (i - 1 + this.imagenesPromos.length) % this.imagenesPromos.length,
    );
  }

  irA(i: number): void {
    this.indiceActivo.set(i);
  }

  private unoPorCategoria(productos: Producto[], cantidad: number): Producto[] {
    const vistas = new Set<number>();
    const resultado: Producto[] = [];
    for (const p of productos) {
      if (!vistas.has(p.categoriaId)) {
        resultado.push(p);
        vistas.add(p.categoriaId);
      }
      if (resultado.length === cantidad) break;
    }
    return resultado;
  }
}
